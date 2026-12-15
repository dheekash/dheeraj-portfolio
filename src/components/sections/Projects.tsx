import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies, getStudy } from "@/data/work";

const featured = [
  { slug: "fabric-lakehouse-migration", before: "12%", after: "<1%", ratio: 1/12, summary: "I migrated six source systems to Microsoft Fabric and added automated checks to over 200 SQLMesh models." },
  { slug: "seller-analytics-platform", before: "100", after: "30", ratio: .3, summary: "I built self-service reporting across ten marketplaces using Snowflake and more than 100 DAX measures." },
  { slug: "manufacturing-analytics-suite", before: "4 hrs", after: "15 min", ratio: 15/240, summary: "I connected factory data to Power BI and aligned production metrics across 15 markets." },
];

export function Projects() {
  return (
    <section id="work" className="sec" aria-labelledby="work-title">
      <div className="wrap">
        <p className="eyeline">Selected work</p>
        <h2 className="head" id="work-title">What changed after delivery</h2>
        <div className="studies-dk">
          {featured.map(({slug,before,after,ratio,summary}) => {
            const study = getStudy(slug)!;
            return (
              <Link key={slug} href={"/work/"+slug}>
                <div className="plot-dk">
                  <strong>{study.impact[0].label}{before === "100" && " (index)"}</strong>
                  {[[before,"Before"],[after,"After"]].map(([value,label],i) =>
                    <div key={label}><span>{label}</span><i style={{width: (i ? ratio*100 : 100)+"%"}}/><b>{value}</b></div>
                  )}
                </div>
                <h3>{study.title}</h3>
                <p>{summary}</p>
                <span>Read case study <ArrowUpRight size={18} aria-hidden /></span>
              </Link>
            );
          })}
        </div>
        <Link className="link" href="/projects">See all {caseStudies.length} projects</Link>
      </div>
    </section>
  );
}
