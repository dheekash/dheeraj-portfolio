import { BrainCircuit, ChartColumn, Database, type LucideIcon } from "lucide-react";
import type { Track } from "@/data/work";

const icons: Record<Track, LucideIcon> = {
  "BI & Analytics": ChartColumn,
  "Data Engineering": Database,
  "Data Science": BrainCircuit,
};

/** The area a project belongs to; the filter and each row use the same one. */
export function TrackIcon({ track }: { track: Track }) {
  const Icon = icons[track];
  return <Icon aria-hidden className="inline-icon" />;
}
