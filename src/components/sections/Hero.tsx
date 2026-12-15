import Image from "next/image";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { allCredentials } from "@/data/credentials";

export function Hero() {
  return (
    <section id="top" className="wrap zinc-intro" aria-labelledby="hero-title">
      <div>
        <div className="zinc-identity">
          <Image src="/images/portrait.webp" alt="Dheeraj Kashyap" width={1000} height={1340} sizes="64px" priority />
          <div><strong>Dheeraj Kashyap</strong><p>Bengaluru, India · Open to remote work</p></div>
        </div>
        <h1 id="hero-title">Senior BI &amp;<br/> Analytics Engineer</h1>
      </div>
      <div className="zinc-aside">
        <a href="#certifications" className="zinc-badge"><span>{allCredentials.length}</span> certifications <ArrowUpRight size={15} aria-hidden /></a>
        <p>I build data platforms and dashboards that turn hours of reporting into minutes.</p>
        <div className="actions">
          <a className="btn btn-primary" href="#work">Explore projects <ArrowDown size={16} aria-hidden /></a>
          <a className="btn btn-line" href="#contact">Contact me <ArrowUpRight size={16} aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}
