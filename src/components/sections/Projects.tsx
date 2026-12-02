import Link from "next/link";
import { caseStudies, metaOf, tracks } from "@/data/work";
import { compare } from "@/lib/results";
import { Compare } from "@/components/work/Compare";
import { ProjectFilter } from "@/components/sections/ProjectFilter";

const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/**
 * Projects as a report: one row each, the story on the left and the
 * headline result drawn before and after on the right.
 */
export function Projects() {
  return (
    <section id="work" className="sec" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title" className="head">
          {WORDS[caseStudies.length] ?? caseStudies.length} projects, measured before and after
        </h2>
        <p className="legend">
          <span><i className="swatch" aria-hidden /> Before</span>
          <span><i className="swatch is-after" aria-hidden /> After</span>
          <span>Each pair has its own scale.</span>
        </p>

        <ProjectFilter
          total={caseStudies.length}
          options={tracks.map((t) => ({ name: t, count: caseStudies.filter((s) => s.track === t).length }))}
        />

        <ol className="projects">
          {caseStudies.map((s) => {
            const [lead, ...rest] = s.impact;
            const pair = compare(lead);
            return (
              <li key={s.slug} className="proj" data-track={s.track}>
                <div className="proj-text">
                  <h3 className="proj-title">
                    <Link href={`/work/${s.slug}`}>{s.title}</Link>
                  </h3>
                  <p className="proj-meta">{metaOf(s)}</p>
                  <p className="proj-summary">{s.summary}</p>
                  <p className="proj-tools" translate="no">{s.stack.slice(0, 5).join(", ")}</p>
                  <p>
                    <Link className="link proj-read" href={`/work/${s.slug}`}>
                      Read the case study<span className="sr-only">: {s.title}</span>
                    </Link>
                  </p>
                </div>
                <div className="proj-data">
                  {pair && <Compare c={pair} />}
                  <ul className="also" aria-label="Other results">
                    {rest.map((m) => (
                      <li key={m.label}><strong>{m.value}</strong> {m.label.toLowerCase()}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
