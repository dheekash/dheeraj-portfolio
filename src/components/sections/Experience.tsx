import Link from "next/link";
import { roles } from "@/data/roles";
import { ArrowRight, Briefcase, ChartColumnBig, Database, Headset, ShieldCheck, type LucideIcon } from "lucide-react";
import { Figure } from "@/components/common/Figure";

const iconOf: Record<string, LucideIcon> = {
  "Frontizo Business Services": Headset,
  Amazon: ShieldCheck,
  "Amplify Analytix": Database,
  "DataStream IT Solutions": ChartColumnBig,
};

/**
 * Work experience as one vertical timeline, current role first: dates on a
 * rail at the left, one card per role with its three figures and bullets,
 * all left-aligned. On narrow screens the dates sit above each card.
 */
export function Experience() {
  /* roles are newest first, so the last one holds the starting year */
  const since = roles[roles.length - 1].start.slice(-4);
  return (
    <section id="experience" className="section sx" aria-labelledby="experience-title">
      <div className="container">
        <header className="sx-head">
          <h2 id="experience-title" className="sx-title">
            Where I&rsquo;ve worked since {since}
          </h2>
        </header>

        <ol className="xp" aria-label="Roles, newest first">
          {roles.map((r, i) => {
            const Icon = iconOf[r.company] ?? Briefcase;
            return (
              <li key={r.company} className={`xp-item${r.current ? " is-current" : ""}`}>
                <p className="xp-when">{r.start} – {r.end}</p>
                <span className="xp-dot" aria-hidden><Icon size={16} strokeWidth={1.9} /></span>
                <article className="xp-card" aria-labelledby={`role-${i}`}>
                  <header className="xp-head">
                    <div>
                      <h3 id={`role-${i}`} className="xp-role">{r.title}</h3>
                      <p className="xp-meta"><span translate="no">{r.company}</span> · {r.location}</p>
                    </div>
                    {r.current && <span className="xt-current">Current</span>}
                  </header>
                  <dl className="xp-impact">
                    {r.impact.map((m) => (
                      <div key={m.label}>
                        <dt className="sr-only">{m.label}</dt>
                        <dd>
                          <span className="xp-value"><Figure value={m.value} /></span>{" "}
                          <span aria-hidden>{m.label}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="rail-bullets xp-bullets">
                    {r.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                  {r.caseStudy && (
                    <Link href={r.caseStudy.href} className="link-arrow tl-link">
                      Case study: {r.caseStudy.label} <ArrowRight size={16} className="arrow" aria-hidden />
                    </Link>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
