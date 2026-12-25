import Link from "next/link";
import { profile } from "@/data/profile";

const onSite = [
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#work" },
  { name: "Experience", href: "/#experience" },
  { name: "Certifications", href: "/#certifications" },
  { name: "Data Lab", href: "/lab" },
];

/** The end of every page: who this is, then the routes out in two groups
    (Chunking: eleven loose links become two sets of six and four), and when
    the site was last published (it is static, so that is the build date). */
export function Footer() {
  const updated = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-id">
          <p>Dheeraj Kashyap, Senior BI &amp; Analytics Engineer, Bengaluru. Updated {updated}.</p>
          <a href="#main-content">Back to top</a>
        </div>
        <nav aria-label="Footer" className="foot-groups">
          <div>
            <p className="foot-h" id="foot-site">On this site</p>
            <ul aria-labelledby="foot-site">
              {onSite.map(({ name, href }) => (
                <li key={name}><Link href={href}>{name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="foot-h" id="foot-touch">Get in touch</p>
            <ul aria-labelledby="foot-touch">
              <li><Link href="/#contact">Contact</Link></li>
              <li><a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
              <li><a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
              <li><Link href="/cv">CV online</Link></li>
            </ul>
          </div>
        </nav>
      </div>
    </footer>
  );
}
