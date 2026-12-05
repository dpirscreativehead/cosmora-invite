"use client";

/* Interaction row — like / comments / lyrics / share / more chips. */

import { CONFIG } from "@/config";
import {
  IconThumbUpOutline,
  IconThumbUpFilled,
  IconComment,
  IconCalendar,
  IconYouTube,
  IconLyrics,
  IconShare,
  IconMoreVert,
} from "./icons";

interface Props {
  liked: boolean;
  onToggleLike: () => void;
  onComments: () => void;
  onLyrics: () => void;
  onShare: () => void;
  onMore: () => void;
  
  onToast: (message: string) => void;
}

export default function ActionChips({
  liked,
  onToggleLike,
  onComments,
  onLyrics,
  onShare,
  onMore,
  onToast,
  
}: Props) {
  return (
    <section className="chips" aria-label="Interactions">
      <button
        type="button"
        className={`chip like${liked ? " on" : ""}`}
        onClick={onToggleLike}
        aria-pressed={liked}
        aria-label={liked ? "Remove like" : "Like"}
      >
        <span className="chip-icon">
          {liked ? <IconThumbUpFilled /> : <IconThumbUpOutline />}
        </span>
        {CONFIG.event.likeCount ? (
          <span className="chip-text">{CONFIG.event.likeCount}</span>
        ) : null}
      </button>

      <button
  type="button"
  className="chip"
  onClick={handleSaveToCalendar}
  aria-label="Save COSMORA to calendar"
>
  <span className="chip-icon">
    <IconCalendar />
  </span>
  <span className="chip-text">Save Event</span>
</button>

      <button
  type="button"
  className="chip icon-only"
  onClick={() => onToast("Live link will be available here")}
  aria-label="YouTube live link"
>
  <span className="chip-icon">
    <IconYouTube />
  </span>
</button>

      <button
        type="button"
        className="chip icon-only"
        onClick={onShare}
        aria-label="Share invitation"
      >
        <span className="chip-icon">
          <IconShare />
        </span>
      </button>

      
    </section>
  );
}
const handleSaveToCalendar = () => {
  const eventUrl = new URL(
    "https://calendar.google.com/calendar/render"
  );

  eventUrl.search = new URLSearchParams({
    action: "TEMPLATE",
    text: "COSMORA – 24th Annual Day Celebration",
    dates: "20261219T160000/20261219T200000",
    ctz: "Asia/Kolkata",
    details:
      "Join us for COSMORA, the 24th Annual Day Celebration of De Paul International Residential School.",
    location:
      "De Paul International Residential School, Mysore, Karnataka, India",
  }).toString();

  window.open(eventUrl.toString(), "_blank", "noopener,noreferrer");
};
const handleYouTube = () => {
  alert("Live link will be available here");
};

const onShare = async () => {
  const message = `We, the management, staff & students solicit your esteemed presence on the occasion of 24th Annual Day Celebration @ De Paul International Residential School, Mysore.

Your gracious presence will add brilliance to our celebration.

https://dpirs.org/cosmora-invite`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: "24th Annual Day Celebration",
        text: message,
      });
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        console.error("Sharing failed:", error);
      }
    }
  } else {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }
};