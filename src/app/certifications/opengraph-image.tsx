import { ImageResponse } from "next/og";
import { allCredentials, flagshipCredentials, issuerList } from "@/data/credentials";
import { OG, OG_SIZE, OgFrame, OgTopBar } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Dheeraj Kashyap's certifications";

/** Link preview for the certifications page: the count, issuers and key codes. */
export default function CertificationsImage() {
  return new ImageResponse(
    (
      <OgFrame>
        <OgTopBar label="Dheeraj Kashyap" />
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", fontSize: "88px", fontWeight: 700, letterSpacing: "-2px", lineHeight: 1 }}>{allCredentials.length} certifications</div>
          <div style={{ display: "flex", fontSize: "32px", color: OG.ink2 }}>From {issuerList}.</div>
        </div>
        <div style={{ display: "flex", fontSize: "30px", color: OG.ink3 }}>{flagshipCredentials.map((c) => c.code).join(", ")}</div>
      </OgFrame>
    ),
    size,
  );
}
