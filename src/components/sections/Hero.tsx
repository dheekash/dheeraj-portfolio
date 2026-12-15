import Image from "next/image";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="wrap profile-intro" aria-labelledby="hero-title">
      <div>
        <p className="intro-location">Dheeraj Kashyap · Bengaluru, India</p>
        <h1 id="hero-title">Senior BI &amp;<br/>Analytics Engineer</h1>
        <p className="intro-description">I build data pipelines and Power BI dashboards that cut reporting time from hours to minutes.</p>
        <div className="actions">
          <a className="btn btn-primary" href="#work">Explore projects <ArrowDown size={16} aria-hidden /></a>
          <a className="link" href="#contact">Contact me</a>
        </div>
      </div>
      <Image src="/images/portrait.webp" alt="Dheeraj Kashyap" width={1000} height={1340} sizes="(max-width: 740px) 84px, 300px" priority />
    </section>
  );
}
