"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/config/site";
import { useAutoplay } from "@/lib/useAutoplay";
import { Icon, type IconName } from "./Icon";
import { Mark } from "./Logo";

/**
 * Before and after, for the whole business at once. "Before": the usual tools
 * scattered and tilted, tangled lines, unread badges and worried notes. "After":
 * the same tools slide into place around one hub, the lines straighten and
 * work flows through them. Four everyday moments flip in step beside the stage.
 * Plays on a loop while on screen; the switch lets visitors flip it themselves.
 * Server, no-JS and reduced-motion views show "after".
 */
type State = "before" | "after";

const HOLD: Record<State, number> = { before: 4200, after: 6200 };

/** x/y in % of the stage. b = scattered (with tilt), a = in place around the hub. */
const tools: { name: string; icon: IconName; badge: string; b: [number, number, number]; a: [number, number] }[] = [
  { name: "WhatsApp", icon: "chat", badge: "14", b: [17, 21, -9], a: [17, 17] },
  { name: "Sheets", icon: "grid", badge: "v7", b: [57, 12, 6], a: [50, 13] },
  { name: "Email", icon: "mail", badge: "37", b: [85, 35, -6], a: [83, 17] },
  { name: "Calls", icon: "phone", badge: "3", b: [14, 63, 5], a: [17, 83] },
  { name: "Accounts", icon: "coin", badge: "!", b: [46, 85, -7], a: [50, 87] },
  { name: "CRM", icon: "users", badge: "?", b: [83, 77, 8], a: [83, 83] },
];

const notes: [string, number, number, number][] = [
  ["Which file is latest?", 38, 42, -5],
  ["Did anyone reply?", 67, 55, 4],
];

/** Crossing, looping wires between the scattered tools, plus a knot in the middle. */
const tangle = [
  "M17 21 C 62 -2, 8 72, 83 77",
  "M57 12 C 94 52, -4 30, 14 63",
  "M85 35 C 28 18, 92 98, 46 85",
  "M17 21 C 42 62, 72 38, 46 85",
  "M57 12 C 18 62, 102 50, 83 77",
  "M14 63 C 52 102, 62 -2, 85 35",
  "M44 48 c 7 -10, 16 4, 7 9 s -13 -3, -4 -11 s 13 3, 8 11 s -14 0, -6 -9",
];

const moments: [string, string, string][] = [
  ["A new lead on WhatsApp", "Copied into a sheet. Followed up if someone remembers.", "In the CRM, answered and assigned."],
  ["A supplier invoice arrives", "Opened, read and typed in by hand.", "Read, checked and filed by AI."],
  ["“Where is my order?”", "Someone searches three systems.", "Answered instantly, with live status."],
  ["The monthly report", "Two days of exports and broken formulas.", "A dashboard that updates itself."],
];

const v = (o: Record<string, string | number>) => o as CSSProperties;

/** Wires are written in % of the scene; scale every x/y pair to the scene's real size so strokes stay even. */
const scale = (d: string, sx: number, sy: number) => {
  let n = 0;
  return d.replace(/-?\d*\.?\d+/g, (m) => String(Math.round(Number(m) * (n++ % 2 ? sy : sx) * 10) / 10));
};

export function Untangle() {
  const ref = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<[number, number]>([800, 420]);
  const { enabled, playing } = useAutoplay(ref, 0.35);
  const [state, setState] = useState<State>("after");
  const [manual, setManual] = useState(false);
  const [run, setRun] = useState(0);
  const auto = enabled && !manual;

  // Start from the mess once motion is allowed; restart the phase whenever it comes back on screen.
  useEffect(() => { if (enabled) setState("before"); }, [enabled]);
  useEffect(() => { if (playing) setRun((r) => r + 1); }, [playing]);

  useEffect(() => {
    if (!auto || !playing) return;
    const id = setTimeout(() => setState((s) => (s === "before" ? "after" : "before")), HOLD[state]);
    return () => clearTimeout(id);
  }, [auto, playing, state, run]);

  useEffect(() => {
    const el = scene.current;
    if (!el || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(([e]) => setSize([Math.round(e.contentRect.width), Math.round(e.contentRect.height)]));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [w, h] = size;
  const sx = w / 100, sy = h / 100;
  const pick = (s: State) => { setManual(true); setState(s); };
  const after = state === "after";

  return (
    <div data-reveal>
      <div ref={ref} className={`ut is-${state}${enabled ? " is-run" : ""}${auto && playing ? " is-auto" : ""}`}>
        <div className="ut-stage">
          <div className="ut-head">
            <div className="ut-switch" role="group" aria-label="Show before or after">
              <span className="ut-thumb" aria-hidden="true" />
              <button type="button" aria-pressed={!after} onClick={() => pick("before")}>Before</button>
              <button type="button" aria-pressed={after} onClick={() => pick("after")}>After</button>
              <span className="ut-prog" aria-hidden="true"><i key={`${state}-${run}`} style={{ animationDuration: `${HOLD[state]}ms` }} /></span>
            </div>
            <p className="ut-read" key={state}>
              <span className="ut-dot" aria-hidden="true" />
              {after ? <>6 tools, <b>working as one</b></> : <>6 tools, <b>nothing connected</b></>}
            </p>
          </div>

          <div className="ut-scene" ref={scene} aria-hidden="true">
            <svg className="ut-wires" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
              <g className="ut-tangle">
                {tangle.map((p, i) => <path key={i} d={scale(p, sx, sy)} pathLength={100} style={v({ "--i": i })} />)}
              </g>
              <g className="ut-clean">
                {tools.map((t, i) => <path key={t.name} d={scale(`M${t.a[0]} ${t.a[1]} L50 50`, sx, sy)} pathLength={100} style={v({ "--i": i })} />)}
              </g>
              <g className="ut-flow">
                {tools.map((t, i) => <path key={t.name} d={scale(i % 2 ? `M50 50 L${t.a[0]} ${t.a[1]}` : `M${t.a[0]} ${t.a[1]} L50 50`, sx, sy)} pathLength={100} style={v({ "--i": i })} />)}
              </g>
            </svg>

            {notes.map(([t, x, y, r], i) => (
              <span key={t} className="ut-note" style={v({ "--x": `${x}%`, "--y": `${y}%`, "--r": `${r}deg`, "--i": i })}>{t}</span>
            ))}

            <div className="ut-hub">
              <span className="ut-hub-ring" />
              <span className="ut-hub-core"><Mark size={14} /><b>{site.brand}</b></span>
            </div>

            {tools.map((t, i) => (
              <div key={t.name} className="ut-node"
                style={v({ "--bx": `${t.b[0]}%`, "--by": `${t.b[1]}%`, "--br": `${t.b[2]}deg`, "--ax": `${t.a[0]}%`, "--ay": `${t.a[1]}%`, "--i": i })}>
                <span className="ut-chip">
                  <Icon name={t.icon} size={15} />
                  <span className="ut-name">{t.name}</span>
                  <em className="ut-badge">{t.badge}</em>
                  <em className="ut-ok"><Icon name="check" size={11} /></em>
                </span>
              </div>
            ))}
          </div>
        </div>

        <ul className="ut-moments">
          {moments.map(([m, was, now], i) => (
            <li key={m} style={v({ "--i": i })}>
              <strong>{m}</strong>
              <span className="ut-swap" aria-hidden="true">
                <span className="ut-was"><span>{was}</span></span>
                <span className="ut-now"><Icon name="check" size={13} />{now}</span>
              </span>
              <span className="sr-only">Before: {was} After: {now}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
