import Image from "next/image";
import { Award, Briefcase, Download, Globe, Mail, MapPin } from "lucide-react";
import { Tool } from "@/components/common/Mark";
import { GithubIcon, LinkedinIcon } from "@/components/common/BrandIcons";
import { profile } from "@/data/profile";
import { resume } from "@/data/resume";
import { allCredentials } from "@/data/credentials";
import { CV_PDF, CV_PDF_NAME } from "@/lib/site";

/**
 * Who this is and how to reach him: name and résumé headline, what he
 * builds, the record in one sentence, and the portrait. On phones the
 * portrait shrinks to sit beside the name, so the first screen still shows
 * face, role and both actions.
 */
export function Hero() {
  return (
    <section id="top" className="hero screen" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-id">
          <h1 id="hero-title" className="hero-name">Dheeraj Kashyap</h1>
          <p className="hero-role">{resume.headline}</p>
        </div>

        <div className="hero-photo">
          <Image
            src="/images/portrait.webp"
            alt="Portrait of Dheeraj Kashyap"
            width={1000}
            height={1340}
            priority
            sizes="(min-width: 900px) 40vw, 104px"
          />
        </div>

        <div className="hero-copy">
          <p className="hero-lede">
            I build reporting that cuts hours to minutes, with <Tool name="Power BI" />,{" "}
            <Tool name="Microsoft Fabric" />, <Tool name="Snowflake" /> and <Tool name="Databricks" />.
          </p>
          <ul className="hero-points">
            <li><Briefcase aria-hidden />7+ years in enterprise analytics</li>
            <li><Award aria-hidden />{allCredentials.length} certifications</li>
            <li><Globe aria-hidden />Work across 15 country markets</li>
            <li><MapPin aria-hidden />Open to full-time BI roles and consulting, Bengaluru or remote</li>
          </ul>
          <div className="actions">
            <a href="#contact" className="btn btn-primary"><Mail size={18} aria-hidden />Contact me</a>
            <a href={CV_PDF} download={CV_PDF_NAME} className="btn btn-line"><Download size={18} aria-hidden />Download CV (PDF)</a>
          </div>
          <p className="hero-links">
            <a className="link" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon />LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="link" href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
              <GithubIcon />GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
