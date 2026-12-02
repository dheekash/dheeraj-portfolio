import fs from "node:fs";
import path from "node:path";
import {
  siApacheairflow, siApachekafka, siApachespark, siDatabricks, siGit, siMlflow, siPython,
  siScikitlearn, siSnowflake, type SimpleIcon,
} from "simple-icons";
import {
  ChartColumn, Cloud, Database, FolderOpen, Funnel, HardDrive, Layers, Lock, Network, Radio,
  Sheet, Sigma, Workflow, Zap, type LucideIcon,
} from "lucide-react";

/**
 * Logos and icons that identify a tool, always shown beside or standing in
 * for its name. Microsoft's official icon files (public/logos) are used
 * unaltered, as its terms require; other vendors' marks come from
 * simple-icons in their own colours. Server-only: reads the filesystem at
 * build time.
 */
const brand: Record<string, SimpleIcon> = {
  snowflake: siSnowflake,
  databricks: siDatabricks,
  "apache-airflow": siApacheairflow,
  "apache-kafka": siApachekafka,
  pyspark: siApachespark,
  python: siPython,
  mlflow: siMlflow,
  "scikit-learn": siScikitlearn,
  git: siGit,
};

/* Near-black marks take the text colour, so they also show on dark paper. */
const inked = new Set(["apache-kafka"]);

/* Tools and techniques without a logo here get a plain line icon for what
   they do, in grey so it never passes for a brand. */
const concept: Record<string, LucideIcon> = {
  "dataflows-gen2": Workflow,
  onelake: HardDrive,
  "delta-lake": Layers,
  "delta-live-tables": Layers,
  "azure-synapse": Database,
  aws: Cloud,
  "adls-gen2": HardDrive,
  "azure-event-hubs": Radio,
  sql: Database,
  dbt: Workflow,
  sqlmesh: Network,
  dax: Sigma,
  "star-schema": Network,
  "direct-lake": Zap,
  "row-and-object-level-security": Lock,
  "power-query": Funnel,
  ibcs: ChartColumn,
  excel: Sheet,
  sharepoint: FolderOpen,
};

const slugOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const hasFile = (slug: string) => fs.existsSync(path.join(process.cwd(), "public", "logos", `${slug}.svg`));

/** True when the tool has its vendor's own logo. */
export const hasLogo = (name: string) => hasFile(slugOf(name)) || slugOf(name) in brand;

export function Mark({ name, size = 20 }: { name: string; size?: number }) {
  const slug = slugOf(name);
  if (hasFile(slug)) {
    // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG
    return <img src={`/logos/${slug}.svg`} alt="" aria-hidden width={size} height={size} className="mark" />;
  }
  const icon = brand[slug];
  if (icon) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} className="mark" fill={inked.has(slug) ? "currentColor" : `#${icon.hex}`}>
        <path d={icon.path} />
      </svg>
    );
  }
  const Concept = concept[slug];
  return Concept ? <Concept aria-hidden size={size} className="mark mark-concept" /> : null;
}

/** A tool's mark and name, kept on one line. */
export function Tool({ name }: { name: string }) {
  return (
    <span className="tool-inline">
      <Mark name={name} />
      <span translate="no">{name}</span>
    </span>
  );
}
