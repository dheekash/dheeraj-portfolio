import Link from "next/link";
import { DataLab } from "../DataLab";
import "../portfolio.css";

export const metadata = { title: "Manufacturing Data Lab | Dheeraj Kashyap" };

export default function LabPage() {
  return (
    <div className="portfolio">
      <div className="wrap lab-back"><Link className="link" href="/#work">← Back to selected projects</Link></div>
      <DataLab />
    </div>
  );
}
