import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies, metaOf } from "@/data/work";
import { Mark, hasMark } from "@/components/common/Mark";
import { leadOf } from "@/lib/results";
import { Figure } from "@/components/common/Figure";

/**
 * Every project as a card in one grid, so the work can be scanned at a
 * glance: a cover with the headline result, then the problem, the solution,
 * the other results and the stack. The whole card opens the case study.
 */
export function Projects() {
  return (
    <section id="work" className="section sx" aria-labelledby="work-title">
      <div className="container">
        <header className="sx-head reveal">
          <p className="sx-eyebrow">Portfolio</p>
          <h2 id="work-title" className="sx-title">
            Projects<span className="sx-dot">.</span>
          </h2>
          <p className="sx-intro">
            Enterprise builds across Power BI, Microsoft Fabric, Snowflake and Databricks. Each one
            starts with a business problem and ends with a measured result.
          </p>
        </header>

        <ul className="pj">
          {caseStudies.map((s) => {
            const [lead, ...rest] = s.impact;
            return (
              <li key={s.slug} className="pj-card reveal">
                <div className="pj-cover">
                  <span className="pj-logo" aria-hidden><Mark name={leadOf[s.slug]} size={24} /></span>
                  <p className="pj-lead">
                    <span className="pj-value"><Figure value={lead.value} /></span>
                    <span className="pj-label">{lead.label}</span>
                  </p>
                </div>
                <div className="pj-body">
                  <p className="pj-meta">{metaOf(s)}</p>
                  <h3 className="pj-title">
                    <Link href={`/work/${s.slug}`} className="pj-link">{s.title}</Link>
                  </h3>
                  <dl className="pj-story">
                    <div><dt>Problem</dt><dd>{s.problem}</dd></div>
                    <div><dt>Solution</dt><dd>{s.action}</dd></div>
                  </dl>
                  <ul className="pj-results" aria-label="More results">
                    {rest.map((r) => (
                      <li key={r.label}><strong><Figure value={r.value} /></strong> {r.label}</li>
                    ))}
                  </ul>
                  <ul className="pj-stack" aria-label="Stack">
                    {s.stack.slice(0, 4).map((t) => (
                      <li key={t} translate="no">
                        {hasMark(t) && <span className="pj-stack-ico" aria-hidden><Mark name={t} size={14} /></span>}
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="pj-more" aria-hidden>Read case study <ArrowRight size={15} /></span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
