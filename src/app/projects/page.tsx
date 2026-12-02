import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies, tracks } from "@/data/work";
import { Legend, ProjectRow } from "@/components/work/ProjectRow";
import { ProjectFilter } from "@/components/sections/ProjectFilter";
import { CV_PDF, CV_PDF_NAME, pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Projects",
  description: `${caseStudies.length} data projects by Dheeraj Kashyap, each with its results before and after: Fabric lakehouse migration, Power BI reporting, streaming and machine learning.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="wrap page">
      <p><Link className="link back" href="/#work">Back to home</Link></p>
      <h1 className="page-title">All {caseStudies.length} projects, measured before and after</h1>
      <Legend />

      <ProjectFilter
        total={caseStudies.length}
        options={tracks.map((t) => ({ name: t, count: caseStudies.filter((s) => s.track === t).length }))}
      />

      <ol className="projects">
        {caseStudies.map((s) => (
          <ProjectRow key={s.slug} study={s} level={2} />
        ))}
      </ol>

      <div className="actions">
        <Link href="/#contact" className="btn btn-primary">Contact me</Link>
        <a href={CV_PDF} download={CV_PDF_NAME} className="btn btn-line">Download CV (PDF)</a>
      </div>
    </div>
  );
}
