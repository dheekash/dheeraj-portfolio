import Image from "next/image";
import { Factory, MapPin, Target, Wrench } from "lucide-react";
import { Tool } from "@/components/common/Mark";

const CORE = ["Power BI", "Microsoft Fabric", "SQL", "Python", "Databricks", "Snowflake"];

/**
 * About, set as a headline in the margin with the text beside it, then the
 * practical facts as a ledger rather than a set of boxes.
 */
export function AboutSection() {
  return (
    <section id="about" className="sec screen" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div>
          <Image className="about-photo" src="/images/portrait.webp" alt="Dheeraj Kashyap" width={1000} height={1340} sizes="160px"/>
          <h2 id="about-title" className="head">From support-floor reports to Fabric lakehouses</h2>
        </div>

        <div className="about-body">
          <div className="prose">
            <p>
              I&rsquo;m a BI and analytics engineer focused on enterprise reporting, semantic
              modelling and modern data platforms. My work sits between business requirements, data
              engineering and decisions: I design semantic models, build data pipelines and deliver
              reporting for finance, operations, sales and executive teams.
            </p>
            <p>
              In 7+ years I&rsquo;ve moved from support-floor reporting, to risk and fraud analytics
              at Amazon, to Fabric lakehouse platforms for clients across 15 countries. One question
              drives every project:
            </p>
            <blockquote className="about-quote">Does this help people make better decisions?</blockquote>
            <p>
              Outside the data world, you&rsquo;ll usually find me lifting, watching football,
              exploring anime and films, or looking for good food.
            </p>
          </div>

          <dl className="ledger">
            <div><dt><MapPin aria-hidden className="inline-icon" />Based in</dt><dd>Bengaluru, India (IST, UTC+5:30)</dd></div>
            <div><dt><Target aria-hidden className="inline-icon" />Focus</dt><dd>Semantic models, lakehouses, pipelines, executive reporting</dd></div>
            <div><dt><Wrench aria-hidden className="inline-icon" />Core tools</dt><dd className="tool-list">{CORE.map((t) => <Tool key={t} name={t} />)}</dd></div>
            <div><dt><Factory aria-hidden className="inline-icon" />Industries</dt><dd>Manufacturing, sales, risk and fraud, retail, customer analytics</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
