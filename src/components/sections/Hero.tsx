import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Mark } from "@/components/common/Mark";
import { WordLoader } from "@/components/common/WordLoader";

/* The tools behind the work, shown by their own logos. */
const WORKS_WITH = ["Power BI", "Microsoft Fabric", "Snowflake", "Databricks", "Azure Data Factory", "Python"];

export function Hero() {
  return (
    <section id="top" className="profile-intro" aria-labelledby="hero-title">
      <div className="wrap intro-grid">
      <div>
        {/* Availability first: it is what a recruiter scans for. The name is in the header. */}
        <p className="intro-location">
          <span>Open to full-time BI roles and consulting</span>
          <span className="intro-sep" aria-hidden="true"> · </span>
          <span className="sr-only">. </span>
          <span className="intro-where">Bengaluru, India</span>
        </p>
        <h1 id="hero-title">Senior BI &amp;<br/>Analytics Engineer</h1>
        <WordLoader />
        <p className="intro-description">I build data pipelines, semantic models and Power BI dashboards, including one that cut report refresh from 4 hours to 15 minutes.</p>
        <div className="actions">
          <a className="btn btn-primary" href="/lab">Try the live dashboard <ArrowRight size={16} aria-hidden /></a>
          <a className="link" href="#contact">Contact me</a>
        </div>
        <p className="intro-tools">
          <span>Works with</span>
          {WORKS_WITH.map((t) => (
            <span key={t} title={t}><Mark name={t} size={28} /><span className="sr-only">{t}</span></span>
          ))}
        </p>
      </div>
      <Image src="/images/portrait.webp" alt="Portrait of Dheeraj Kashyap" width={1000} height={1340} sizes="(max-width: 559px) 120px, (max-width: 1023px) 240px, clamp(240px, 22vw, 380px)" priority />
      </div>
    </section>
  );
}
