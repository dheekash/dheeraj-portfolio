import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { roles } from "@/data/roles";
import { ResultIcon } from "@/components/common/ResultIcon";

/**
 * Every role in full, newest first: dates in the margin, headline figures,
 * and all the results. Titles, dates and results come from the résumé.
 */
export function JobList() {
  return (
    <ol className="jobs" aria-label="Roles, newest first">
      {roles.map((r) => (
        <li key={r.company + r.start} className={r.isBreak ? "job is-break" : "job"}>
          <div className="job-when">
            <p>{r.start} to {r.end}</p>
            <p>{r.location}</p>
          </div>
          <div className="job-body">
            <h2 className="job-title">
              {r.isBreak && <GraduationCap aria-hidden className="inline-icon" />}
              {r.title}
            </h2>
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
                    <dd><ResultIcon kind={f.kind} />{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {r.isBreak ? (
              <p className="job-note">{r.bullets[0]}</p>
            ) : (
              <ul className="bullets">{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            )}
            {r.caseStudy && (
              <p className="job-case">
                <Link className="link" href={r.caseStudy.href}>Case study: {r.caseStudy.label}</Link>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
