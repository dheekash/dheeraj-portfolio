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
      <DataLab />
      <Technologies />
      <Experience />
      <CertificationsSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
