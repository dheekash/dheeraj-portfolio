import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { resume } from "@/data/resume";
import { allCredentials, flagshipCredentials } from "@/data/credentials";
import { Mark } from "@/components/common/Mark";

/* The product each credential certifies, for its mark. */
const productOf: Record<string, string> = {
  "PL-300": "Power BI",
  "DP-600": "Microsoft Fabric",
  "DP-700": "Microsoft Fabric",
  "AZ-104": "Azure",
  "DE-A": "Databricks",
  SnowPro: "Snowflake",
  "Airflow 3": "Apache Airflow",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "Sep 2021" as a month count, for ordering. */
const monthIndex = (earned: string) => {
  const [m, y] = earned.split(" ");
  return Number(y) * 12 + MONTHS.indexOf(m);
};

/* Six key credentials by relevance to BI and data platforms (the Azure
   administrator certificate stays in the full list), newest first. */
const SHOWN = 6;
const key = [...flagshipCredentials]
  .filter((c) => c.code !== "AZ-104")
  .slice(0, SHOWN)
  .sort((a, b) => monthIndex(b.earned) - monthIndex(a.earned));

/**
 * The key credentials as cards, newest first, then a link to the full list
 * on /certifications. Status is not shown because it has not been
 * re-checked: each card states when it was earned, which is verifiable.
 */
export function CertificationsSection() {
  const issuers = new Set(allCredentials.map((c) => c.issuer)).size;

  return (
    <section id="certifications" className="section sx" aria-labelledby="certs-title">
      <div className="container">
        <header className="sx-head reveal">
          <p className="sx-eyebrow">Credentials</p>
          <h2 id="certs-title" className="sx-title">
            Certifications &amp; Education<span className="sx-dot">.</span>
          </h2>
          <p className="sx-intro">
            {allCredentials.length} certifications from {issuers} vendors. These {key.length} matter most
            for BI and data-platform work.
          </p>
        </header>

        <ul className="cc" aria-label="Key certifications, newest first">
          {key.map((c) => {
            const product = productOf[c.code];
            return (
              <li key={c.code} className="cc-card reveal">
                {product && (
                  <span className="cc-mark" title={product}>
                    <Mark name={product} size={26} />
                  </span>
                )}
                <div className="cc-body">
                  <p className="cc-code" translate="no">{c.code}</p>
                  <h3 className="cc-name">{c.name}</h3>
                  <p className="cc-meta"><span translate="no">{c.issuer}</span> · {c.earned}</p>
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="cc-link">
                      Exam details <ArrowUpRight size={14} aria-hidden />
                      <span className="sr-only">for {c.code} {c.name} (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="after-grid cc-all reveal">
          <Link href="/certifications" className="btn btn-secondary">
            View all {allCredentials.length} certifications
          </Link>
        </div>

        <div className="edu reveal">
          <h3 className="edu-title">Education</h3>
          <ul className="edu-list">
            {resume.education.map((e) => (
              <li key={e.degree} className="edu-card">
                <span className="edu-icon" aria-hidden><GraduationCap size={20} strokeWidth={1.8} /></span>
                <span className="edu-body">
                  <span className="edu-degree">{e.degree}</span>
                  <span className="edu-school">{e.school} · {e.years}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
