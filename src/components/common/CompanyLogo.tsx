import { GraduationCap } from "lucide-react";
import { COMPANY_MARKS } from "./companyMarks";

/* Employer logos beside each role on the home page, drawn straight on the card.
   A company without a mark shows its initial; the career break shows a cap. */
export function CompanyLogo({ company, isBreak }: { company: string; isBreak?: boolean }) {
  return (
    <span className={isBreak ? "company-logo is-icon" : "company-logo"} aria-hidden>
      {isBreak ? <GraduationCap /> : COMPANY_MARKS[company] ?? company.charAt(0)}
    </span>
  );
}
