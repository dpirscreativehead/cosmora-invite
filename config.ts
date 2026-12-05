/* =====================================================================
 *  CONFIGURATION — every editable value lives in this single object.
 *  Change these values to customise the invitation. No other file
 *  needs to be touched for content, timing or colours.
 * ===================================================================== */

export interface AmbientGlow {
  /** Any CSS colour, e.g. "rgba(124, 77, 255, 0.16)" — keep alpha low */
  color: string;
  /** Radius of the glow in `vmax` units (larger = softer/wider) */
  size: number;
  /** Horizontal centre of the glow, % of width (0–100) */
  x: number;
  /** Vertical centre of the glow, % of height (0–100) */
  y: number;
}

export interface TabConfig {
  id: string;
  /** Label shown in the top tab switcher */
  label: string;
  /**
   * Placeholder shown inside the tab panel until real content is added.
   * Set to "" for a completely empty panel.
   */
  placeholder: "";
}

export const CONFIG = {
  /* ---- Event details ------------------------------------------------ */
  event: {
    /** Main title — the big white line under the artwork */
    title: "COSMORA",
    /** Subtitle — smaller grey line (description / school / details) */
    subtitle: "24th Annual Day Celebration • DPIRS • Additional details",
    /** Placeholder like count chip, e.g. "68K" */
    likeCount: "68K",
    /** Placeholder comments count chip, e.g. "34" */
    commentCount: "34",
    /** Small line at the very bottom (like the playlist line in the app).
     *  Set to "" to hide the whole bottom row. */
    bottomLabel: "Cosmora  mix",
  },

  /* ---- Main artwork --------------------------------------------------- */
  /** Replace "" with your artwork path/URL, e.g. "/event-artwork.jpg".
   *  While it is empty, a clearly-marked placeholder square is shown. */
  
artworkSrc: "/cosmora-invite/artwork%201.webp",
artwork2Src: "/cosmora-invite/artwork%202.webp",
artwork3Src: "/cosmora-invite/artwork%203.webp",

  

  
  artworkAlt: "Event artwork",

  /* ---- Top tabs -------------------------------------------------------- */
  tabs: [
    { id: "artwork", label: "Event", placeholder: "" },
    { id: "video", label: "Date", placeholder: "Guest Details" },
    { id: "details", label: "Guests", placeholder: "Content placeholder" },
  ] as TabConfig[],

  /* ---- Automatic tab switching ---------------------------------------- */
  /** Seconds each tab stays visible before auto-switching to the next.
   *  Also drives the simulated timeline (total time label). */
  autoSwitchSeconds: 7,

  /* ---- Interaction buttons -------------------------------------------- */
  interaction: {
    /** Text inside the lyrics-style chip */
    lyricsLabel: "Lyrics",
  },

  /* ---- Sharing ---------------------------------------------------------- */
  share: {
    /** Used as the Web Share title and the document title */
    title: "You're invited — COSMORA",
    /** Short message shared alongside the link */
    text: "Join us at COSMORA",
  },

  /* ---- Ambient background -----------------------------------------------
   * The base colour plus soft radial glows. Adjust independently of the
   * artwork to re-theme the whole page. */
  ambient: {
    /** Deep teal-black base colour */
    base: "#1c0603",
    glows: [
      { color: "rgba(126, 87, 255, 0.12)", size: 75, x: 12, y: 16 },
      { color: "rgba(18, 29, 61, 0.09)", size: 85, x: 88, y: 66 },
      { color: "rgba(55, 11, 34, 0.06)", size: 70, x: 45, y: 98 },
    ] as AmbientGlow[],
  },
};
