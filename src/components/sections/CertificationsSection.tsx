import Link from "next/link";
import { GraduationCap } from "lucide-react";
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

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "Sep 2021" as a month count, for ordering. */
const monthIndex = (earned: string) => {
  const [m, y] = earned.split(" ");
  return Number(y) * 12 + MONTHS.indexOf(m);
};

/* The key credentials for BI and data platforms (those with a product logo
   above; the Azure administrator certificate stays in the full list),
   newest first. */
const key = flagshipCredentials
  .filter((c) => c.code in productOf)
  .sort((a, b) => monthIndex(b.earned) - monthIndex(a.earned));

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
              <caption className="sr-only">Key certifications, newest first</caption>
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
                  <GraduationCap aria-hidden />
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
