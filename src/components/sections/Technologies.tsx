import Link from "next/link";
import { ArrowDownToLine, Boxes, ChartColumn, Database, Shuffle } from "lucide-react";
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
  return (
    <section id="skills" className="sec" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="head">How I take data from source to decision</h2>
        {/* Coloured hover cards from Uiverse.io by kamehame-ha; credit and styles in portfolio.css */}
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
                {study && match && <p className="used-in">Used in <Link className="link" href={"/work/"+slug}>{study.title}</Link></p>}
              </li>
            );
          })}
        </ol>
        <details className="more">
          <summary>More tools</summary>
          <dl className="ledger">
            {[...layers.map((layer,i) => ({...layer, items: layer.items.filter(t=>!stages[i].tools.includes(t))})),...alongside].map(group =>
              <div key={group.tag}><dt>{group.tag}</dt><dd className="tool-list">{group.items.map(t => <Tool key={t} name={t} />)}</dd></div>
            )}
          </dl>
        </details>
      </div>
    </section>
  );
}
