"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { Icon } from "./Icon";
import { useAutoplay } from "@/lib/useAutoplay";

export type StackItem = { label: string; task: string };

// Isometric plate geometry (SVG user units).
const W = 230, H = 133, T = 7, CX = 128, TOP = 78, GAP = 36;
const PLATE = `0,${-H / 2} ${W / 2},0 0,${H / 2} ${-W / 2},0`;
const LEFT = `${-W / 2},0 0,${H / 2} 0,${H / 2 + T} ${-W / 2},${T}`;
const RIGHT = `0,${H / 2} ${W / 2},0 ${W / 2},${T} 0,${H / 2 + T}`;
const CURSOR = "M0 0 L0 15.5 L4.2 11.8 L7.2 18.4 L9.9 17.2 L6.9 10.7 L12.4 10.7 Z";
const START = -1;

/**
 * Services hero: an agent assembles the whole service, one layer at a time, while
 * "You" sit back. Each layer drops in under the agent's cursor and is checked off;
 * the MisterMake plate lands on top, the stack goes live, then the loop restarts.
 * Decorative (aria-hidden). Server, no-JS and reduced-motion views show it finished.
 */
export function AgentStack({ items }: { items: StackItem[] }) {
  const m = items.length;
  const LIVE = m, CLEAR = m + 1;
  const ref = useRef<HTMLDivElement>(null);
  const { enabled, playing } = useAutoplay(ref);
  const [step, setStep] = useState(LIVE);
  const [snap, setSnap] = useState(false);

  // Once motion is allowed, jump (without transitions) to the empty stack.
  useEffect(() => {
    if (!enabled) return;
    setSnap(true);
    setStep(START);
    let r2 = 0;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setSnap(false)); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !playing) return;
    const wait = step === START ? 700 : step < m ? 1350 : step === LIVE ? 4400 : 900;
    const id = setTimeout(() => setStep((s) => (s >= CLEAR ? START : s + 1)), wait);
    return () => clearTimeout(id);
  }, [enabled, playing, step, m, LIVE, CLEAR]);

  const busy = step >= 0 && step < m;
  const live = step === LIVE;
  const done = Math.max(0, Math.min(step, m));
  const progress = step === CLEAR || step === START ? 0 : done / m;
  const y = (b: number) => TOP + (m - b) * GAP;
  const cur = Math.max(0, Math.min(step, LIVE));
  const state = busy ? "is-busy" : live ? "is-live" : step === CLEAR ? "is-clear" : "is-idle";

  const agentLine = busy ? items[step].task : live ? "Done. Now monitoring it for you" : "Picking up the next job";
  const youLine = live ? "All live. You didn't lift a finger" : "Sitting back. Nothing on your plate";

  return (
    <div ref={ref} className={`art ag ${state}${snap ? " ag-snap" : ""}`} style={{ ["--p" as string]: progress }} aria-hidden="true">
      <div className="ag-head">
        <span className="label">Your project</span>
        <span className="ag-status">{live ? "Live" : "Agent at work"}</span>
        <span className="ag-prog" />
      </div>

      <div className="ag-stage">
        <svg className="ag-svg" viewBox="0 0 430 392">
          <defs><filter id="ag-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter></defs>
          <polygon points={PLATE} transform={`translate(${CX} ${y(0) + 24})`} className="ag-shadow" filter="url(#ag-blur)" />

          {items.map((it, b) => {
            const on = step !== START && b <= step && step <= CLEAR;
            const cls = b === step ? "is-work" : on ? "is-done" : "";
            return (
              <g key={it.label} transform={`translate(${CX} ${y(b)})`}>
                <g className={`ag-plate ${on ? "is-on" : ""} ${cls}`} style={{ ["--d" as string]: m - b }}>
                  <polygon points={LEFT} className="face-l" />
                  <polygon points={RIGHT} className="face-r" />
                  <polygon points={PLATE} className="face-t" />
                  <polygon points={PLATE} className="ag-ring" />
                  <line x1={W / 2 + 6} y1="0" x2={W / 2 + 34} y2="0" className="ag-lead" />
                  <text x={W / 2 + 42} y="4" className="ag-n">{String(b + 1).padStart(2, "0")}</text>
                  <g transform={`translate(${W / 2 + 49} 0)`}>
                    <g className="ag-ok"><circle r="7" /><path d="M-3 0.2 L-0.9 2.4 L3.2 -2" /></g>
                  </g>
                  <text x={W / 2 + 64} y="4" className="ag-t">{it.label}</text>
                </g>
              </g>
            );
          })}

          <g transform={`translate(${CX} ${y(m)})`}>
            <g className={`ag-plate ag-top ${live ? "is-on" : ""}`} style={{ ["--d" as string]: 0 }}>
              <polygon points={LEFT} className="face-l" />
              <polygon points={RIGHT} className="face-r" />
              <polygon points={PLATE} className="face-t" />
              <polygon points={PLATE} className="ag-ring" />
              <text className="ag-mark" transform="matrix(0.866 0.5 -0.866 0.5 0 0)" y="8">{site.brand}</text>
              <line x1={W / 2 + 6} y1="0" x2={W / 2 + 34} y2="0" className="ag-lead" />
              <circle cx={W / 2 + 46} cy="0" r="3.5" className="ag-live-dot" />
              <text x={W / 2 + 56} y="3.5" className="ag-t is-top">Live</text>
            </g>
          </g>

          <g className="ag-cur" style={{ transform: live ? `translate(${CX - 118}px, ${y(m) - 74}px)` : `translate(${CX + 20}px, ${y(cur) + 4}px)` }}>
            <g key={step} className="ag-click">
              <path d={CURSOR} />
              <rect x="11" y="17" width="50" height="18" rx="9" />
              <text x="36" y="29.5">Agent</text>
            </g>
          </g>
        </svg>
      </div>

      <div className="ag-foot">
        <div className="ag-row">
          <span className="ag-av ag-av-agent"><Icon name="spark" size={16} /></span>
          <span className="ag-who"><b>{site.brand} agent</b><span key={agentLine} className="ag-line">{agentLine}{busy && <i className="ag-dots"><i /><i /><i /></i>}</span></span>
          <span className="ag-meta">{String(done).padStart(2, "0")}/{String(m).padStart(2, "0")}</span>
        </div>
        <div className="ag-row">
          <span className="ag-av ag-av-you"><span className="ag-steam"><i /><i /><i /></span><Icon name="cup" size={16} /></span>
          <span className="ag-who"><b>You</b><span key={youLine} className="ag-line">{youLine}</span></span>
          <span className="ag-meta">To-do · 0</span>
        </div>
      </div>
    </div>
  );
}
