"use client";

import { useEffect, useState } from "react";

type Option = { name: string; count: number };

/**
 * Pill buttons above the project grid. Choosing one hides the cards from
 * other areas (each card carries data-track); "All" shows every card.
 * Without scripts every card stays visible. The buttons report their
 * state (aria-pressed) and the new count is announced politely.
 */
export function ProjectFilter({ options, total }: { options: Option[]; total: number }) {
  const [active, setActive] = useState("All");

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>(".pj-card[data-track]");
    cards.forEach((c) => {
      c.hidden = active !== "All" && c.dataset.track !== active;
    });
  }, [active]);

  const shown = active === "All" ? total : options.find((o) => o.name === active)?.count ?? total;
  const all: Option[] = [{ name: "All", count: total }, ...options];

  return (
    <div className="pj-filter-wrap reveal">
      <div className="pj-filter" role="group" aria-label="Filter projects by area">
        {all.map((o) => (
          <button
            key={o.name}
            type="button"
            className="pj-filter-btn"
            aria-pressed={active === o.name}
            onClick={() => setActive(o.name)}
          >
            {o.name} <span className="pj-filter-count" aria-hidden>{o.count}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        Showing {shown} {shown === 1 ? "project" : "projects"}
      </p>
    </div>
  );
}
