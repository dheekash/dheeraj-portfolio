import Link from "next/link";
import { caseStudies } from "@/data/work";
import { alongside, layers } from "@/data/skills";

/* Each stage points to a case study that used its tools: the one sharing
   the most of them, preferring featured studies and ones no earlier stage
   took. */
const ordered = [...caseStudies.filter((s) => s.featured), ...caseStudies.filter((s) => !s.featured)];
const used = new Set<string>();
const studyFor = (items: string[]) => {
  const want = new Set(items.map((t) => t.toLowerCase()));
  const score = (stack: string[]) => stack.filter((t) => want.has(t.toLowerCase())).length;
  const best = Math.max(...ordered.map((s) => score(s.stack)));
  const pick = ordered.find((s) => score(s.stack) === best && !used.has(s.slug)) ?? ordered.find((s) => score(s.stack) === best)!;
  used.add(pick.slug);
  return pick;
};
const stages = layers.map((l) => ({ ...l, study: studyFor(l.items) }));

/**
 * Skills drawn as the path data takes, left to right on wide screens and
 * top to bottom on narrow ones, with the work that runs alongside beneath.
 */
export function Technologies() {
  return (
    <section id="skills" className="sec screen" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="head">How I take data from source to decision</h2>

        <ol className="pipe" aria-label="Pipeline stages and the tools used at each">
          {stages.map((s) => (
            <li key={s.tag} className="stage">
              <div>
                <h3 className="stage-name">{s.tag}</h3>
                <p className="stage-line">{s.line}</p>
              </div>
              <ul className="stage-tools" aria-label={`${s.tag} tools`}>
                {s.items.map((t) => <li key={t} translate="no">{t}</li>)}
              </ul>
              <p className="stage-see">
                Used in <Link className="link" href={`/work/${s.study.slug}`} translate="no">{s.study.title}</Link>
              </p>
            </li>
          ))}
        </ol>

        <dl className="ledger alongside">
          {alongside.map((a) => (
            <div key={a.tag}>
              <dt>{a.tag}</dt>
              <dd>{a.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
