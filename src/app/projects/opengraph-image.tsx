import { ImageResponse } from "next/og";
import { caseStudies } from "@/data/work";
import { compare } from "@/lib/results";
import { OG_SIZE, OgCompare, OgFrame, OgTopBar } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Dheeraj Kashyap's projects";

/** Link preview for the projects page: the count and the first project's result. */
export default function ProjectsImage() {
  const lead = caseStudies[0];
  const pair = compare(lead.impact[0]);
  return new ImageResponse(
    (
      <OgFrame>
        <OgTopBar label="Dheeraj Kashyap" />
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "flex", fontSize: "56px", fontWeight: 700, letterSpacing: "-1px", lineHeight: 1.1 }}>{`All ${caseStudies.length} projects`}</div>
          <div style={{ display: "flex", fontSize: "28px" }}>{lead.title}</div>
        </div>
        {pair ? <OgCompare c={pair} /> : <div style={{ display: "flex" }} />}
      </OgFrame>
    ),
    size,
  );
}
