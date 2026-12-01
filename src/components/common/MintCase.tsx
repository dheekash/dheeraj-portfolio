"use client";

import { useRef } from "react";

/**
 * The presentation case around the hero medals. On a fine pointer, the medal
 * under the cursor tilts its relief toward it (the pointer's position over
 * the medal sets --rx and --ry); it settles flat when the pointer leaves.
 * Reduced motion and touch screens get no tilt (see globals.css).
 */
export function MintCase({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const medal = (e.target as HTMLElement).closest<HTMLElement>(".medal");
    if (!medal || !ref.current?.contains(medal)) return;
    const r = medal.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    medal.style.setProperty("--ry", `${(x * 16).toFixed(2)}deg`);
    medal.style.setProperty("--rx", `${(-y * 12).toFixed(2)}deg`);
  };
  const onOut = (e: React.PointerEvent) => {
    const medal = (e.target as HTMLElement).closest<HTMLElement>(".medal");
    if (medal && !medal.contains(e.relatedTarget as Node)) {
      medal.style.removeProperty("--rx");
      medal.style.removeProperty("--ry");
    }
  };

  return (
    <div ref={ref} className="mint-case" aria-label={label} onPointerMove={onMove} onPointerOut={onOut}>
      {children}
    </div>
  );
}
