import { ArrowRight } from "lucide-react";
import { DownloadButton } from "@/components/common/DownloadButton";
import { RotatingWords } from "@/components/common/RotatingWords";
import { Mark } from "@/components/common/Mark";
import { LinkedinIcon } from "@/components/common/SocialIcons";
import { profile } from "@/data/profile";
import { allCredentials, flagshipCredentials } from "@/data/credentials";
import { Medal } from "@/components/common/Medal";
import { Figure } from "@/components/common/Figure";
import { MintCase } from "@/components/common/MintCase";

/* Three headline results struck as the tiers of a medallion pipeline:
   reliable ingestion (bronze), fast models (silver), business outcome (gold).
   Figures come from the case studies in src/data/work.ts. */
const tiers = [
  { metal: "bronze" as const, top: "BRONZE", bottom: "INGEST · FABRIC", figure: "<1%", caption: "failures, from 12%" },
  { metal: "silver" as const, top: "SILVER", bottom: "MODEL · ROCKWOOL", figure: "15 min", caption: "refresh, from 4 h" },
  { metal: "gold" as const, top: "GOLD", bottom: "DECIDE · AMAZON", figure: "−70%", caption: "manual reporting" },
];

/**
 * First impression, struck like a presentation case: who and what on the
 * left; on the right a large gold medal for the career and three tier medals
 * for its headline results. A ruled status band closes the screen.
 */
export function Hero() {
  const keyCerts = flagshipCredentials.slice(0, 5);
  return (
    <section id="top" className="rh" aria-labelledby="hero-title">
      <div className="container rh-grid">
        <div className="rh-copy">
          <h1 id="hero-title" className="rh-name">
            Dheeraj Kashyap
          </h1>
          <p className="rh-role">
            BI &amp; Analytics Engineer <span className="rh-sep" aria-hidden>·</span> 7+ years
          </p>
          <p className="rh-lede">
            I build reporting that cuts hours to minutes,{" "}
            <br />
            with{" "}
            <RotatingWords words={["Power BI", "Microsoft Fabric", "Snowflake", "Databricks"]} suffix="." className="hl" />
          </p>
          <div className="rh-certs">
            <p className="rh-certs-label">{allCredentials.length} certifications, including</p>
            <ul className="rh-cert-list" aria-label="Key certifications">
              {keyCerts.map((c) => (
                <li key={c.code} className="rh-cert" title={c.name}>
                  <span translate="no">{c.code}</span>
                  <span className="sr-only"> {c.name}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rh-actions">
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

        <MintCase label="Career and headline results">
          <Medal
            metal="gold"
            size="lg"
            className="mint-main"
            top="DHEERAJ KASHYAP"
            bottom={`${allCredentials.length} CERTIFICATIONS`}
            figure="7+"
            caption="years in data"
          />
          <ul className="mint-tiers">
            {tiers.map((t, i) => (
              <li key={t.metal} style={{ "--i": i } as React.CSSProperties}>
                <Medal metal={t.metal} top={t.top} bottom={t.bottom} figure={<Figure value={t.figure} />} caption={t.caption} />
                <span className="sr-only">{t.metal}: {t.figure} {t.caption}</span>
              </li>
            ))}
          </ul>
        </MintCase>
      </div>

      <div className="container mint-band">
        <span><span className="fx-status-dot" aria-hidden /> Open to opportunities</span>
        <span>Bengaluru · Remote</span>
        <span>Replies within 24 hours</span>
      </div>
    </section>
  );
}
