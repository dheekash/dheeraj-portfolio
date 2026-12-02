import { profile } from "@/data/profile";
import { CV_PDF, CV_PDF_NAME } from "@/lib/site";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyEmail } from "@/components/layout/CopyEmail";

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}`;

/**
 * The one full contact block on the site, at the end of the home page.
 * Other pages link here from the navigation and footer.
 */
export function ContactSection() {
  return (
    <section id="contact" className="sec screen contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <h2 id="contact-title" className="head">I&rsquo;m open to full-time BI roles and consulting</h2>
          <dl className="ledger">
            <div><dt>Based in</dt><dd>Bengaluru, India (IST, UTC+5:30)</dd></div>
            <div><dt>Works</dt><dd>Remote</dd></div>
            <div><dt>Replies</dt><dd>Usually within 24 hours</dd></div>
          </dl>
          <p className="contact-email">
            <a className="link" href={mailto}>{profile.email}</a>
            <CopyEmail email={profile.email} />
          </p>
          <p className="contact-links">
            <a className="link" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="link" href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="link" href={CV_PDF} download={CV_PDF_NAME}>Download CV (PDF)</a>
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
