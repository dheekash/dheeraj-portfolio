"use client";

import { EvilBarChart } from "@/components/evilcharts/charts/recharts-bar-chart";
import type { ChartConfig } from "@/components/evilcharts/ui/recharts-chart";

/* The bar colour is the site accent, so it follows the light and dark theme. */
const chartConfig = {
  units: { label: "Units", colors: { light: ["var(--accent)"], dark: ["var(--accent)"] } },
} satisfies ChartConfig;

const muted = { fill: "var(--ink-3)" };

/* Kept in its own file so the charting code loads after the rest of the Data Lab. */
export function LabChart({ data }: { data: { day: string; units: number }[] }) {
  return (
    <EvilBarChart data={data} config={chartConfig} xDataKey="day" barRadius={5} className="h-full w-full">
      <EvilBarChart.Grid vertical={false} />
      <EvilBarChart.XAxis dataKey="day" tick={muted} />
      <EvilBarChart.YAxis domain={[0, 1000]} ticks={[0, 500, 1000]} tickFormatter={(n: number) => n.toLocaleString("en-US")} tick={muted} />
      <EvilBarChart.Tooltip />
      <EvilBarChart.Bar dataKey="units" />
    </EvilBarChart>
  );
}
