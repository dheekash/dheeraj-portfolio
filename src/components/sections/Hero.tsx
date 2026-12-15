import { ArrowDownRight, Download } from "lucide-react";
import { CV_PDF, CV_PDF_NAME } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="intro-dk" aria-labelledby="hero-title">
      <div className="alpine">
        <div className="wrap">
          <p className="eyeline">Dheeraj Kashyap · Bengaluru, India</p>
          <h1 id="hero-title">Senior BI &amp;<br/> Analytics Engineer</h1>
          <p className="lead-dk">I build data platforms and dashboards that turn hours of reporting into minutes.</p>
          <div className="actions">
            <a className="btn" href="#work">Explore projects <ArrowDownRight size={18} aria-hidden /></a>
            <a className="btn" href={CV_PDF} download={CV_PDF_NAME}><Download size={17} aria-hidden />Download CV</a>
          </div>
        </div>
      </div>
      <div className="wrap">
        <dl className="impact-dk">
          {[
            ["7.5+", "Years in analytics"],
            ["15", "Markets supported"],
            ["200+", "Manufacturing report users"],
            ["94%", "Less time per report refresh"],
          ].map(([value,label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
