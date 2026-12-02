import Link from "next/link";
import { roles, type Role } from "@/data/roles";

const SHOWN = 3;

/* The current role opens with its first results; everything else folds away
   behind a plain disclosure, so the history scans quickly on a phone. */
function Bullets({ r }: { r: Role }) {
  if (r.isBreak) return <p className="job-note">{r.bullets[0]}</p>;
  const open = r.current ? r.bullets.slice(0, SHOWN) : [];
  const folded = r.current ? r.bullets.slice(SHOWN) : r.bullets;
  return (
    <>
      {open.length > 0 && <ul className="bullets">{open.map((b) => <li key={b}>{b}</li>)}</ul>}
      {folded.length > 0 && (
        <details className="more">
          <summary>
            {r.current ? `${folded.length} more from this role` : "What I did"}
            <span className="sr-only"> at {r.company}</span>
          </summary>
          <ul className="bullets">{folded.map((b) => <li key={b}>{b}</li>)}</ul>
        </details>
      )}
    </>
  );
}

/**
 * Work history as a ledger, newest first, with dates in the margin. Titles,
 * dates and results come from the résumé.
 */
export function Experience() {
  /* roles are newest first, so the last one holds the starting year */
  const since = roles[roles.length - 1].start.slice(-4);
  return (
    <section id="experience" className="sec" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title" className="head">Where I&rsquo;ve worked since {since}</h2>

        <ol className="jobs" aria-label="Roles, newest first">
          {roles.map((r) => (
            <li key={r.company + r.start} className={r.isBreak ? "job is-break" : "job"}>
              <div className="job-when">
                <p>{r.start} to {r.end}</p>
                <p>{r.location}</p>
              </div>
              <div className="job-body">
                <h3 className="job-title">{r.title}</h3>
                {!r.isBreak && (
                  <p className="job-company">
                    <span translate="no">{r.company}</span>
                    {r.current && ", current role"}
                  </p>
                )}
                {r.figures.length > 0 && (
                  <dl className="figs">
                    {r.figures.map((f) => (
                      <div key={f.label}>
                        <dt>{f.label}</dt>
                        <dd>{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <Bullets r={r} />
                {r.caseStudy && (
                  <p className="job-case">
                    <Link className="link" href={r.caseStudy.href}>Case study: {r.caseStudy.label}</Link>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
