import { GraduationCap } from "lucide-react";

/* Employer logos beside each role on the home page, on a white tile so they
   read in both themes. Sources are noted in DESIGN.md. A company without a
   file shows its initial; the career break shows a cap in the same place. */
const LOGOS: Record<string, { src: string; width: number; height: number }> = {
  "DataStream IT Solutions Pvt Ltd": { src: "/logos/datastream.png", width: 396, height: 62 },
  "Amplify Analytix": { src: "/logos/amplify-analytix.png", width: 99, height: 88 },
  Amazon: { src: "/logos/amazon.svg", width: 251, height: 260 },
  "Frontizo Business Services (An Amazon JV)": { src: "/logos/frontizo.png", width: 200, height: 81 },
};

export function CompanyLogo({ company, isBreak }: { company: string; isBreak?: boolean }) {
  if (isBreak) {
    return <span className="company-logo is-icon" aria-hidden><GraduationCap /></span>;
  }
  const logo = LOGOS[company];
  return (
    <span className="company-logo" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
      {logo ? <img {...logo} alt="" /> : company.charAt(0)}
    </span>
  );
}
