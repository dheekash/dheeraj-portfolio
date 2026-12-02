"use client";

import { useEffect, useState } from "react";

type Option = { name: string; count: number };

/**
 * Text toggles above the project list. Choosing one hides the rows from
 * other areas (each row carries data-track); "All" shows every row.
 * Without scripts every row stays visible. The buttons report their state
 * (aria-pressed) and the new count is announced politely.
 */
export function ProjectFilter({ options, total }: { options: Option[]; total: number }) {
  const [active, setActive] = useState("All");

  useEffect(() => {
    document.querySelectorAll<HTMLElement>(".proj[data-track]").forEach((row) => {
      row.hidden = active !== "All" && row.dataset.track !== active;
    });
  }, [active]);

  const shown = active === "All" ? total : options.find((o) => o.name === active)?.count ?? total;

  return (
    <>
      <div className="filter" role="group" aria-label="Filter projects by area">
        {[{ name: "All", count: total }, ...options].map((o) => (
          <button key={o.name} type="button" aria-pressed={active === o.name} onClick={() => setActive(o.name)}>
            {o.name} <span aria-hidden>({o.count})</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        Showing {shown} {shown === 1 ? "project" : "projects"}
      </p>
    </>
  );
}
