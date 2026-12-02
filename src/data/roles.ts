import { resume } from "./resume";

/* Work history for the home page, read straight from the résumé
   (src/data/resume.ts) so the page and the downloadable PDF cannot drift
   apart. Only the three headline figures and the case-study links are added
   here, and every figure is one of the role's own résumé results. */

export type Role = {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  current: boolean;
  isBreak: boolean;
  figures: { value: string; label: string }[];
  caseStudy?: { href: string; label: string };
};

type Extra = { figures?: Role["figures"]; caseStudy?: Role["caseStudy"] };

const extra: Record<string, Extra> = {
  "DataStream IT Solutions Pvt Ltd": {
    figures: [
      { value: "12", label: "Fabric semantic models" },
      { value: "8", label: "medallion lakehouse pipelines" },
      { value: "7", label: "production dashboards" },
    ],
  },
  "Amplify Analytix": {
    figures: [
      { value: "15+ hrs", label: "weekly reporting saved" },
      { value: "−40%", label: "dashboard build time" },
      { value: "+25%", label: "pipeline throughput" },
    ],
    caseStudy: { href: "/work/fabric-lakehouse-migration", label: "Fabric lakehouse migration" },
  },
  Amazon: {
    figures: [
      { value: "35 min", label: "faster case resolution per analyst" },
      { value: "6 hrs", label: "weekly reporting reclaimed" },
      { value: "10", label: "marketplaces scored in batch" },
    ],
    caseStudy: { href: "/work/seller-analytics-platform", label: "Seller analytics platform" },
  },
  "Frontizo Business Services (An Amazon JV)": {
    figures: [{ value: "−31%", label: "average handling time" }],
  },
};

/** Newest first, as on the résumé. */
export const roles: Role[] = resume.experience.map((r) => ({
  title: r.title,
  company: r.company,
  location: r.where,
  start: r.start,
  end: r.end,
  bullets: r.bullets,
  current: r.end === "Present",
  isBreak: /^career break/i.test(r.title),
  figures: extra[r.company]?.figures ?? [],
  caseStudy: extra[r.company]?.caseStudy,
}));

/** The year the history starts: roles are newest first, so it is on the last. */
export const since = roles[roles.length - 1].start.slice(-4);
