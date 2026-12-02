import { Boxes, Clock, Globe, LayoutDashboard, TrendingDown, TrendingUp, Workflow, Zap, type LucideIcon } from "lucide-react";
import type { FigureKind } from "@/data/roles";

const icons: Record<FigureKind, LucideIcon> = {
  models: Boxes,
  pipelines: Workflow,
  dashboards: LayoutDashboard,
  time: Clock,
  speed: Zap,
  reach: Globe,
  down: TrendingDown,
  up: TrendingUp,
};

/* What kind of result a figure is. Green keeps its one meaning: it got better. */
export function ResultIcon({ kind }: { kind: FigureKind }) {
  const Icon = icons[kind];
  const better = kind === "down" || kind === "up" || kind === "speed";
  return <Icon aria-hidden className={better ? "inline-icon is-good" : "inline-icon"} />;
}
