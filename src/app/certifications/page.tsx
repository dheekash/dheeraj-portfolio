import type { Metadata } from "next";
import Link from "next/link";
import { allCredentials, credentialGroups, issuerList } from "@/data/credentials";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Certifications",
  description: `All ${allCredentials.length} certifications held by Dheeraj Kashyap across Microsoft Fabric, Power BI, Azure, Snowflake, Databricks and Apache Airflow.`,
  path: "/certifications",
});

export default function CertificationsPage() {
  return (
    <div className="wrap page">
      <p><Link className="link back" href="/#certifications">Back to home</Link></p>
      <h1 className="page-title">All {allCredentials.length} certifications</h1>
      <p className="page-lede">From {issuerList}, grouped by area, with the month each was earned.</p>

      <table className="table register">
        <caption className="sr-only">Certifications by area</caption>
        <thead>
          <tr>
            <th scope="col">Code</th>
            <th scope="col">Certification</th>
            <th scope="col">Issuer</th>
            <th scope="col">Earned</th>
          </tr>
        </thead>
        {credentialGroups.map((g) => (
          <tbody key={g.category}>
            <tr className="group">
              <th scope="rowgroup" colSpan={4}>{g.category}</th>
            </tr>
            {g.items.map((c) => (
              <tr key={c.code}>
                <td className="num" translate="no">{c.code}</td>
                <th scope="row">
                  {c.url ? (
                    <a className="link" href={c.url} target="_blank" rel="noopener noreferrer">
                      {c.name}<span className="sr-only"> (issuer site, opens in a new tab)</span>
                    </a>
                  ) : c.name}
                </th>
                <td translate="no">{c.issuer}</td>
                <td className="num">{c.earned}</td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
