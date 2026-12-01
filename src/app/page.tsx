import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { Technologies } from "@/components/sections/Technologies";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { CertificationsSection } from "@/components/sections/CertificationsSection";

/**
 * The classic portfolio order:
 *   Hero → About → Skills → Projects → Experience →
 *   Certifications & education → Contact (footer band).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <Technologies />
      <Projects />
      <Experience />
      <CertificationsSection />
    </>
  );
}
