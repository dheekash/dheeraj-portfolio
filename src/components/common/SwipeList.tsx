"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";

/**
 * A list that wide screens stack (all of it is in the CSS) and phones scroll sideways, one card
 * at a time with the next one peeking. Under it, "Project 1 of 3" says where you are. The count
 * is written to the page by an observer on the list's own scroll area, not kept in React state,
 * so swiping re-renders nothing and no scroll listener is involved.
 */
export function SwipeList({ className, noun, children }: { className?: string; noun: string; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const place = useRef<HTMLSpanElement>(null);
  const total = Children.count(children);

  useEffect(() => {
    const ul = list.current;
    const out = place.current;
    if (!ul || !out) return;
    const cards = Array.from(ul.children);
    const seen = cards.map(() => 0);
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen[cards.indexOf(e.target)] = e.intersectionRatio;
        /* the card showing most is the current one; the first wins a tie, as when all are in view */
        out.textContent = String(seen.indexOf(Math.max(...seen)) + 1);
      },
      { root: ul, threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    cards.forEach((card) => watch.observe(card));
    return () => watch.disconnect();
  }, []);

  return (
    <>
      <ul ref={list} className={className}>{children}</ul>
      <p className="swipe-count" aria-hidden="true">{noun} <span ref={place}>1</span> of {total}</p>
    </>
  );
}
