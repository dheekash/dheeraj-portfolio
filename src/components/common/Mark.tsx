import fs from "node:fs";
import path from "node:path";
import { siApacheairflow, siDatabricks, siSnowflake, type SimpleIcon } from "simple-icons";

/**
 * Vendor logos for the certifications table, always shown beside the
 * certificate's name. Microsoft's official icon files (public/logos) are
 * used unaltered, as its terms require; the others are brand marks from
 * simple-icons in their own colours. Server-only: reads the filesystem at
 * build time.
 */
const brand: Record<string, SimpleIcon> = {
  snowflake: siSnowflake,
  databricks: siDatabricks,
  "apache-airflow": siApacheairflow,
};

const slugOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function Mark({ name, size = 20 }: { name: string; size?: number }) {
  const slug = slugOf(name);
  if (fs.existsSync(path.join(process.cwd(), "public", "logos", `${slug}.svg`))) {
    // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG
    return <img src={`/logos/${slug}.svg`} alt="" aria-hidden width={size} height={size} className="mark" />;
  }
  const icon = brand[slug];
  if (!icon) return null;
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} className="mark" fill={`#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  );
}
