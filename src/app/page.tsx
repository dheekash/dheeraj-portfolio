import { Hero } from "@/components/sections/Hero";
import { Forest } from "@/components/sections/Forest";
import { AboutSection } from "@/components/sections/AboutSection";
import { Technologies } from "@/components/sections/Technologies";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";

/**
 * The classic portfolio order:
 *   Hero → About → Skills → Projects → Experience →
 *   Certifications & education → Contact.
 * The forest band below the hero is scenery, not a section.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Forest />
      <AboutSection />
      <Technologies />
      <Projects />
      <Experience />
      <CertificationsSection />
      <ContactSection />
    </>
  );
}
