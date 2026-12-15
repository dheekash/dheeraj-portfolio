import type { CSSProperties, ReactNode } from "react";

/**
 * A progress ring on a raised disc: the share as a teal arc over a pale
 * track, the figure written in the middle. The arc only repeats the number,
 * so it is hidden from screen readers; pass `decorative` when the figure is
 * also written beside the ring.
 */
export function Ring({
  percent,
  size = 84,
  decorative = false,
  children,
}: {
  percent: number;
  size?: number;
  decorative?: boolean;
  children: ReactNode;
}) {
  const share = Math.min(100, Math.max(0, percent));
  return (
    <span className="ring" style={{ "--ring-size": `${size}px` } as CSSProperties} aria-hidden={decorative || undefined}>
      <svg viewBox="0 0 100 100" aria-hidden focusable="false">
        <circle className="ring-track" cx="50" cy="50" r="42" />
        <circle className="ring-arc" cx="50" cy="50" r="42" pathLength={100} strokeDasharray={`${share} 100`} />
      </svg>
      <span className="ring-text">{children}</span>
    </span>
  );
}
