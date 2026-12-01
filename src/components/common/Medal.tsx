import { useId } from "react";

export type Metal = "bronze" | "silver" | "gold";

/**
 * A struck medal: a metal disc with a raised rim, an engraved legend in the
 * rim band and the face's figure in the centre. As on a minted medal, the
 * legend reads upright on both arcs: the top arc runs clockwise over the
 * crown, the bottom arc counter-clockwise under the foot. The tier word sits
 * on the top arc, so the metal never carries meaning by colour alone. The
 * metal itself is CSS (globals.css, .medal-*).
 */
export function Medal({
  metal,
  top,
  bottom,
  figure,
  caption,
  size = "sm",
  className = "",
}: {
  metal: Metal;
  top: string;
  bottom?: string;
  figure: React.ReactNode;
  caption?: string;
  size?: "sm" | "lg";
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <div className={`medal medal-${metal} medal-${size} ${className}`.trim()}>
      <svg className="medal-legend" viewBox="0 0 200 200" aria-hidden focusable="false">
        <defs>
          {/* Upper arc, left to right over the top; glyphs stand outward. */}
          <path id={`t-${id}`} d="M 22,100 A 78,78 0 0,1 178,100" />
          {/* Lower arc, left to right under the foot; glyphs stand inward. */}
          <path id={`b-${id}`} d="M 12,100 A 88,88 0 0,0 188,100" />
        </defs>
        <circle cx="100" cy="100" r="93" className="medal-rim" />
        <circle cx="100" cy="100" r="68" className="medal-field" />
        <text className="medal-text medal-text-top">
          <textPath href={`#t-${id}`} startOffset="50%" textAnchor="middle">{top}</textPath>
        </text>
        {bottom && (
          <text className="medal-text medal-text-bottom">
            <textPath href={`#b-${id}`} startOffset="50%" textAnchor="middle">{bottom}</textPath>
          </text>
        )}
      </svg>
      <div className="medal-face">
        <span className="medal-figure">{figure}</span>
        {caption && <span className="medal-caption">{caption}</span>}
      </div>
    </div>
  );
}
