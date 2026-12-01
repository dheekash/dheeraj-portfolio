import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { DownloadButton } from "@/components/common/DownloadButton";
import { RotatingWords } from "@/components/common/RotatingWords";
import { Mark } from "@/components/common/Mark";
import { LinkedinIcon } from "@/components/common/SocialIcons";
import { profile } from "@/data/profile";
import { allCredentials } from "@/data/credentials";
import { caseStudies } from "@/data/work";

const stats = [
  { value: "7+", label: "Years experience" },
  { value: String(caseStudies.length), label: "Projects" },
  { value: String(allCredentials.length), label: "Certifications" },
  { value: "15", label: "Country markets" },
];

/**
 * A portfolio opening: who I am and how to reach me, with my portrait
 * beside it and four facts along the bottom.
 */
export function Hero() {
  return (
    <section id="top" className="ph" aria-labelledby="hero-title">
      <div className="container">
        <div className="ph-grid">
          <div className="ph-copy">
            <p className="ph-status">
              <span className="fx-status-dot" aria-hidden />
              Open to opportunities<span className="ph-status-loc"> · Bengaluru · Remote</span>
            </p>
            <p className="ph-hello">Hi, I&rsquo;m</p>
            <h1 id="hero-title" className="ph-name">Dheeraj Kashyap</h1>
            <p className="ph-role">BI &amp; Analytics Engineer</p>
            <p className="ph-lede">
              I build reporting that cuts hours to minutes, with{" "}
              <RotatingWords words={["Power BI", "Microsoft Fabric", "Snowflake", "Databricks"]} suffix="." className="hl" />
            </p>
            <div className="ph-actions">
              <a href="#contact" className="btn btn-primary">
                Contact me <ArrowRight size={16} aria-hidden />
              </a>
              <DownloadButton />
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="sx-icon-btn" aria-label="LinkedIn profile (opens in a new tab)" title="LinkedIn">
                <LinkedinIcon size={20} />
                <span className="hx-icon-label">LinkedIn</span>
              </a>
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="sx-icon-btn" aria-label="GitHub profile (opens in a new tab)" title="GitHub">
                <Mark name="GitHub" size={20} />
                <span className="hx-icon-label">GitHub</span>
              </a>
            </div>
          </div>

          <div className="ph-photo">
            <Image
              src="/images/portrait.webp"
              alt="Dheeraj Kashyap"
              width={1000}
              height={1340}
              priority
              sizes="(min-width: 1024px) 400px, 80vw"
            />
          </div>
        </div>

        <dl className="ph-stats">
          {stats.map((s) => (
            <div key={s.label} className="ph-stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
