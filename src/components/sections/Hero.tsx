import Image from "next/image";
import { ArrowDownRight, Download, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { CV_PDF, CV_PDF_NAME } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="intro-dk" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="intro-layout">
          <div>
            <p className="eyeline">Dheeraj Kashyap · Bengaluru, India</p>
            <h1 id="hero-title">Senior BI &amp;<br/><span>Analytics Engineer</span></h1>
            <p className="lead-dk">I build data platforms and dashboards that turn hours of reporting into minutes.</p>
            <p className="tools-dk">Power BI &nbsp; / &nbsp; Microsoft Fabric &nbsp; / &nbsp; Snowflake &nbsp; / &nbsp; Databricks</p>
            <div className="actions">
              <a className="btn btn-primary" href="#work">Explore projects <ArrowDownRight size={18} aria-hidden /></a>
              <a className="btn btn-line" href={CV_PDF} download={CV_PDF_NAME}><Download size={17} aria-hidden />Download CV</a>
              <a className="link" href="#contact">Contact me</a>
            </div>
            <p className="networks"><a href={profile.linkedinUrl}>LinkedIn <ArrowUpRight size={15}/></a><a href={profile.githubUrl}>GitHub <ArrowUpRight size={15}/></a></p>
          </div>
          <figure className="portrait-dk">
            <Image src="/images/portrait.webp" alt="Dheeraj Kashyap" width={1000} height={1340} priority sizes="(max-width: 800px) 88px, 360px"/>
            <figcaption>Open to BI roles and consulting</figcaption>
          </figure>
        </div>
        <dl className="impact-dk">
          {[
            ["7.5+", "Years in analytics"],
            ["15", "Markets supported"],
            ["200+", "Manufacturing report users"],
            ["94%", "Less time per report refresh"],
          ].map(([value,label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
