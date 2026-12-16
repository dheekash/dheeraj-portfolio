import { GraduationCap } from "lucide-react";

/* University logos beside each degree, in their own colours on a white chip.
   Sources are noted in DESIGN.md. A school without a file gets the cap icon. */
const LOGOS: Record<string, { src: string; width: number; height: number }> = {
  "Deakin University": { src: "/logos/deakin-university.svg", width: 1035, height: 1034 },
  "REVA University": { src: "/logos/reva-university.png", width: 542, height: 237 },
};

export function SchoolLogo({ school }: { school: string }) {
  const logo = LOGOS[school];
  if (!logo) return <GraduationCap aria-hidden />;
  return (
    <div className="school-logo">
      {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
      <img {...logo} alt="" />
    </div>
  );
}
