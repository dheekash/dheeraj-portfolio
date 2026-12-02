import { ImageResponse } from "next/og";
import { caseStudies, getStudy, metaOf } from "@/data/work";
import { compare } from "@/lib/results";
import { OG, OG_SIZE, OgCompare, OgFrame, OgTopBar } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Case study by Dheeraj Kashyap";

export function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }));
}

/** Link preview for one case study: its title and headline result. */
export default async function CaseStudyImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getStudy(slug) ?? caseStudies[0];
  const pair = compare(s.impact[0]);
  return new ImageResponse(
    (
      <OgFrame>
        <OgTopBar label="Case study by Dheeraj Kashyap" />
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", fontSize: s.title.length > 40 ? "58px" : "68px", fontWeight: 700, letterSpacing: "-1.5px", lineHeight: 1.08, maxWidth: "1040px" }}>{s.title}</div>
          <div style={{ display: "flex", fontSize: "26px", color: OG.ink3 }}>{metaOf(s)}</div>
        </div>
        {pair ? <OgCompare c={pair} /> : <div style={{ display: "flex", fontSize: "34px" }}>{s.impact[0].label}: {s.impact[0].value}</div>}
      </OgFrame>
    ),
    size,
  );
}
