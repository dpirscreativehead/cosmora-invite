"use client";

/* Playback controls — shuffle / previous / play-pause / next / repeat. */

import {
  IconShuffle,
  IconSkipPrevious,
  IconPlay,
  IconPause,
  IconSkipNext,
  IconRepeat,
} from "./icons";

interface Props {
  playing: boolean;
  shuffleOn: boolean;
  repeatOn: boolean;
  onToggleShuffle: () => void;
  onPrev: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onToggleRepeat: () => void;
}

export default function PlaybackControls({
  playing,
  shuffleOn,
  repeatOn,
  onToggleShuffle,
  onPrev,
  onTogglePlay,
  onNext,
  onToggleRepeat,
}: Props) {
  return (
    <section className="controls" aria-label="Playback controls">
      <button
        type="button"
        className={`ctrl small${shuffleOn ? " on" : ""}`}
        onClick={onToggleShuffle}
        aria-pressed={shuffleOn}
        aria-label="Shuffle"
      >
        <IconShuffle />
        <span className="dot" aria-hidden="true" />
      </button>

      <button type="button" className="ctrl" onClick={onPrev} aria-label="Previous">
        <IconSkipPrevious />
      </button>

      <button
        type="button"
        className={`play-btn${playing ? " playing" : ""}`}
        onClick={onTogglePlay}
        aria-label={playing ? "Pause" : "Play"}
      >
        <IconPlay className="glyph glyph-play" />
        <IconPause className="glyph glyph-pause" />
      </button>

      <button type="button" className="ctrl" onClick={onNext} aria-label="Next">
        <IconSkipNext />
      </button>

      <button
        type="button"
        className={`ctrl small${repeatOn ? " on" : ""}`}
        onClick={onToggleRepeat}
        aria-pressed={repeatOn}
        aria-label="Repeat"
      >
        <IconRepeat />
        <span className="dot" aria-hidden="true" />
      </button>
    </section>
  );
}
