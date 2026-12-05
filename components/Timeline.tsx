"use client";

/* Simulated playback timeline. The fill and the elapsed-time label are
 * driven imperatively (refs) from NowPlaying's rAF engine, so progress
 * updates never trigger React re-renders. */

import type { RefObject } from "react";
import { CONFIG } from "@/config";
import { formatTime } from "@/lib/time";

interface Props {
  fillRef: RefObject<HTMLDivElement | null>;
  elapsedRef: RefObject<HTMLSpanElement | null>;
}

export default function Timeline({ fillRef, elapsedRef }: Props) {
  return (
    <section className="timeline" aria-hidden="true">
      <div className="track">
        <div ref={fillRef} className="fill" />
      </div>
      <div className="times">
        <span ref={elapsedRef} className="time">
          0:00
        </span>
        <span className="time">{formatTime(CONFIG.autoSwitchSeconds)}</span>
      </div>
    </section>
  );
}
