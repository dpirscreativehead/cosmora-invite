/* Event title & subtitle — the "song title / artist" block. */

import { CONFIG } from "@/config";

export default function EventInfo() {
  return (
    <section className="info">
      <h1 className="info-title">{CONFIG.event.title}</h1>
      <p className="info-subtitle">{CONFIG.event.subtitle}</p>
    </section>
  );
}
