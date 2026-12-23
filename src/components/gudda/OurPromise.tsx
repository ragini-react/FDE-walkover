"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ourPart, problems } from "@/content/gudda";
import { useAutoplay } from "@/lib/useAutoplay";

/** Our promise: the visitor picks a problem in plain words, and sees the five things we then do. */
const EASE = [0.22, 1, 0.36, 1] as const;

export function OurPromise() {
  const root = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [at, setAt] = useState(0);
  const { playing } = useAutoplay(root, 0.35);
  const p = problems[n];

  // The light travels down our five steps, then starts again at "Manage": the work never stops.
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setAt((a) => (a + 1 > ourPart.length ? 3 : a + 1)), 1300);
    return () => clearInterval(id);
  }, [playing]);

  const choose = (i: number) => { setN(i); setAt(0); };

  return (
    <div className="gd-promise container" data-stop="promise">
      <div className="gd-promise-copy" data-stagger>
        <h2>Your Job Is to Run Your Business. <em>Our Job Is to Automate It.</em></h2>
        <p className="lead">You don&apos;t need to understand AI, APIs or automation. Tell us what&apos;s slowing your business down. We find the right solution, build it, run it — and keep making it better.</p>
        <p className="gd-none"><span>NO TECHNICAL KNOWLEDGE REQUIRED.</span></p>
      </div>

      <div className="gd-deal-wrap">
        <div className="gd-deal-perch" data-perch aria-hidden="true" />
        <div className="gd-deal" ref={root}>
          <div className="gd-you">
            <p className="label" id="gd-you">Your part: say it in your own words</p>
            <div className="gd-chips" role="group" aria-labelledby="gd-you">
              {problems.map((q, i) => <button key={q.chip} type="button" aria-pressed={i === n} onClick={() => choose(i)}>{q.chip}</button>)}
            </div>
            <div className="gd-said" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <m.p key={n} initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }}>{p.say}</m.p>
              </AnimatePresence>
            </div>
          </div>
          <div className="gd-we">
            <p className="label">Our part: everything after that</p>
            <ol style={{ "--at": Math.min(at, ourPart.length - 1) } as React.CSSProperties}>
              {ourPart.map((name, i) => (
                <li key={name} data-lit={i < at || undefined} data-now={i === Math.min(at, ourPart.length - 1) || undefined}>
                  <b>{name}</b>
                  <AnimatePresence mode="wait" initial={false}>
                    <m.span key={n} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={{ duration: 0.3, ease: EASE, delay: i * 0.05 }}>{p.we[i]}</m.span>
                  </AnimatePresence>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
