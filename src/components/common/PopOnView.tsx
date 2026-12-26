"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Plays the digit pop-in once, when this block first scrolls into view.
 * It only arms itself when the block starts below the fold and motion is
 * allowed, so server-rendered text is never hidden for no-script visitors,
 * for anything already on screen, or under "reduce motion". The state is a
 * data attribute, not React state, so nothing re-renders.
 */
export function PopOnView({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return;
    el.dataset.pop = "armed";
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.pop = "in";
        watch.disconnect();
      },
      { threshold: 0.6 },
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
