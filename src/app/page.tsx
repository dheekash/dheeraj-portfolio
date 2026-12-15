import { Hero } from "@/components/sections/Hero";
import { DataLab } from "./DataLab";
import { AboutSection } from "@/components/sections/AboutSection";
import { Technologies } from "@/components/sections/Technologies";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";

import "./portfolio.css";

export default function HomePage() {
  return (
    <div className="portfolio">
      <Hero />
      <Projects />
      <dl className="wrap impact-dk">
        {[
          ["7.5+", "Years in analytics"],
          ["15", "Markets supported"],
          ["200+", "Manufacturing report users"],
        ].map(([value,label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <DataLab />
      <Technologies />
      <div className="wrap zinc-landscape" aria-hidden="true" />
      <Experience />
      <CertificationsSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
