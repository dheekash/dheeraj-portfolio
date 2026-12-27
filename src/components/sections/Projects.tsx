import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Tool } from "@/components/common/Mark";
import { Ring } from "@/components/common/Ring";
import { PopOnView } from "@/components/common/PopOnView";
import { PopText } from "@/components/common/PopText";
import { SwipeList } from "@/components/common/SwipeList";
import { compare } from "@/lib/results";
import { caseStudies, getStudy } from "@/data/work";

const featured = [
  { slug: "fabric-lakehouse-migration", tools: ["Microsoft Fabric", "SQLMesh", "Power BI"], label: "Monthly pipeline failure rate" },
  { slug: "seller-analytics-platform", tools: ["Power BI", "Snowflake", "SQL", "Python"], label: "Manual reporting effort vs. previous process" },
  { slug: "manufacturing-analytics-suite", tools: ["Azure Data Factory", "Snowflake", "dbt", "Power BI"], label: "Time per report refresh" },
];

/* Where and when, then what the role was: one separator on the line, the rest read as phrases.
   "Built at Amplify Analytix as Business Analyst" becomes "Business Analyst at Amplify Analytix";
   when the client is the employer, the role stands alone. */
function meta(study: NonNullable<ReturnType<typeof getStudy>>) {
  const where = [study.client, study.year].filter(Boolean).join(", ");
  const role = study.role?.replace(/\.$/, "");
  const built = role?.match(/^Built at (.+?) as (.+)$/);
  const mine = built ? (built[1] === study.client ? built[2] : `${built[2]} at ${built[1]}`) : role;
  return [where, mine].filter(Boolean).join(" · ");
}

export function Projects() {
  return (
    <section id="work" className="sec selected-work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="work-heading">
          <h2 className="head" id="work-title">Selected projects</h2>
          <Link className="link" href="/projects">All {caseStudies.length} projects <ArrowRight aria-hidden size={16}/></Link>
        </div>
        <SwipeList className="project-index" noun="Project">
          {featured.map(({slug,tools,label}) => {
            const study = getStudy(slug)!;
            const demo = slug === "manufacturing-analytics-suite";
            const pair = compare(study.impact[0]);
            return (
              <li key={slug}>
                <div>
                  <h3><Link href={"/work/"+slug}>{study.title}</Link></h3>
                  <p className="work-summary">{study.summary}</p>
                  <div className="work-meta">
                    <p className="tool-list">{tools.filter(tool => study.stack.includes(tool)).map(tool => <Tool key={tool} name={tool} />)}</p>
                    <p>{meta(study)}</p>
                  </div>
                </div>
                <PopOnView className="project-result">
                  {pair && (
                    <Ring percent={pair.cut} size={88} decorative>
                      <span className="ring-num"><PopText text={`${pair.cut}%${pair.atLeast ? "+" : ""}`} /></span>
                      <span className="ring-cap">lower</span>
                    </Ring>
                  )}
                  <div><strong><PopText text={study.impact[0].value} /></strong><p>{label}</p></div>
                </PopOnView>
                <ArrowRight aria-hidden size={20} />
                {demo && <Link className="link demo-link" href="/lab">Live demo <ArrowRight aria-hidden size={16}/><span className="sr-only"> with sample manufacturing data</span></Link>}
              </li>
            );
          })}
        </SwipeList>
      </div>
    </section>
  );
}

