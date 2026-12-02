import type { CSSProperties } from "react";
import { ScrollDepth } from "@/components/common/ScrollDepth";

/*
 * A layered forest between the introduction and the rest of the page, added
 * at the owner's request. Drawn here in code as flat shapes (no image
 * files). Each layer drifts at its own speed as the page scrolls, the far
 * ones most, which reads as depth. Decorative only.
 */

/* A small fixed-seed generator, so every build plants the same forest. */
const random = (seed: number) => () => (seed = (seed * 48271) % 2147483647) / 2147483647;

/** `count` trees spread across the width: position in %, height as a share of the band. */
function stand(seed: number, count: number, shortest: number, tallest: number) {
  const next = random(seed);
  return Array.from({ length: count }, (_, i) => ({
    x: +(((i + next() * 0.9) / count) * 104 - 2).toFixed(2),
    h: +(shortest + next() * (tallest - shortest)).toFixed(3),
  }));
}

/* A pine: tiers of drooping branches either side of a trunk, in a 60 by 138 box. */
const PINE = (() => {
  const tiers = Array.from({ length: 8 }, (_, i) => ({ y: 23 + i * 15, w: 9 + i * 3 }));
  const right = tiers.map(({ y, w }) => `Q${30 + w * 0.35} ${y - 7} ${30 + w} ${y}L${30 + w * 0.38} ${y - 4}`);
  const left = tiers.map(({ y, w }, i) => {
    const above = i ? `${30 - tiers[i - 1].w * 0.38} ${tiers[i - 1].y - 4}` : "30 0";
    return `L${30 - w} ${y}Q${30 - w * 0.35} ${y - 7} ${above}`;
  });
  const foot = tiers[tiers.length - 1];
  return `M30 0${right.join("")}L33 ${foot.y - 4}V138H27V${foot.y - 4}L${30 - foot.w * 0.38} ${foot.y - 4}${left.reverse().join("")}Z`;
})();

/* A dense broadleaf: a ragged, scalloped outline coming to a soft point, in an 80 by 130 box. */
const BUSH = (() => {
  const steps = 30;
  const next = random(91);
  const points = Array.from({ length: steps }, (_, i) => {
    const a = (i / steps) * Math.PI * 2;
    const taper = 0.28 + 0.72 * ((1 - Math.cos(a)) / 2);
    const ragged = i ? 0.8 + next() * 0.34 : 1;
    return `${(40 + 36 * Math.sin(a) * taper * ragged).toFixed(1)} ${(62 - 56 * Math.cos(a)).toFixed(1)}`;
  });
  return `M${points[0]}${[...points.slice(1), points[0]].map((p) => `A6 6 0 0 1 ${p}`).join("")}ZM37 112H43V130H37Z`;
})();

type Layer = { name: string; shape: "pine" | "bush"; drift: number; base: number; bank: string; trees: ReturnType<typeof stand> };

/* Back to front. `drift` is how far a layer travels, `base` its ground line. */
const layers: Layer[] = [
  { name: "far", shape: "pine", drift: 0.24, base: 22, bank: "M0 3C140 0 250 6 430 3S720 0 880 4S1090 6 1200 2", trees: stand(7, 22, 0.28, 0.54) },
  { name: "mid", shape: "pine", drift: 0.16, base: 14, bank: "M0 5C170 7 280 0 460 3S690 7 900 2S1100 0 1200 4", trees: stand(19, 18, 0.26, 0.5) },
  { name: "near", shape: "bush", drift: 0.08, base: 9, bank: "M0 1C120 5 300 7 480 3S760 0 930 5S1120 6 1200 3", trees: stand(43, 15, 0.2, 0.4) },
];

export function Forest() {
  return (
    <ScrollDepth className="scape">
      <svg className="scape-art" viewBox="0 0 1200 500" preserveAspectRatio="none">
        <path className="scape-mist" d="M0 0H1200V70C1050 40 960 92 830 80C690 66 640 20 480 40C330 58 260 100 130 70C70 55 30 60 0 70Z" />
        <path className="scape-haze" d="M0 230C150 200 260 262 420 240C600 214 700 168 860 200C1000 228 1100 202 1200 188V500H0Z" />
      </svg>

      <div className="scape-layer" style={{ "--drift": 0.34 } as CSSProperties}>
        <svg className="scape-art" viewBox="0 0 1200 500" preserveAspectRatio="none">
          <path className="scape-peak" d="M0 700V340C90 190 170 112 300 112C440 112 530 240 660 360C720 410 790 400 860 350C930 304 1010 304 1070 340C1130 372 1170 380 1200 372V700Z" />
        </svg>
      </div>

      {layers.map((layer) => (
        <div
          key={layer.name}
          className={`scape-layer scape-trees is-${layer.name}`}
          style={{ "--drift": layer.drift, "--base": `${layer.base}%` } as CSSProperties}
        >
          {layer.trees.map((t, i) => (
            <svg
              key={i}
              className="scape-tree"
              viewBox={layer.shape === "pine" ? "0 0 60 138" : "0 0 80 130"}
              style={{ left: `${t.x}%`, height: `${(t.h * 100).toFixed(1)}%` }}
            >
              <path d={layer.shape === "pine" ? PINE : BUSH} />
            </svg>
          ))}
          {/* the rolling ground the stand grows from */}
          <svg className="scape-bank" viewBox="0 0 1200 100" preserveAspectRatio="none">
            <path d={`${layer.bank}V100H0Z`} />
          </svg>
        </div>
      ))}

      <svg className="scape-ground" viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path d="M0 52C80 34 130 72 220 66C300 61 330 82 420 64C490 52 520 56 600 70C690 84 760 60 860 40C940 22 980 4 1040 24C1090 40 1130 56 1200 46V100H0Z" />
      </svg>
    </ScrollDepth>
  );
}
