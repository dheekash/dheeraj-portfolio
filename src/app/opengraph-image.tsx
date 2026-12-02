import { ImageResponse } from "next/og";
import { resume } from "@/data/resume";
import { getStudy } from "@/data/work";
import { compare } from "@/lib/results";
import { OG, OG_HOST, OG_SIZE, OgCompare, OgFrame, OgTopBar } from "@/lib/og";

export const alt = "Dheeraj Kashyap, Senior BI & Analytics Engineer: Power BI and Microsoft Fabric";
export const size = OG_SIZE;
export const contentType = "image/png";

/* Link-preview card: who, what, and one real result drawn before and
   after (from the manufacturing case study). */
export default function OpengraphImage() {
  const pair = compare(getStudy("manufacturing-analytics-suite")!.impact[0])!;
  return new ImageResponse(
    (
      <OgFrame>
        <OgTopBar label={OG_HOST} />
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ display: "flex", fontSize: "82px", fontWeight: 700, letterSpacing: "-2px", lineHeight: 1 }}>Dheeraj Kashyap</div>
          <div style={{ display: "flex", fontSize: "34px", color: OG.ink2 }}>{resume.headline}</div>
        </div>
        <OgCompare c={pair} />
      </OgFrame>
    ),
    size,
  );
}
