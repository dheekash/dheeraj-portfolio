"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * A thin line under the header that fills as the page is read (Goal-gradient
 * effect: people work harder the closer they are to the end). It follows the
 * scroll directly, with no easing, so it answers at once. Short pages, where
 * there is nothing to measure, show none.
 */
export function ReadingProgress() {
  const bar = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const p = room > window.innerHeight * 0.5 ? Math.min(1, Math.max(0, window.scrollY / room)) : 0;
      el.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    /* Pages settle after load (fonts, images), so measure once more shortly after. */
    const settle = setTimeout(update, 600);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      clearTimeout(settle);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <div className="read-progress" aria-hidden="true">
      <span ref={bar} />
    </div>
  );
}
