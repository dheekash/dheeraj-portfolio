import {
  ArrowDownToLine, BrainCircuit, ChartColumn, ChartLine, Database, Gauge, HardDrive, Inbox, Layers,
  Boxes, Radio, Send, Shuffle, Table2, TrendingUp, UserCheck, type LucideIcon,
} from "lucide-react";
import type { CaseStudy } from "@/data/work";

/* An icon for the kind of step; the name beside it says which system. */
const stepIcon: Record<string, LucideIcon> = {
  Sources: Inbox, Ingestion: ArrowDownToLine, Streaming: Radio, Bronze: Layers, Silver: Layers, Gold: Layers,
  Transformation: Shuffle, Warehouse: Database, Storage: HardDrive, Features: Table2, Models: BrainCircuit,
  Scoring: Gauge, Forecasting: TrendingUp, Analytics: ChartLine, "Semantic model": Boxes,
  Reporting: ChartColumn, Delivery: Send, Decision: UserCheck,
};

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
        {study.flow.map((step) => {
          const Icon = stepIcon[step.stage];
          return (
          <li key={step.stage} className={step.output ? "is-output" : undefined}>
            {Icon && <Icon aria-hidden className="arch-icon" />}
            {/* Skip the stage label or detail when it would only repeat the node name. */}
            {step.stage.toLowerCase() !== step.node.toLowerCase() && <span className="arch-stage">{step.stage}</span>}
            <span className="arch-name">{step.node}</span>
            {step.detail.toLowerCase() !== step.node.toLowerCase() && <span className="arch-detail">{step.detail}</span>}
          </li>
          );
        })}
      </ol>
    </div>
  );
}
