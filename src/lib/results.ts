import type { Metric } from "@/data/work";

/** A headline result as a before/after pair, ready to draw. */
export type Comparison = {
  label: string;
  before: string;
  after: string;
  /** after ÷ before, for the bar length. */
  ratio: number;
  change: string;
  /** How much lower the later value is, in whole percent (rounded down when the source says "under"). */
  cut: number;
  /** True when the source says "under", so the cut is at least this large. */
  atLeast: boolean;
  /** True when the source gives only a percentage, so before is set to 100. */
  indexed: boolean;
};

const minutes = (n: number, unit: string) => (unit.startsWith("hr") ? n * 60 : n);

/**
 * Reads a before/after pair straight from a figure's own text:
 * "4 hrs → 15 min" is 240 minutes to 15, "12% → <1%" is 12 to (under) 1,
 * and "−70%" is an index of 100 to 30. Anything else has no pair.
 */
export function compare({ value, label }: Metric): Comparison | null {
  const v = value.replace(/−/g, "-").trim();
  const pair = v.match(/^([\d.]+)\s*(%|hrs?|min)?\s*→\s*(<)?\s*([\d.]+)\s*(%|hrs?|min)?$/);
  if (pair) {
    const [, a, au, under, b, bu] = pair;
    const ratio = minutes(parseFloat(b), bu ?? au ?? "") / minutes(parseFloat(a), au ?? bu ?? "");
    const cut = (1 - ratio) * 100;
    const [before, after] = value.split("→").map((s) => s.trim());
    /* "under N" means the cut is at least this large, so round it down. */
    const change = under ? `over ${Math.floor(cut)}% lower` : `${Math.round(cut)}% lower`;
    return { label, before, after, ratio, change, cut: under ? Math.floor(cut) : Math.round(cut), atLeast: Boolean(under), indexed: false };
  }
  const drop = v.match(/^-([\d.]+)%$/);
  if (drop) {
    const p = parseFloat(drop[1]);
    return { label, before: "100", after: String(100 - p), ratio: 1 - p / 100, change: `${p}% lower`, cut: Math.round(p), atLeast: false, indexed: true };
  }
  return null;
}

/**
 * A figure that is a single percentage ("94%", "−95%", "+22%") as its size
 * from 0 to 100, for a progress ring. Anything else has none.
 */
export function percentOf(value: string): number | null {
  const m = value.replace(/−/g, "-").trim().match(/^[+-]?([\d.]+)%$/);
  if (!m) return null;
  const p = parseFloat(m[1]);
  return p >= 0 && p <= 100 ? p : null;
}
