import { ImageResponse } from "next/og";
import { roles, since } from "@/data/roles";
import { OG, OG_SIZE, OgFrame, OgTopBar } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Dheeraj Kashyap's work experience";

/** Link preview for the experience page: the current role and the earlier employers. */
export default function ExperienceImage() {
  const [current, ...earlier] = roles.filter((r) => !r.isBreak);
  return new ImageResponse(
    (
      <OgFrame>
        <OgTopBar label="Dheeraj Kashyap" />
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", fontSize: "72px", fontWeight: 700, lineHeight: 1.1, marginBottom: "8px" }}>{`Experience since ${since}`}</div>
          <div style={{ display: "flex", fontSize: "32px" }}>{current.title}</div>
          <div style={{ display: "flex", fontSize: "28px", color: OG.ink2 }}>{current.company}</div>
        </div>
        <div style={{ display: "flex", fontSize: "26px", color: OG.ink3 }}>{`Earlier: ${earlier.map((r) => r.company).join(", ")}`}</div>
      </OgFrame>
    ),
    size,
  );
}
