"use client";
import { useCallback, useState } from "react";
import { site } from "@/config/site";
import { captionAt, draw, STEPS, TOTAL } from "@/lib/beforeAfter";
import { Film } from "./Film";
import type { IconName } from "./Icon";

/**
 * Before and after, as one film: a person drags a job through a tangle of steps by hand;
 * MisterMake takes over, the tangle snaps straight and AI runs every step; then the two
 * are compared side by side. The picture is drawn by lib/beforeAfter.
 */
const steps: { name: string; icon: IconName }[] = [
  { name: "Before", icon: "repeat" },
  { name: "After", icon: "spark" },
  { name: "Results", icon: "check" },
];
/** Captions over the picture: text, and whether it sits on the pale or the dark stage. Two at once = side by side. */
const captions: { text: string; paper?: boolean }[][] = [
  [{ text: "By hand. Slow and messy.", paper: true }],
  [{ text: `Hand it to ${site.brand}.`, paper: true }],
  [{ text: "AI runs every step." }],
  [{ text: "Before", paper: true }, { text: "After" }],
];

export function BeforeAfter() {
  const [say, setSay] = useState(captions.length - 1);
  const onFrame = useCallback((t: number) => setSay(captionAt(t)), []);
  return (
    <Film className="ba-film" draw={draw} total={TOTAL} marks={STEPS} steps={steps} onFrame={onFrame}
      describe={`Animation. Before: one person carries each job by hand through a tangle of steps: read it, type it in, check it, chase it, send it. It takes all day, and the result is late and only average. After: the work is handed to ${site.brand}, the tangle becomes a straight line, and AI runs every step. Results: less time, less manual work, a simpler workflow and better quality.`}>
      {captions[say].map((c, i) => <p key={i} className={`film-say${c.paper ? " is-paper" : ""}`} aria-hidden="true"><span key={say}>{c.text}</span></p>)}
    </Film>
  );
}
