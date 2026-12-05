"use client";

/* The large square "album artwork" stage. Panels for every tab are
 * stacked in the same square and cross-fade, so switching tabs never
 * shifts the layout.
 *
 * TAB PANEL 1  — main event artwork (image placeholder until
 *                CONFIG.artworkSrc is set in /config.ts)
 * TAB PANEL 2+ — empty placeholders, ready for your content. To add
 *                content to a tab, render it inside its panel below.
 */

import type { ComponentType, SVGProps } from "react";
import { CONFIG } from "@/config";
import { IconMusicNote, IconVideo, IconInfo } from "./icons";

const PANEL_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  video: IconVideo,
  details: IconInfo,
};

interface Props {
  activeTab: number;
}

export default function ArtworkStage({ activeTab }: Props) {
  return (
    <div className="stage-frame">
      <div className="stage-square">
        {/* --- Tab panel 1: main event artwork -------------------------- */}
        <div
          className={`stage-panel${activeTab === 0 ? " active" : ""}`}
          role="tabpanel"
          aria-label={CONFIG.tabs[0]?.label ?? "Artwork"}
        >
          {CONFIG.artworkSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="artwork"
              src={CONFIG.artworkSrc}
              alt={CONFIG.artworkAlt}
              draggable={false}
            />
          ) : (
            <div className="artwork-placeholder">
              <span className="placeholder-icon">
                <IconMusicNote />
              </span>
              <span className="placeholder-title">Event artwork</span>
              <span className="placeholder-hint">
                Placeholder — set artworkSrc in config.ts
              </span>
            </div>
          )}
        </div>

        {/* --- Tab panels 2+: empty placeholders --------------------------
         * Add the real content for each tab inside its panel here. */}
        {CONFIG.tabs.slice(1).map((tab, idx) => {
  const i = idx + 1;
  const PanelIcon = PANEL_ICONS[tab.id] ?? IconInfo;

  return (
    <div
      key={tab.id}
      className={`stage-panel${activeTab === i ? " active" : ""}`}
      role="tabpanel"
      aria-label={tab.label}
    >
      {i === 1 && CONFIG.artwork2Src ? (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    className="artwork"
    src={CONFIG.artwork2Src}
    alt="Guests artwork"
    draggable={false}
  />
) : i === 2 && CONFIG.artwork3Src ? (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    className="artwork"
    src={CONFIG.artwork3Src}
    alt="Details artwork"
    draggable={false}
  />
) : tab.placeholder ? (
  <div className="artwork-placeholder subtle">
    <span className="placeholder-icon">
      <PanelIcon />
    </span>
    <span className="placeholder-title">{tab.placeholder}</span>
  </div>
) : null}
    </div>
  );
})}
      </div>
    </div>
  );
}
