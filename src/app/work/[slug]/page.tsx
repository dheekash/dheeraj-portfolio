import type { Metadata } from "next";
import Link from "next/link";
import { Layers, Ruler, Target, UserRound } from "lucide-react";
import { Tool } from "@/components/common/Mark";
import { notFound } from "next/navigation";
import { caseStudies, getStudy, metaOf, type CaseStudy } from "@/data/work";
import { ArchitectureDiagram } from "@/components/work/ArchitectureFlow";
import { CaseToc } from "@/components/work/CaseToc";
import { Compare } from "@/components/work/Compare";
import { Ring } from "@/components/common/Ring";
import { compare, percentOf } from "@/lib/results";
import { SITE_URL, pageMeta } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getStudy(slug);
  if (!s) return {};
  return pageMeta({ title: s.title, description: describe(s), path: `/work/${s.slug}` });
}

/* Search and link-preview description: the summary, plus the first result
   sentence when both fit in about 170 characters. */
const describe = (s: CaseStudy) => {
  const first = s.outcome.match(/^[^.]+\./)?.[0];
  const both = first ? `${s.summary} ${first}` : s.summary;
  return first && both.length <= 170 ? both : s.summary;
};

/* The story sections, in reading order, each built from the study's own fields. */
const story = [
  { id: "challenge", title: "The challenge" },
  { id: "architecture", title: "Architecture" },
  { id: "built", title: "What I built" },
  { id: "outcome", title: "Outcome" },
];

function Neighbour({ study, dir }: { study: CaseStudy; dir: "prev" | "next" }) {
  return (
    <Link href={`/work/${study.slug}`} className={`neighbour is-${dir}`}>
      <span className="neighbour-dir">{dir === "prev" ? "Previous project" : "Next project"}</span>
      <span className="neighbour-title">{study.title}</span>
      <span className="neighbour-result">{study.impact[0].label}: {study.impact[0].value}</span>
    </Link>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getStudy(slug);
  if (!s) notFound();

  const i = caseStudies.findIndex((c) => c.slug === s.slug);
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(i + 1) % caseStudies.length];
  const [lead, ...rest] = s.impact;
  const pair = compare(lead);

  /* Search engines: the page as an article by Dheeraj, and its place in the site. */
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: s.title,
      description: s.summary,
      about: s.stack,
      author: { "@type": "Person", name: "Dheeraj Kashyap", url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}/work/${s.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
        { "@type": "ListItem", position: 3, name: s.title, item: `${SITE_URL}/work/${s.slug}` },
      ],
    },
  ];

  return (
    <article className="case">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="wrap case-head">
        <p className="case-crumb">
          <Link className="link back" href="/projects">All projects</Link>
          <span>Project {i + 1} of {caseStudies.length}</span>
        </p>
        <div className="case-intro">
          <div>
            <h1 className="page-title">{s.title}</h1>
            <p className="case-meta">{metaOf(s)}</p>
            <p className="case-lede">{s.summary}</p>
          </div>
          <dl className="ledger" aria-label="Project facts">
            {s.role && <div><dt><UserRound aria-hidden className="inline-icon" />Role</dt><dd>{s.role}</dd></div>}
            <div><dt><Target aria-hidden className="inline-icon" />Focus</dt><dd>{s.contribution.join(", ")}</dd></div>
            <div><dt><Ruler aria-hidden className="inline-icon" />Scope</dt><dd>{s.scope.join(", ")}</dd></div>
            <div><dt><Layers aria-hidden className="inline-icon" />Stack</dt><dd className="tool-list">{s.stack.map((t) => <Tool key={t} name={t} />)}</dd></div>
          </dl>
        </div>

        <section className="case-results" aria-label="Results">
          {pair && <Compare c={pair} large />}
          <dl className="figs">
            {rest.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{percentOf(m.value) === null ? m.value : <Ring percent={percentOf(m.value)!} size={96}><span className="ring-num">{m.value}</span></Ring>}</dd>
              </div>
            ))}
          </dl>
        </section>
      </header>

      <div className="wrap case-body">
        <CaseToc items={story} />

        <div>
          <section id="challenge" className="case-section" aria-labelledby="h-challenge">
            <h2 id="h-challenge">The challenge</h2>
            <p className="case-big">{s.challenge}</p>
          </section>

          <section id="architecture" className="case-section" aria-labelledby="h-architecture">
            <h2 id="h-architecture">Architecture</h2>
            <ArchitectureDiagram study={s} />
          </section>

          <section id="built" className="case-section case-built" aria-labelledby="h-built">
            <h2 id="h-built">What I built</h2>
            <p>{s.built}</p>
            <ul className="bullets">
              {s.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            {s.code && (
              <details className="code">
                <summary>Code sample: {s.code.label}</summary>
                <pre tabIndex={0}><code>{s.code.code}</code></pre>
              </details>
            )}
          </section>

          <section id="outcome" className="case-section" aria-labelledby="h-outcome">
            <h2 id="h-outcome">Outcome</h2>
            <p className="case-outcome">{s.outcome}</p>
          </section>
        </div>
      </div>

      <nav className="wrap neighbours" aria-label="More projects">
        <Neighbour study={prev} dir="prev" />
        <Neighbour study={next} dir="next" />
      </nav>
    </article>
  );
}
