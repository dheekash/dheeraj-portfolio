import Link from "next/link";
import { metaOf, type CaseStudy } from "@/data/work";
import { compare } from "@/lib/results";
import { Compare } from "@/components/work/Compare";
import { Mark, Tool, hasLogo } from "@/components/common/Mark";
import { TrackIcon } from "@/components/work/TrackIcon";

/** The key to the bars, shown once above a list of projects. */
export function Legend() {
  return (
    <p className="legend">
      <span><i className="swatch" aria-hidden /> Before</span>
      <span><i className="swatch is-after" aria-hidden /> After</span>
      <span>Each pair has its own scale.</span>
    </p>
  );
}

/**
 * One project as a report row: the story on the left, the headline result
 * drawn before and after on the right. The brief form, used on the home
 * page, leaves the tools and the other results to the projects page.
 */
export function ProjectRow({ study: s, level, brief = false }: { study: CaseStudy; level: 2 | 3; brief?: boolean }) {
  const Title = level === 2 ? "h2" : "h3";
  const [lead, ...rest] = s.impact;
  const pair = compare(lead);
  const logos = s.stack.filter(hasLogo);
  return (
    <li className={brief ? "proj is-brief" : "proj"} data-track={s.track}>
      <div className="proj-text">
        <Title className="proj-title">
          <Link href={`/work/${s.slug}`}>{s.title}</Link>
        </Title>
        <p className="proj-meta">
          <TrackIcon track={s.track} />
          <span>{metaOf(s)}</span>
          {brief && (
            <span className="proj-logos">
              <span className="sr-only">Tools include {logos.join(", ")}</span>
              {logos.map((t) => <span key={t} title={t}><Mark name={t} size={18} /></span>)}
            </span>
          )}
        </p>
        <p className="proj-summary">{s.summary}</p>
        {!brief && (
          <>
            <p className="proj-tools tool-list">{s.stack.slice(0, 5).map((t) => <Tool key={t} name={t} />)}</p>
            <p>
              <Link className="link proj-read" href={`/work/${s.slug}`}>
                Read the case study<span className="sr-only">: {s.title}</span>
              </Link>
            </p>
          </>
        )}
      </div>
      <div className="proj-data">
        {pair && <Compare c={pair} />}
        {!brief && (
          <ul className="also" aria-label="Other results">
            {rest.map((m) => (
              <li key={m.label}><strong>{m.value}</strong> {m.label.toLowerCase()}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
