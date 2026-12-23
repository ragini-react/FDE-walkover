"use client";
import { useCallback, useRef, useState } from "react";
import { draw, race, stepAt, STEPS, TOTAL } from "@/lib/workEngine";
import { Film } from "./Film";
import type { IconName } from "./Icon";

/**
 * What we solve, as one continuous film: a pile of work goes in, AI writes the cards,
 * fixes, tests and reports, then runs every workflow. A race along the bottom compares
 * working by hand with AI. The picture is drawn by lib/workEngine.
 */
const steps: { name: string; icon: IconName; say: string }[] = [
  { name: "The pile", icon: "repeat", say: "Work piles up." },
  { name: "AI cards", icon: "grid", say: "AI turns it into cards." },
  { name: "AI fixes", icon: "spark", say: "AI finds the fix." },
  { name: "AI tests", icon: "check", say: "AI tests everything." },
  { name: "AI reports", icon: "doc", say: "AI writes the report." },
  { name: "End to end", icon: "bolt", say: "It all runs itself." },
];

export function WorkEngine() {
  const lanes = useRef<Record<"hand" | "handBar" | "ai" | "aiBar", HTMLElement | null>>({ hand: null, handBar: null, ai: null, aiBar: null });
  const [step, setStep] = useState(steps.length - 1);

  const onFrame = useCallback((t: number) => {
    const r = race(t), o = lanes.current;
    if (o.hand) o.hand.textContent = String(r.hand);
    if (o.ai) o.ai.textContent = r.ai.toLocaleString("en-US");
    if (o.handBar) o.handBar.style.transform = `scaleX(${r.handBar})`;
    if (o.aiBar) o.aiBar.style.transform = `scaleX(${r.aiBar})`;
    setStep(stepAt(t));
  }, []);

  return (
    <Film draw={draw} total={TOTAL} marks={STEPS} steps={steps} onFrame={onFrame}
      describe="Animation: sixty jobs pile up. AI takes them in, writes a card for each one, finds the cause of a problem and fixes it, tests everything, and writes the report. Then every workflow runs this way at once. By hand, only a few would be done in the same time.">
      <p className="film-say" aria-hidden="true"><span key={step}>{steps[step].say}</span></p>
      <div className="film-race" aria-hidden="true">
        <span>By hand</span>
        <span className="film-lane"><i ref={(e) => { lanes.current.handBar = e; }} /></span>
        <b><span ref={(e) => { lanes.current.hand = e; }}>0</span> done</b>
        <span className="is-ai">With AI</span>
        <span className="film-lane is-ai"><i ref={(e) => { lanes.current.aiBar = e; }} /></span>
        <b className="is-ai"><span ref={(e) => { lanes.current.ai = e; }}>0</span> done</b>
      </div>
    </Film>
  );
}
