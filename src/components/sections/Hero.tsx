import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="profile-intro" aria-labelledby="hero-title">
      <div className="wrap intro-grid">
      <div>
        <p className="intro-location">Dheeraj Kashyap · Bengaluru, India</p>
        <h1 id="hero-title">Senior BI &amp;<br/>Analytics Engineer</h1>
        <p className="intro-description">I build data pipelines and Power BI dashboards, including one that cut report refresh from 4 hours to 15 minutes.</p>
        <div className="actions">
          <a className="btn btn-primary" href="/lab">Try the live dashboard <ArrowRight size={16} aria-hidden /></a>
          <a className="link" href="#contact">Contact me</a>
        </div>
      </div>
      <Image src="/images/portrait.webp" alt="Portrait of Dheeraj Kashyap" width={1000} height={1340} sizes="(max-width: 740px) 120px, 300px" priority />
      </div>
    </section>
  );
}
