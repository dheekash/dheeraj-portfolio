import Image from "next/image";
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
            I build reporting that cuts hours to minutes, with Power BI, Microsoft Fabric, Snowflake
            and Databricks.
          </p>
          <p className="hero-facts">
            7+ years delivering enterprise analytics, {allCredentials.length} certifications, and
            work across 15 country markets. Open to full-time BI roles and consulting, from Bengaluru or
            remote.
          </p>
          <div className="actions">
            <a href="#contact" className="btn btn-primary">Contact me</a>
            <a href={CV_PDF} download={CV_PDF_NAME} className="btn btn-line">Download CV (PDF)</a>
          </div>
          <p className="hero-links">
            <a className="link" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="link" href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
