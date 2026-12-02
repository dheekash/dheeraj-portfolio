import type { CaseStudy } from "@/data/work";

/**
 * A project's data path, source to decision. Every step and caption comes
 * from the build description in src/data/work.ts, so the diagram summarises
 * the real architecture. Runs across when there is room and down when there
 * is not (container query).
 */
export function ArchitectureDiagram({ study }: { study: CaseStudy }) {
  return (
    <div className="arch">
      <ol aria-label={`${study.title} architecture, from source to decision`}>
        {study.flow.map((step) => (
          <li key={step.stage} className={step.output ? "is-output" : undefined}>
            {/* Skip the stage label or detail when it would only repeat the node name. */}
            {step.stage.toLowerCase() !== step.node.toLowerCase() && <span className="arch-stage">{step.stage}</span>}
            <span className="arch-name">{step.node}</span>
            {step.detail.toLowerCase() !== step.node.toLowerCase() && <span className="arch-detail">{step.detail}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}
