import Link from "next/link";
import { profile } from "@/data/profile";

/** One quiet line at the end of every page: the routes out, and when the
    site was last published (it is static, so that is the build date). */
export function Footer() {
  const updated = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <p>Dheeraj Kashyap, Bengaluru. Updated {updated}.</p>
        <nav aria-label="Footer">
          <ul>
            <li><Link href="/#contact">Contact</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/experience">Experience</Link></li>
            <li><Link href="/cv">CV</Link></li>
            <li><Link href="/certifications">Certifications</Link></li>
            <li><a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a href="#main-content">Back to top</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
