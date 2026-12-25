import type { Metadata } from "next";
import Link from "next/link";
import { DataLab } from "../DataLab";
import { pageMeta } from "@/lib/site";
import "../portfolio.css";

/* The site template adds " | Dheeraj Kashyap". Own canonical and description, so the
   demo is not read as a copy of the home page. */
export const metadata: Metadata = pageMeta({
  title: "Manufacturing Data Lab",
  description: "An interactive demo with sample manufacturing data: daily output by production line, and the reporting pipeline behind the Global Manufacturing Analytics Suite.",
  path: "/lab",
});

export default function LabPage() {
  return (
    <div className="portfolio">
      <div className="wrap lab-back"><Link className="link" href="/#work">← Back to selected projects</Link></div>
      <DataLab />
    </div>
  );
}
