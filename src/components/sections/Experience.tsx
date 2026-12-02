import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { ResultIcon } from "@/components/common/ResultIcon";
import { roles, since } from "@/data/roles";

/**
 * Work history in brief, sized to one screen: one line per role with its
 * first headline figure. The experience page has every result.
 */
export function Experience() {
  return (
    <section id="experience" className="sec screen" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title" className="head">Where I&rsquo;ve worked since {since}</h2>

        <ol className="brief" aria-label="Roles, newest first">
          {roles.map((r) => (
            <li key={r.company + r.start} className={r.isBreak ? "brief-role is-break" : "brief-role"}>
              <p className="brief-when">{r.start} to {r.end}</p>
              <div>
                <h3 className="brief-title">
                  {r.isBreak && <GraduationCap aria-hidden className="inline-icon" />}
                  {r.title}
                </h3>
                {!r.isBreak && (
                  <p className="brief-company">
                    <span translate="no">{r.company}</span>
                    {r.current && ", current role"}
                  </p>
                )}
              </div>
              {r.figures[0] && (
                <p className="brief-fig">
                  <ResultIcon kind={r.figures[0].kind} />
                  <strong>{r.figures[0].value}</strong> <span>{r.figures[0].label}</span>
                </p>
              )}
            </li>
          ))}
        </ol>

        <p className="see-all">
          <Link className="btn btn-line" href="/experience">See full experience</Link>
        </p>
      </div>
    </section>
  );
}
