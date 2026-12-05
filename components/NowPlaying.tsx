"use client";

/* =====================================================================
 *  NowPlaying — the invitation screen, recreated from the YouTube
 *  Music "now playing" interface.
 *
 *  All editable content lives in /config.ts.
 *
 *  Core behaviour implemented here:
 *    - automatic tab cycling every CONFIG.autoSwitchSeconds
 *    - the simulated timeline (progress bar + time labels) driven by a
 *      single requestAnimationFrame loop, kept in sync with the cycle
 *    - play/pause freezes & resumes the cycle
 *    - previous / next switch tabs and restart the interval
 *    - the tab cycle pauses while the browser tab is inactive
 * ===================================================================== */

import { useCallback, useEffect, useRef, useState } from "react";
import { CONFIG } from "@/config";
import { formatTime } from "@/lib/time";
import TabSwitcher from "./TabSwitcher";
import ArtworkStage from "./ArtworkStage";
import EventInfo from "./EventInfo";
import ActionChips from "./ActionChips";
import Timeline from "./Timeline";
import PlaybackControls from "./PlaybackControls";
import Toast from "./Toast";

const TAB_COUNT = CONFIG.tabs.length;
const DURATION_MS = CONFIG.autoSwitchSeconds * 1000;

/** Duration of the "sweep back to zero" animation when the timeline resets. */
const RESET_SWEEP_MS = 260;
/** Frame gaps larger than this are ignored (browser tab was hidden). */
const MAX_FRAME_GAP_MS = 500;

export default function NowPlaying() {
  /* ---- UI state ------------------------------------------------------ */
  const [activeTab, setActiveTab] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [liked, setLiked] = useState(false);
  const [shuffleOn, setShuffleOn] = useState(false);
  const [repeatOn, setRepeatOn] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string; leaving?: boolean } | null>(null);

  /* ---- Timeline engine (refs — no re-renders per frame) --------------- */
  const progressRef = useRef(0); // 0..1 within the current interval
  const lastTsRef = useRef<number | null>(null);
  const resettingUntilRef = useRef(0); // while performance.now() < this, the bar sweeps back
  const lastSecondRef = useRef(-1);
  const activeTabRef = useRef(0);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fillRef = useRef<HTMLDivElement | null>(null);
  const elapsedRef = useRef<HTMLSpanElement | null>(null);

  /* Paint the current progress (0..1) directly into the DOM. */
  const paintProgress = useCallback((p: number) => {
    const fill = fillRef.current;
    if (fill) fill.style.transform = `scaleX(${p})`;
    const sec = Math.min(
      CONFIG.autoSwitchSeconds,
      Math.floor(p * CONFIG.autoSwitchSeconds),
    );
    if (sec !== lastSecondRef.current) {
      lastSecondRef.current = sec;
      const el = elapsedRef.current;
      if (el) el.textContent = formatTime(sec);
    }
  }, []);

  /* Reset the timeline with a smooth sweep back to zero. */
  const resetTimeline = useCallback(() => {
    progressRef.current = 0;
    lastSecondRef.current = 0;
    const fill = fillRef.current;
    if (fill) {
      fill.style.transition = `transform ${RESET_SWEEP_MS - 20}ms cubic-bezier(0.4, 0, 0.2, 1)`;
      fill.style.transform = "scaleX(0)";
    }
    resettingUntilRef.current = performance.now() + RESET_SWEEP_MS;
    const el = elapsedRef.current;
    if (el) el.textContent = formatTime(0);
  }, []);

  /* Switch to a tab (wraps in both directions) and restart the interval. */
  const goToTab = useCallback(
    (index: number) => {
      const i = ((index % TAB_COUNT) + TAB_COUNT) % TAB_COUNT;
      activeTabRef.current = i;
      setActiveTab(i);
      resetTimeline();
    },
    [resetTimeline],
  );

  /* ---- The single rAF engine ------------------------------------------ */
  useEffect(() => {
    if (!playing) return;

    let raf = 0;
    let cancelled = false;

    const step = (ts: number) => {
      if (cancelled) return;
      raf = requestAnimationFrame(step);

      // Let the reset sweep finish before progress resumes.
      if (performance.now() < resettingUntilRef.current) return;

      const fill = fillRef.current;
      if (fill && fill.style.transition !== "none") fill.style.transition = "none";

      // First frame after (re)start: capture the timestamp only.
      if (lastTsRef.current === null) {
        lastTsRef.current = ts;
        return;
      }
      const dt = ts - lastTsRef.current;
      lastTsRef.current = ts;

      // Ignore huge gaps (tab was inactive) so the timeline freezes, not jumps.
      if (dt <= 0 || dt > MAX_FRAME_GAP_MS) return;

      const next = progressRef.current + dt / DURATION_MS;
      if (next >= 1) {
        goToTab(activeTabRef.current + 1); // auto-advance + timeline reset
        return;
      }
      progressRef.current = next;
      paintProgress(next);
    };

    raf = requestAnimationFrame(step);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lastTsRef.current = null;
    };
  }, [playing, goToTab, paintProgress]);

  /* Freeze cleanly while the browser tab is inactive. */
  useEffect(() => {
    const onVisibility = () => {
      lastTsRef.current = null;
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  /* ---- Toast helper ---------------------------------------------------- */
  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message });
    toastTimerRef.current = setTimeout(() => {
      setToast((t) => (t ? { ...t, leaving: true } : t));
      toastTimerRef.current = setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, 240);
    }, 1900);
  }, []);

  useEffect(
    () => () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    },
    [],
  );

  /* ---- Interaction handlers -------------------------------------------- */
  const handleTabSelect = useCallback((i: number) => goToTab(i), [goToTab]);
  const handlePrev = useCallback(
    () => goToTab(activeTabRef.current - 1),
    [goToTab],
  );
  const handleNext = useCallback(
    () => goToTab(activeTabRef.current + 1),
    [goToTab],
  );
  const handleTogglePlay = useCallback(() => setPlaying((p) => !p), []);
  const handleToggleLike = useCallback(() => setLiked((v) => !v), []);
  const handleToggleShuffle = useCallback(() => setShuffleOn((v) => !v), []);
  const handleToggleRepeat = useCallback(() => setRepeatOn((v) => !v), []);

  const handleComments = useCallback(() => {
    showToast("Comments are coming soon");
  }, [showToast]);

  const handleLyrics = useCallback(() => {
    showToast(CONFIG.interaction.lyricsLabel
      ? `${CONFIG.interaction.lyricsLabel} are coming soon`
      : "Coming soon");
  }, [showToast]);

  const handleMore = useCallback(() => {
    showToast("More options are coming soon");
  }, [showToast]);

  /* Genuinely share the invitation: native Web Share API with a
   * clipboard-copy fallback. */
  const handleShare = useCallback(async () => {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: CONFIG.share.title,
          text: CONFIG.share.text,
          url,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        // Sharing failed for another reason — fall through to clipboard.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Link copied to clipboard");
    } catch {
      // Legacy fallback for older browsers / insecure contexts.
      try {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast("Link copied to clipboard");
      } catch {
        showToast("Unable to share this link");
      }
    }
  }, [showToast]);

  /* ---- Ambient background (fully configurable) ------------------------- */
  const ambientCSS = CONFIG.ambient.glows
    .map(
      (g) =>
        `radial-gradient(circle ${g.size}vmax at ${g.x}% ${g.y}%, ${g.color} 0%, transparent 70%)`,
    )
    .join(", ");

  return (
    <div className="app-shell">
      {/* Desktop ambience outside the phone frame */}
      <div className="outer-ambient" aria-hidden="true" style={{ background: ambientCSS }} />

      <div className="device">
        <div className="device-island" aria-hidden="true" />
        <div className="screen" style={{ background: CONFIG.ambient.base }}>
          {/* Ambient glow inside the player */}
          <div className="ambient" aria-hidden="true" style={{ background: ambientCSS }} />

          <div className="app">
            <header className="top">
              <TabSwitcher activeTab={activeTab} onSelect={handleTabSelect} />
            </header>

            <main className="stage">
              <ArtworkStage activeTab={activeTab} />
            </main>

            <EventInfo />

            <ActionChips
  liked={liked}
  onToggleLike={handleToggleLike}
  onComments={handleComments}
  onLyrics={handleLyrics}
  onShare={handleShare}
  onMore={handleMore}
  onToast={showToast}
/>

            <Timeline fillRef={fillRef} elapsedRef={elapsedRef} />

            <PlaybackControls
              playing={playing}
              shuffleOn={shuffleOn}
              repeatOn={repeatOn}
              onToggleShuffle={handleToggleShuffle}
              onPrev={handlePrev}
              onTogglePlay={handleTogglePlay}
              onNext={handleNext}
              onToggleRepeat={handleToggleRepeat}
            />

            {CONFIG.event.bottomLabel ? (
              <footer className="bottom">
                <div className="drag-handle" aria-hidden="true" />
                <p className="bottom-label">{CONFIG.event.bottomLabel}</p>
              </footer>
            ) : null}

            {toast ? <Toast message={toast.message} leaving={!!toast.leaving} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
