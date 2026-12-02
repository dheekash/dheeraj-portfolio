import Link from "next/link";
import { caseStudies, getStudy } from "@/data/work";
import { Legend, ProjectRow } from "@/components/work/ProjectRow";

/* The three shown on the home page: two the résumé covers and the Amazon
   platform. The rest are one click away. */
const ON_HOME = ["fabric-lakehouse-migration", "seller-analytics-platform", "manufacturing-analytics-suite"];

/** A short list of projects, sized to one screen; the full set has its own page. */
export function Projects() {
  return (
    <section id="work" className="sec screen" aria-labelledby="work-title">
      <div className="wrap">
        <div className="head-row">
          <h2 id="work-title" className="head">Projects, measured before and after</h2>
          <Legend />
        </div>

        <ol className="projects is-brief">
          {ON_HOME.map((slug) => (
            <ProjectRow key={slug} study={getStudy(slug)!} level={3} brief />
          ))}
        </ol>

        <p className="see-all">
          <Link className="btn btn-line" href="/projects">See all {caseStudies.length} projects</Link>
        </p>
      </div>
    </section>
  );
}
