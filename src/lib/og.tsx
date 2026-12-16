/* Shared pieces for the link-preview images (Open Graph): the {DK} logo,
   the site's light palette and the before/after bars, so every page's card
   matches. Colours are literal here because the images are rendered on the
   server, outside the page's CSS. */
import { SITE_URL } from "@/lib/site";
import type { Comparison } from "@/lib/results";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG = {
  paper: "#FFFFFF",
  ink: "#0F172A",
  ink2: "#1E293B",
  ink3: "#475569",
  rule: "#E2E8F0",
  before: "#94A3B8",
  good: "#0F766E",
  accent: "#1D4ED8",
};
export const OG_HOST = SITE_URL.replace(/^https?:\/\//, "");

const db = (cx: number, top: number, bottom: number, body: string, line: string) => {
  const l = cx - 7, r = cx + 7, s = (bottom - top) / 3;
  return `<g stroke="${line}" stroke-width="1"><path d="M${l} ${top}V${bottom}A7 2.4 0 0 0 ${r} ${bottom}V${top}Z" fill="${body}"/><ellipse cx="${cx}" cy="${top}" rx="7" ry="2.4" fill="${body}"/><path d="M${l} ${top + s}A7 2.4 0 0 0 ${r} ${top + s}M${l} ${top + 2 * s}A7 2.4 0 0 0 ${r} ${top + 2 * s}" fill="none" stroke-width="1.3"/></g>`;
};

/** The {DK} wordmark from components/common/Logo.tsx, light-ground colours. */
export const LOGO_SRC =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 118 40"><g fill="none" stroke="${OG.ink3}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5C7 5 6.5 7 6.5 10.5V15.5C6.5 18 5.5 20 2.5 20C5.5 20 6.5 22 6.5 24.5V29.5C6.5 33 7 35 11 35"/><path d="M107 5C111 5 111.5 7 111.5 10.5V15.5C111.5 18 112.5 20 115.5 20C112.5 20 111.5 22 111.5 24.5V29.5C111.5 33 111 35 107 35"/></g><path d="M16 4H31A16 16 0 0 1 31 36H16ZM24.5 11V29H30.5A7 9 0 0 0 30.5 11Z" fill="${OG.ink}" fill-rule="evenodd"/>${db(31, 12, 28, OG.paper, OG.ink)}<path d="M52 4H61V17L73 4H85L70 19.5L86.5 36H74.5L64 25.3L61 28.4V36H52Z" fill="${OG.ink}"/>${db(94, 16, 31, OG.before, OG.paper)}</svg>`,
  );

/** White page; children are laid out top to bottom. */
export function OgFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "1200px",
        height: "630px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 72px",
        background: OG.paper,
        fontFamily: "system-ui, sans-serif",
        color: OG.ink,
      }}
    >
      {children}
    </div>
  );
}

/** Logo on the left, what the page is on the right, over a rule. */
export function OgTopBar({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: "22px", borderBottom: `2px solid ${OG.ink}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO_SRC} width={147} height={50} alt="" />
      <div style={{ display: "flex", fontSize: "22px", color: OG.ink3 }}>{label}</div>
    </div>
  );
}

/** A result as the site draws it: grey bar before, solid bar after. */
export function OgCompare({ c }: { c: Comparison }) {
  const TRACK = 700;
  const row = (name: string, value: string, width: number, color: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
      <div style={{ display: "flex", width: "90px", fontSize: "22px", color: OG.ink3 }}>{name}</div>
      <div style={{ display: "flex", width: `${TRACK}px` }}>
        <div style={{ display: "flex", width: `${Math.max(width, 6)}px`, height: "34px", background: color }} />
      </div>
      <div style={{ display: "flex", fontSize: "34px", fontWeight: 700 }}>{value}</div>
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div style={{ display: "flex", gap: "16px", fontSize: "24px" }}>
        <div style={{ display: "flex", fontWeight: 700 }}>{c.label}</div>
        <div style={{ display: "flex", color: OG.good, fontWeight: 700 }}>{c.change}</div>
      </div>
      {row("Before", c.before, TRACK, OG.before)}
      {row("After", c.after, TRACK * c.ratio, OG.accent)}
    </div>
  );
}
