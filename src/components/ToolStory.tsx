"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { site } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

/**
 * "Name any tool", told as a short animated story that loops:
 *   1. suggest  Tools everyone pushes float around ("Try this", "Use that"); a cursor browses them.
 *   2. spark    The cursor stops. An idea sparks.
 *   3. type     A search appears and the visitor's own tool is typed in.
 *   4. connect  It comes back "yes", and lines wire it to every other tool.
 *   5. wow      A burst, and the payoff line.
 * Click anywhere (or the button below) to take over and type your own tool.
 * Pauses offscreen; with reduced motion it shows the final frame, still interactive.
 */
type Phase = "suggest" | "spark" | "type" | "connect" | "wow";
type Pt = [number, number];

const suggestions: { verb: string; name: string; at: Pt; atNarrow?: Pt }[] = [
  { verb: "Try", name: "HubSpot", at: [13, 19], atNarrow: [26, 7] },
  { verb: "Use", name: "Slack", at: [86, 17], atNarrow: [74, 11] },
  { verb: "Try", name: "Notion", at: [11, 50], atNarrow: [32, 18] },
  { verb: "Use", name: "Shopify", at: [89, 47], atNarrow: [26, 84] },
  { verb: "Try", name: "Salesforce", at: [16, 82], atNarrow: [72, 80] },
  { verb: "Use", name: "Airtable", at: [84, 83], atNarrow: [52, 93] },
  { verb: "Try", name: "QuickBooks", at: [28, 31] },
  { verb: "Use", name: "Asana", at: [72, 32] },
];
/** What the visitor "thinks of": the tools nobody suggests. */
const thoughts = ["Tally Prime", "Petpooja", "Zoho Desk", "Our old ERP", "LeadSquared"];
const hops = [[0, 3, 2, 5], [1, 4, 0, 3], [2, 5, 1, 4]];

/** Deterministic confetti, so server and client render the same. */
const confetti = Array.from({ length: 22 }, (_, i) => {
  const a = (i / 22) * Math.PI * 2 + (i % 3) * 0.21;
  const d = 90 + ((i * 37) % 70);
  return { x: Math.round(Math.cos(a) * d * 1.5), y: Math.round(Math.sin(a) * d - 20), r: (i * 47) % 360, k: i % 4, s: 6 + (i % 3) * 2, delay: (i % 5) * 25 };
});

const norm = (t: string) => t.trim().replace(/\s+/g, " ").slice(0, 28);

export function ToolStory() {
  const [mode, setMode] = useState<"auto" | "user">("auto");
  const [phase, setPhase] = useState<Phase>("suggest");
  const [cycle, setCycle] = useState(0);
  const [typed, setTyped] = useState("");
  const [shown, setShown] = useState(thoughts[0]);
  const [hover, setHover] = useState(-1);
  const [cursor, setCursor] = useState<Pt>([62, 72]);
  const [visible, setVisible] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [size, setSize] = useState<Pt>([1000, 500]);
  const stage = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const at = (ms: number, fn: () => void) => { timers.current.push(window.setTimeout(fn, ms)); };

  // Environment: viewport width, motion preference, on-screen
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { setNarrow(mq.matches); setReduced(rm.matches); };
    sync();
    mq.addEventListener("change", sync); rm.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    const ro = new ResizeObserver(([e]) => setSize([e.contentRect.width, e.contentRect.height]));
    if (stage.current) { io.observe(stage.current); ro.observe(stage.current); }
    return () => { mq.removeEventListener("change", sync); rm.removeEventListener("change", sync); io.disconnect(); ro.disconnect(); };
  }, []);

  const chips = suggestions.slice(0, narrow ? 6 : suggestions.length).map((s) => ({ ...s, pos: narrow && s.atNarrow ? s.atNarrow : s.at }));
  const center: Pt = narrow ? [50, 44] : [50, 48];

  // The story, on a loop, while it is on screen
  useEffect(() => {
    if (mode !== "auto") return;
    clear();
    const tool = thoughts[cycle % thoughts.length];
    if (reduced) { setPhase("wow"); setTyped(tool); setShown(tool); setHover(-1); return; }
    if (!visible) return;

    setPhase("suggest"); setTyped(""); setShown(tool); setHover(-1); setCursor([62, 74]);
    const seq = hops[cycle % hops.length];
    seq.forEach((c, i) => at(600 + i * 700, () => {
      const p = chips[c].pos;
      setHover(c); setCursor([p[0] + 1.5, p[1] + 3]);
    }));
    at(3500, () => { setHover(-1); setCursor([center[0] + 0.5, center[1] + 1]); });
    at(4200, () => setPhase("spark"));
    at(5300, () => setPhase("type"));
    for (let i = 1; i <= tool.length; i++) at(5600 + i * 85, () => setTyped(tool.slice(0, i)));
    const done = 5600 + tool.length * 85 + 500;
    at(done, () => setPhase("connect"));
    at(done + 1300, () => setPhase("wow"));
    at(done + 5200, () => setCycle((c) => c + 1));
    return clear;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, cycle, visible, reduced, narrow]);

  useEffect(() => clear, []);

  const takeOver = useCallback(() => {
    if (mode === "user") { input.current?.focus(); return; }
    clear();
    setMode("user"); setPhase("type"); setTyped(""); setHover(-1);
    requestAnimationFrame(() => input.current?.focus());
  }, [mode]);

  const replay = () => { clear(); setMode("auto"); setCycle((c) => c + 1); };

  const onStage = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a, input")) return;
    takeOver();
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (mode !== "user") return takeOver();
    const name = norm(typed);
    if (!name) return;
    clear();
    setShown(name); setPhase("connect");
    at(reduced ? 0 : 1300, () => setPhase("wow"));
    trackEvent("tool_custom", { tool: name });
  };

  const onType = (v: string) => {
    setTyped(v);
    if (phase !== "type") { clear(); setPhase("type"); }
  };

  const caption =
    phase === "suggest" ? <>Try this. Use that.</> :
    phase === "spark" ? <>Wait&hellip;</> :
    phase === "type" ? (mode === "user" ? <>Go on. Name yours.</> : <>What about mine?</>) :
    phase === "wow" ? <>Wow. <em>Even that one.</em></> : null;

  const linked = phase === "connect" || phase === "wow";

  return (
    <div className="ts" data-reveal>
      <div ref={stage} className={`ts-stage${mode === "user" ? " is-user" : ""}`} data-phase={phase} onClick={onStage}>
        <p className="sr-only">An animation: many tools are suggested, then someone types the tool they actually use, and it works too. You can type your own tool in the search box.</p>

        {/* Lines from the search to every tool: they appear once it says yes */}
        <svg className="ts-lines" viewBox={`0 0 ${size[0]} ${size[1]}`} aria-hidden="true">
          {chips.map((c, i) => (
            <line key={c.name} x1={(center[0] * size[0]) / 100} y1={(center[1] * size[1]) / 100} x2={(c.pos[0] * size[0]) / 100} y2={(c.pos[1] * size[1]) / 100}
              pathLength={1} style={{ transitionDelay: linked ? `${120 + i * 90}ms` : "0ms" }} />
          ))}
        </svg>

        {/* The tools everyone suggests */}
        {chips.map((c, i) => (
          <span key={c.name} aria-hidden="true" className={`ts-chip${hover === i ? " is-hover" : ""}`}
            style={{ left: `${c.pos[0]}%`, top: `${c.pos[1]}%`, ["--i" as string]: i, transitionDelay: linked ? `${300 + i * 90}ms` : `${i * 30}ms` }}>
            <span className="ts-chip-in"><span className="ts-verb">{c.verb}</span>{c.name}<span className="ts-ok" /></span>
          </span>
        ))}

        <p className="ts-caption" aria-hidden="true" key={`${phase}-${mode}`}>{caption}</p>

        {/* The idea */}
        <span className="ts-spark" aria-hidden="true" style={{ left: `${center[0]}%`, top: `${center[1]}%` }}>
          <span className="ts-ring" />
          {Array.from({ length: 8 }, (_, i) => <span key={i} className="ts-ray" style={{ ["--a" as string]: `${i * 45}deg` }} />)}
          <svg viewBox="0 0 24 24" className="ts-star"><path d="M12 1.5c.6 5.4 3.6 9.6 10.5 10.5-6.9.9-9.9 5.1-10.5 10.5-.6-5.4-3.6-9.6-10.5-10.5C8.4 11.1 11.4 6.9 12 1.5z" /></svg>
        </span>

        {/* The search, then the answer */}
        <div className="ts-center" style={{ left: `${center[0]}%`, top: `${center[1]}%` }}>
          <span className="ts-burst" aria-hidden="true">
            {confetti.map((p, i) => (
              <i key={i} className={`k${p.k}`} style={{ ["--x" as string]: `${p.x}px`, ["--y" as string]: `${p.y}px`, ["--r" as string]: `${p.r}deg`, ["--s" as string]: `${p.s}px`, animationDelay: `${p.delay}ms` }} />
            ))}
          </span>

          <form className="ts-search" onSubmit={submit}>
            <svg viewBox="0 0 20 20" className="ts-search-ico" aria-hidden="true"><circle cx="9" cy="9" r="5" /><path d="M13 13l4 4" /></svg>
            {mode === "user" && <label htmlFor="ts-input" className="sr-only">Type a tool you use</label>}
            {mode === "user"
              ? <input id="ts-input" ref={input} value={typed} onChange={(e) => onType(e.target.value)} placeholder="Any tool at all" autoComplete="off" spellCheck={false} maxLength={28} />
              : <span className="ts-typed" aria-hidden="true">{typed}{phase === "type" && <span className="ts-caret" />}</span>}
            {mode === "user"
              ? <button type="submit" className="ts-enter" aria-label="Check this tool">↵</button>
              : <span className="ts-enter" aria-hidden="true">↵</span>}
          </form>

          <div className="ts-result" aria-live="polite">
            {linked && (
              <>
                <svg viewBox="0 0 24 24" className="ts-check" aria-hidden="true"><circle cx="12" cy="12" r="10.5" /><path d="M7.5 12.4l3 3 6-6.6" /></svg>
                <span><strong>{shown}</strong><span>Yes. We&rsquo;ll build on it.</span></span>
              </>
            )}
          </div>

          <a className="btn btn-light btn-sm ts-cta" href={site.bookingUrl} target="_blank" rel="noopener noreferrer" data-track="book_meeting" data-location="tool_story">
            Build it with us<span className="arrow" aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {/* The visitor, browsing */}
        <svg className="ts-cursor" viewBox="0 0 24 24" aria-hidden="true" style={{ left: `${cursor[0]}%`, top: `${cursor[1]}%` }}>
          <path d="M5 3l14 7.5-6.2 1.7L9.8 18z" />
        </svg>
      </div>

      <div className="ts-foot">
        {mode === "auto"
          ? <button type="button" className="ts-try" onClick={takeOver}><span className="ts-try-dot" aria-hidden="true" />Try it with your tool</button>
          : <button type="button" className="ts-try" onClick={replay}>↺ Replay the story</button>}
      </div>
    </div>
  );
}
