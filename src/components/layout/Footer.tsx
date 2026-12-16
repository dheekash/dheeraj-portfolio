import Link from "next/link";
import { profile } from "@/data/profile";

/** One quiet line at the end of every page: the routes out, and when the
    site was last published (it is static, so that is the build date). */
export function Footer() {
  const updated = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <p>Dheeraj Kashyap, Senior BI &amp; Analytics Engineer, Bengaluru. Updated {updated}.</p>
        <nav aria-label="Footer">
          <ul>
            {["About", "Skills", "Projects", "Experience", "Certifications", "Data Lab", "Contact", "CV"].map((name,i) => (
              <li key={name}><Link href={["/#about","/#skills","/#work","/#experience","/#certifications","/lab","/#contact","/cv"][i]}>{name}</Link></li>
            ))}
            <li><a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a href="#main-content">Back to top</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
