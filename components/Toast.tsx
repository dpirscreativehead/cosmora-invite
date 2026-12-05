"use client";

/* Small transient feedback pill (share / copy / placeholder messages). */

interface Props {
  message: string;
  leaving: boolean;
}

export default function Toast({ message, leaving }: Props) {
  return (
    <div className={`toast${leaving ? " leaving" : ""}`} role="status">
      {message}
    </div>
  );
}
