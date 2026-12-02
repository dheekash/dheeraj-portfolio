import type { Metadata } from "next";
import Link from "next/link";
import { roles, since } from "@/data/roles";
import { JobList } from "@/components/work/JobList";
import { CV_PDF, CV_PDF_NAME, pageMeta } from "@/lib/site";

const companies = roles.filter((r) => !r.isBreak).map((r) => r.company);

export const metadata: Metadata = pageMeta({
  title: "Experience",
  description: `Dheeraj Kashyap's work history since ${since}, with the results in each role: ${companies.join(", ")}.`,
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="wrap page">
      <p><Link className="link back" href="/#experience">Back to home</Link></p>
      <h1 className="page-title">Where I&rsquo;ve worked since {since}</h1>

      <JobList />

      <div className="actions">
        <a href={CV_PDF} download={CV_PDF_NAME} className="btn btn-primary">Download CV (PDF)</a>
        <Link href="/#contact" className="btn btn-line">Contact me</Link>
      </div>
    </div>
  );
}
