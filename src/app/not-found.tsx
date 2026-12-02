import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/data/work";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="wrap page">
      <h1 className="page-title">This page doesn&rsquo;t exist</h1>
      <p className="page-lede">The link may be old or mistyped. Go to the home page, or open a case study.</p>
      <p className="actions">
        <Link href="/" className="btn btn-primary">Back to home</Link>
        <Link href="/#contact" className="btn btn-line">Contact me</Link>
      </p>
      <ul className="plain-list">
        {caseStudies.map((s) => (
          <li key={s.slug}><Link className="link" href={`/work/${s.slug}`}>{s.title}</Link></li>
        ))}
      </ul>
    </div>
  );
}
