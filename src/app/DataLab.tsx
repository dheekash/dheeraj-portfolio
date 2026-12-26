"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { getStudy } from "@/data/work";
import { CountUp } from "@/components/common/CountUp";

/* The chart is the heavy part of this page. It loads after the figures and the pipeline
   are already usable; its box has a fixed height, so nothing shifts when it arrives. */
const LabChart = dynamic(() => import("./LabChart").then((m) => m.LabChart), { ssr: false });

const lines = [
  [820, 910, 850, 940, 980, 920, 970],
  [710, 750, 810, 730, 850, 880, 890],
  [905, 930, 950, 865, 920, 980, 995],
];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const flow = getStudy("manufacturing-analytics-suite")!.flow;

export function DataLab() {
  const [line, setLine] = useState(0);
  const [step, setStep] = useState(0);
  const values = lines[line];
  const total = values.reduce((sum, n) => sum+n, 0);
  const peak = Math.max(...values);
  const data = days.map((day, i) => ({ day, units: values[i] }));
  const used = total/70;
  const summary = `Line ${line+1}: ${total.toLocaleString("en-US")} units, ${used.toFixed(1)}% of capacity, peak day ${days[values.indexOf(peak)]}`;
  return (
    <section id="lab" className="sec" aria-labelledby="lab-heading">
      <div className="wrap">
        <p className="eyeline">Interactive data lab</p>
        <h1 id="lab-heading" className="head">A week on the factory floor</h1>
        <div className="lab-layout">
          <div className="dashboard-dk">
            <div className="lab-row">
              <h2>Daily output</h2>
              <select aria-label="Production line" value={line} onChange={e=>setLine(Number(e.target.value))}>
                {lines.map((_,i)=><option key={i} value={i}>Line {i+1}</option>)}
              </select>
            </div>
            <p>Sample data · 1,000 units of daily capacity per line</p>
            {/* The figures count up silently; this line is what a screen reader announces. */}
            <p className="sr-only" aria-live="polite">{summary}</p>
            <dl>
              <div><dt>Units</dt><dd><CountUp value={total}/></dd></div>
              <div><dt>Capacity used</dt><dd><CountUp value={used} decimals={1} suffix="%"/></dd></div>
              <div><dt>Peak day</dt><dd>{days[values.indexOf(peak)]}</dd></div>
            </dl>
            <div className="lab-chart" role="img" aria-label={`Daily output, line ${line+1}: ${days.map((d,i)=>`${d} ${values[i]}`).join(", ")} units`}>
              <LabChart key={line} data={data} />
            </div>
            <details><summary>How capacity is calculated</summary>
              <p>Weekly output divided by the available capacity of 7,000 units. The equivalent DAX measure for one selected line and week is</p>
              <code>Capacity used = DIVIDE(SUM(Output[Units]), 7000)</code>
            </details>
          </div>
          <div className="pipeline-dk">
            <h2>Inside the manufacturing project</h2>
            <p>Select a stage to explore the reporting pipeline.</p>
            <div className="stages-dk">
              {flow.map((item,i)=><button key={i} type="button" aria-pressed={i===step} onClick={()=>setStep(i)}>
                <span>0{i+1}</span>{item.node}
              </button>)}
            </div>
            <div aria-live="polite"><strong>{flow[step].stage}</strong><p>{flow[step].detail}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
