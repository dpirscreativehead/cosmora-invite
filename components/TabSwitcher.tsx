"use client";

/* Top navigation — three-tab segmented switcher (YouTube Music style). */

import { CONFIG } from "@/config";

interface Props {
  activeTab: number;
  onSelect: (index: number) => void;
}

export default function TabSwitcher({ activeTab, onSelect }: Props) {
  const count = CONFIG.tabs.length;
  return (
    <nav className="tab-bar" aria-label="Content tabs">
      <div className="tab-pill" role="tablist">
        <span
          className="tab-indicator"
          aria-hidden="true"
          style={{
            width: `calc((100% - 8px) / ${count})`,
            transform: `translateX(${activeTab * 100}%)`,
          }}
        />
        {CONFIG.tabs.map((tab, i) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={i === activeTab}
            className={`tab-btn${i === activeTab ? " active" : ""}`}
            onClick={() => onSelect(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
