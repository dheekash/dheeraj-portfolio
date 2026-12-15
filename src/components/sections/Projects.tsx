import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies, getStudy } from "@/data/work";

const featured = [
  "fabric-lakehouse-migration",
  "seller-analytics-platform",
  "manufacturing-analytics-suite",
];

export function Projects() {
  return (
    <section id="work" className="wrap selected-work" aria-labelledby="work-title">
      <div className="work-heading">
        <h2 className="head" id="work-title">Selected projects</h2>
        <Link className="link" href="/projects">All {caseStudies.length} projects</Link>
      </div>
      <ul className="project-index">
        {featured.map(slug => {
          const study = getStudy(slug)!;
          const result = study.impact[0];
          return (
            <li key={slug}>
              <Link href={"/work/"+slug}>
                <div><h3>{study.title}</h3><p>{study.stack.slice(0, 3).join(" · ")}</p></div>
                <div className="project-result"><strong>{result.value}</strong><p>{result.label}</p></div>
                <ArrowUpRight size={21} aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
      <p id="lab" className="demo-link"><Link className="link" href="/lab">Try the manufacturing dashboard in Data Lab →</Link></p>
    </section>
  );
}
