import Link from "next/link";
import { ArrowDownToLine, BookOpen, Boxes, ChartColumn, Database, Shuffle } from "lucide-react";
import { Mark, Tool } from "@/components/common/Mark";
import { getStudy } from "@/data/work";
import { alongside, layers } from "@/data/skills";

const stages = [
  { Icon: ArrowDownToLine, slug: "manufacturing-analytics-suite", tools: ["Azure Data Factory"] },
  { Icon: Database, slug: "fabric-lakehouse-migration", tools: ["Microsoft Fabric", "Snowflake", "Databricks"] },
  { Icon: Shuffle, slug: "seller-analytics-platform", tools: ["SQL", "Python"] },
  { Icon: Boxes, slug: "fabric-lakehouse-migration", tools: ["DAX"] },
  { Icon: ChartColumn, slug: "real-time-fraud-monitoring", tools: ["Power BI"] },
];

export function Technologies() {
  const moreGroups = [...layers.map((layer,i) => ({...layer, items: layer.items.filter(t=>!stages[i].tools.includes(t))})),...alongside];
  const moreCount = moreGroups.reduce((n, g) => n + g.items.length, 0);
  return (
    <section id="skills" className="sec" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="head">How I take data from source to decision</h2>
        {/* Hover behaviour from Uiverse.io by kamehame-ha; credit and styles in portfolio.css */}
        <ol className="flow-list uv-cards">
          {layers.map(({tag,line},i) => {
            const { Icon, slug, tools } = stages[i];
            const study = getStudy(slug);
            const match = study && tools.find(tool => study.stack.includes(tool));
            return (
              <li key={tag}>
                <h3><Icon aria-hidden size={24}/>{tag}</h3>
                <p>{line}</p>
                <ul>{tools.map(tool => <li key={tool}><Mark name={tool} />{tool}</li>)}</ul>
                {study && match && (
                  <div className="used-in">
                    <p>Used in: <strong>{study.title}</strong></p>
                    <Link className="case-btn" href={"/work/"+slug}>
                      <BookOpen aria-hidden size={16}/>Read case study<span className="sr-only">: {study.title}</span>
                    </Link>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
        <div className="more-row">
        <details className="more">
          <summary>More tools <span className="more-count">({moreCount})</span></summary>
          <dl className="ledger">
            {moreGroups.map(group =>
              <div key={group.tag}><dt>{group.tag}</dt><dd className="tool-list">{group.items.map(t => <Tool key={t} name={t} />)}</dd></div>
            )}
          </dl>
        </details>
        <div className="across">
          <p>Governance and delivery</p>
          <ul>{["Row- and object-level security", "Git", "Azure DevOps", "CI/CD", "UAT"].map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        </div>
      </div>
    </section>
  );
}
