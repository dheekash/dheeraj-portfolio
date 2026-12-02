import type { Metric } from "@/data/work";

/** A headline result as a before/after pair, ready to draw. */
export type Comparison = {
  label: string;
  before: string;
  after: string;
  /** after ÷ before, for the bar length. */
  ratio: number;
  change: string;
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
    return { label, before, after, ratio, change, indexed: false };
  }
  const drop = v.match(/^-([\d.]+)%$/);
  if (drop) {
    const p = parseFloat(drop[1]);
    return { label, before: "100", after: String(100 - p), ratio: 1 - p / 100, change: `${p}% lower`, indexed: true };
  }
  return null;
}
