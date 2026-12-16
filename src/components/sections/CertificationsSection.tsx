import Link from "next/link";
import { SchoolLogo } from "@/components/common/SchoolLogo";
import { resume } from "@/data/resume";
import { allCredentials, flagshipCredentials } from "@/data/credentials";
import { Mark } from "@/components/common/Mark";

/* The product each credential certifies, for its logo. */
const productOf: Record<string, string> = {
  "PL-300": "Power BI",
  "DP-600": "Microsoft Fabric",
  "DP-700": "Microsoft Fabric",
  "DE-A": "Databricks",
  SnowPro: "Snowflake",
  "Airflow 3": "Apache Airflow",
};

/* The key credentials for BI and data platforms, the closest to the headline
   role first. The full list, the Azure administrator certificate included,
   is on /certifications. */
const ORDER = ["DP-700", "DP-600", "PL-300", "DE-A", "SnowPro", "Airflow 3"];
const key = ORDER.flatMap((code) => flagshipCredentials.filter((c) => c.code === code));

/**
 * Certifications as a table with education beside it. Status is not shown
 * because it has not been re-checked: each row states when it was earned.
 */
export function CertificationsSection() {
  return (
    <section id="certifications" className="sec screen" aria-labelledby="certs-title">
      <div className="wrap">
        <h2 id="certs-title" className="head">
          {allCredentials.length} certifications and {resume.education.length} degrees
        </h2>

        <p className="issuer-note">Credential links open the issuer’s site in a new tab.</p>
        <div className="certs-grid">
          <div>
            <table className="table certs-table">
              <caption className="sr-only">Key certifications</caption>
              <thead>
                <tr>
                  <th scope="col">Certification</th>
                  <th scope="col">Issuer</th>
                  <th scope="col">Earned</th>
                </tr>
              </thead>
              <tbody>
                {key.map((c) => (
                  <tr key={c.code}>
                    <th scope="row">
                      <span className="cert">
                        <Mark name={productOf[c.code]} size={20} />
                        {c.url ? (
                          <a className="link" href={c.url} target="_blank" rel="noopener noreferrer">
                            {c.name}<span className="sr-only"> ({c.code}, issuer site, opens in a new tab)</span>
                          </a>
                        ) : c.name}
                        {/^[A-Z]{2}-\d{3}$/.test(c.code) && <span className="cert-code" aria-hidden>{c.code}</span>}
                      </span>
                    </th>
                    <td translate="no">{c.issuer}</td>
                    <td className="num">{c.earned}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="after">
              <Link className="link" href="/certifications">All {allCredentials.length} certifications</Link>
            </p>
          </div>

          <div className="edu">
            <h3>Education</h3>
            <ul>
              {resume.education.map((e) => (
                <li key={e.degree}>
                  <SchoolLogo school={e.school} />
                  <strong>{e.degree}</strong>
                  <span>{e.school}, {e.years}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
