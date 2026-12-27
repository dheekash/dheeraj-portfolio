import Link from "next/link";
import { roles, since } from "@/data/roles";
import { CompanyLogo } from "@/components/common/CompanyLogo";
import { RoleRow } from "@/components/sections/RoleRow";

/**
 * Work history in brief, sized to one screen: one line per role with its
 * first headline figure. The experience page has every result. On phones the
 * rows fold to a line each and the figure opens with a tap (see RoleRow).
 */
export function Experience() {
  return (
    <section id="experience" className="sec screen" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title" className="head">Where I&rsquo;ve worked since {since}</h2>

        <ol className="brief" aria-label="Roles, newest first">
          {roles.map((r, i) => (
            <RoleRow
              key={r.company + r.start}
              className={r.isBreak ? "brief-role is-break" : r.end === "Present" ? "brief-role is-current" : "brief-role"}
              foldable={!r.isBreak && !!r.figures[0]}
              startOpen={r.current}
              name={r.title}
              controls={`role-${i}-result`}
            >
              <p className="brief-when">{r.start} to {r.end}</p>
              <div className="brief-main">
                <CompanyLogo company={r.company} isBreak={r.isBreak} />
                <div>
                  <h3 className="brief-title">{r.title}</h3>
                  {!r.isBreak && (
                    <p className="brief-company">
                      <span translate="no">{r.company}</span>
                    </p>
                  )}
                  {r.current && r.bullets[0] && <p className="brief-scope">{r.bullets[0]}</p>}
                </div>
              </div>
              {r.figures[0] && (
                <p className="brief-fig" id={`role-${i}-result`}>
                  <strong>{r.figures[0].value}</strong> <span>{r.figures[0].label}</span>
                </p>
              )}
            </RoleRow>
          ))}
        </ol>

        <p className="see-all">
          <Link className="btn btn-line" href="/experience">See full experience</Link>
        </p>
      </div>
    </section>
  );
}
