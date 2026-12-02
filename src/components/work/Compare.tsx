import type { Comparison } from "@/lib/results";

/**
 * One result drawn as a report would draw it: the earlier value as a grey
 * bar, the later one solid, and the change in the "improvement" colour.
 * The values are written beside the bars, so nothing depends on colour or
 * length alone.
 */
export function Compare({ c, large = false }: { c: Comparison; large?: boolean }) {
  return (
    <figure className={large ? "cmp is-large" : "cmp"}>
      <figcaption className="cmp-label">
        {c.label}
        {c.indexed && <span className="cmp-note"> (index, before = 100)</span>}
      </figcaption>
      <dl className="cmp-rows">
        <div className="cmp-row">
          <dt>Before</dt>
          <dd>
            <span className="cmp-track" aria-hidden><span className="cmp-bar" style={{ width: "100%" }} /></span>
            <span className="cmp-value">{c.before}</span>
          </dd>
        </div>
        <div className="cmp-row is-after">
          <dt>After</dt>
          <dd>
            <span className="cmp-track" aria-hidden><span className="cmp-bar" style={{ width: `${(c.ratio * 100).toFixed(2)}%` }} /></span>
            <span className="cmp-value">{c.after}</span>
          </dd>
        </div>
      </dl>
      <p className="cmp-change">{c.change}</p>
    </figure>
  );
}
