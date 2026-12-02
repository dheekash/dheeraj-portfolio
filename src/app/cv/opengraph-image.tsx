import { ImageResponse } from "next/og";
import { resume } from "@/data/resume";
import { OG, OG_SIZE, OgFrame, OgTopBar } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Dheeraj Kashyap, CV";

/** Link preview for the CV: name, headline, tools and the record in brief. */
export default function CvImage() {
  const roles = resume.experience.filter((r) => !/^career break/i.test(r.title)).length;
  const facts = `7+ years, ${roles} roles, ${resume.education.length} degrees`;
  return new ImageResponse(
    (
      <OgFrame>
        <OgTopBar label="CV" />
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", fontSize: "82px", fontWeight: 700, letterSpacing: "-2px", lineHeight: 1 }}>Dheeraj Kashyap</div>
          <div style={{ display: "flex", fontSize: "36px", color: OG.ink2 }}>{resume.headline}</div>
          <div style={{ display: "flex", fontSize: "28px", color: OG.ink3 }}>{resume.tools.join(", ")}</div>
        </div>
        <div style={{ display: "flex", fontSize: "34px", fontWeight: 700 }}>{facts}</div>
      </OgFrame>
    ),
    size,
  );
}
