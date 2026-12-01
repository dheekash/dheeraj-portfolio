"use client";

import { useEffect } from "react";

/* The panels that catch a soft light under the pointer. */
const PANELS = ".pj-card, .sk-card, .xp-card, .cc-card, .sx-fact, .edu-card, .cs2-pn, .cs2-facts, .cs2-result dd, .ph-stats, .cf-form .card";

/**
 * Sets --mx / --my on the panel under the pointer so its CSS can draw a
 * faint light there. Mouse and trackpad only; skipped under reduced motion.
 * One passive listener, throttled to a frame.
 */
export function CardSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active: HTMLElement | null = null;
    let last: PointerEvent | null = null;
    let frame = 0;

    const clear = () => {
      active?.style.removeProperty("--mx");
      active?.style.removeProperty("--my");
      active = null;
    };
    const update = () => {
      frame = 0;
      if (!last) return;
      const panel = (last.target as Element | null)?.closest<HTMLElement>(PANELS) ?? null;
      if (panel !== active) clear();
      if (panel) {
        const r = panel.getBoundingClientRect();
        panel.style.setProperty("--mx", `${last.clientX - r.left}px`);
        panel.style.setProperty("--my", `${last.clientY - r.top}px`);
        active = panel;
      }
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", clear);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", clear);
      cancelAnimationFrame(frame);
      clear();
    };
  }, []);

  return null;
}
