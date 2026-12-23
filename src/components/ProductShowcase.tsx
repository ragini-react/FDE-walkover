"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Product } from "@/content/products";
import { productDemos } from "@/content/productDemos";
import { cue, score, type Cue } from "@/lib/cues";
import { both, seg } from "@/lib/film";
import { useAutoplay } from "@/lib/useAutoplay";
import { ProductMark } from "./ProductMark";
import { scenes, STEP } from "./productScenes";

/**
 * Technology: every Walkover product, shown working and explained. The dock picks a product, the
 * stage plays its demo (components/productScenes), and the three steps below say how it works
 * (content/productDemos). The full details of each product live on /technology.
 *
 * Shares the films' pace, easing, pause button and single pausable clock. Left alone, it tours
 * every product; pick one, or read its steps, and it stays on that product. Reduced-motion visitors
 * get a still of each step; server and no-JavaScript views show finished pictures and all the text.
 */
export type ShowcaseProduct = Pick<Product, "id" | "name" | "mark" | "status">;

/** Seconds per demo, and for its scene to leave at the end. */
const LENGTH = STEP * 3 + 0.6, LEAVE = 0.4;
const DONE = LENGTH - LEAVE;
const stepAt = (t: number) => Math.min(2, Math.floor(t / STEP));
/** The moment that best shows a step on its own. */
const still = (step: number) => (step === 2 ? DONE : (step + 1) * STEP - 0.15);

/** Where the view rests at a given moment, from the top pane (0) to the bottom one (1). */
const viewAt = (moves: [number, 0 | 1][], t: number) => moves.reduce((y, [from, to]) => y + (to - y) * both(seg(t, from, 1)), 0);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function ProductShowcase({ products }: { products: ShowcaseProduct[] }) {
  const items = productDemos.flatMap((d) => { const p = products.find((x) => x.id === d.id); return p ? [{ ...d, p, scene: scenes[d.id] }] : []; });
  const count = items.length;

  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const tabBars = useRef<(HTMLElement | null)[]>([]);
  const extra = useRef(0); // How much taller the scene is than its window (phones only).
  const cues = useRef<ReturnType<typeof score> | null>(null);
  const clock = useRef({ at: 0, t: DONE });
  /** Stay on this product instead of moving to the next. */
  const picked = useRef(false), reading = useRef(false);

  const { enabled, playing } = useAutoplay(root, 0.2);
  const [at, setAt] = useState(0);
  const [step, setStep] = useState(2);
  const [paused, setPaused] = useState(false);

  /** Show the demo at the current time. */
  const paint = useCallback(() => {
    const c = clock.current, s = stepAt(c.t), leaving = Math.max(0, c.t - DONE) / LEAVE;
    cues.current?.seek(c.t);
    if (scene.current) {
      scene.current.style.opacity = String(1 - leaving);
      const down = extra.current && extra.current * viewAt(scenes[productDemos[c.at].id].view ?? [[STEP - 0.3, 1]], c.t);
      scene.current.style.translate = `0 ${-down - 14 * leaving * leaving}px`;
    }
    bars.current.forEach((b, i) => { if (b) b.style.transform = `scaleX(${i === c.at * 3 + s ? Math.min(1, (c.t - s * STEP) / STEP) : 0})`; });
    tabBars.current.forEach((b, i) => { if (b) b.style.transform = `scaleX(${i === c.at ? c.t / LENGTH : 0})`; });
    setAt(c.at); setStep(s);
  }, []);

  const show = useCallback((i: number, t: number) => { clock.current = { at: i, t }; paint(); }, [paint]);

  // Each product brings its own set of moves.
  useIsoLayoutEffect(() => {
    if (!scene.current) return;
    const el = scene.current, measure = () => { extra.current = Math.max(0, el.offsetHeight - el.parentElement!.clientHeight); paint(); };
    cues.current = score(el);
    measure();
    const ro = "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    ro?.observe(el); ro?.observe(el.parentElement!);
    return () => { ro?.disconnect(); cues.current?.stop(); cues.current = null; };
  }, [at, paint]);

  // Start from the beginning once motion is allowed.
  useEffect(() => { if (enabled) show(0, 0); }, [enabled, show]);
  // Scrolling away lets the tour carry on next time.
  useEffect(() => { if (!playing) picked.current = false; }, [playing]);

  useEffect(() => {
    if (!enabled || !playing || paused) return;
    let id = 0, before = performance.now();
    const tick = (now: number) => {
      const c = clock.current;
      // A long gap (a stalled tab) must not skip part of the story.
      c.t += Math.min(0.05, Math.max(0, now - before) / 1000);
      before = now;
      if (c.t >= LENGTH) { c.t = 0; if (!picked.current && !reading.current) c.at = (c.at + 1) % count; }
      paint();
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [enabled, playing, paused, paint, count]);

  // On narrow screens the dock scrolls sideways: keep the current product in view without moving the page.
  useEffect(() => {
    const t = tabs.current[at], d = dock.current;
    if (t && d && d.scrollWidth > d.clientWidth) d.scrollTo({ left: t.offsetLeft - (d.clientWidth - t.offsetWidth) / 2, behavior: enabled ? "smooth" : "auto" });
  }, [at, enabled]);

  const moves = enabled && !paused;
  const pick = (i: number, focus = false) => {
    picked.current = true;
    show(i, moves ? 0 : DONE);
    if (focus) tabs.current[i]?.focus();
  };
  const goStep = (s: number) => { picked.current = true; show(clock.current.at, moves ? s * STEP : still(s)); };
  const onKey = (e: KeyboardEvent) => {
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: count - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); pick((to + count) % count, true);
  };

  const now = items[at], { scene: s } = now;
  const wire = (...when: (number | undefined)[]) => when.filter((x) => x !== undefined);
  // What goes in leaves at the end of step one; what comes out leaves in step two, unless the demo says otherwise.
  const inAt = wire(STEP - 1.1, s.into), outAt = wire(s.out), backAt = wire(s.back);

  return (
    // data-reveal sits on a wrapper whose className never changes: SiteEffects adds .in-view to it directly.
    <div data-reveal>
      <noscript><style>{".px-panel{visibility:visible!important;position:static!important}.px-panels{gap:1.5rem}"}</style></noscript>
      <div className="px" style={{ "--px-c": `oklch(0.55 0.13 ${now.hue})` } as CSSProperties}>
        <div ref={dock} className="px-dock" role="tablist" aria-label="Walkover products" onKeyDown={onKey}>
          {items.map(({ id, p }, i) => (
            <button key={id} ref={(e) => { tabs.current[i] = e; }} type="button" role="tab" id={`px-tab-${id}`} aria-controls={`px-panel-${id}`}
              aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => pick(i)}>
              <ProductMark p={p} />
              <span>{p.name}</span>
              <span className="film-prog" aria-hidden="true"><i ref={(e) => { tabBars.current[i] = e; }} /></span>
            </button>
          ))}
        </div>

        <div ref={root} className="px-stage">
          <p className="film-say" aria-hidden="true"><span key={`${at}-${step}`}>{now.steps[step].say}</span></p>
          <div className="px-view" aria-hidden="true"><div ref={scene} key={now.id} className="px-scene">
            <div className="px-side">{s.left}</div>
            <div className="px-mid">
              <Wire run={inAt} back={backAt} />
              <div className="px-hub">
                <span className="px-ring" {...cue(...inAt.map((t): Cue => `spin@${t + 0.5}/${STEP - 0.9}`))} />
                <span className="px-tile" {...cue("pop@0.05", ...[...inAt, ...backAt].map((t): Cue => `lift@${t + 0.55}`))}><ProductMark p={now.p} size="lg" /></span>
                <p {...cue(`in@${STEP - 0.4}`)}><b>{now.p.name}{now.p.status !== "Live" && <span className="px-tag">{now.p.status}</span>}</b>{s.work}</p>
              </div>
              <Wire run={outAt} back={backAt.map((t) => t - 0.6)} />
            </div>
            <div className="px-side is-out">{s.right}</div>
          </div></div>
          {enabled && (
            <button type="button" className="film-play" onClick={() => setPaused((x) => !x)} aria-label={paused ? "Play the animation" : "Pause the animation"}>
              <svg viewBox="0 0 16 16" aria-hidden="true">{paused ? <path className="fill" d="M5.5 3.5l7 4.5-7 4.5z" /> : <path d="M5.5 4v8M10.5 4v8" />}</svg>
            </button>
          )}
        </div>

        <div className="px-panels" onPointerEnter={(e) => { if (e.pointerType === "mouse") reading.current = true; }} onPointerLeave={() => { reading.current = false; }}
          onFocus={() => { reading.current = true; }} onBlur={() => { reading.current = false; }}>
          {items.map(({ id, p, steps }, i) => (
            <div key={id} id={`px-panel-${id}`} role="tabpanel" aria-labelledby={`px-tab-${id}`} className={`px-panel${i === at ? " is-on" : ""}`}>
              <ol className="px-steps" aria-label={`How ${p.name} works`}>
                {steps.map((x, n) => (
                  <li key={x.name}>
                    <button type="button" onClick={() => goStep(n)} aria-current={i === at && n === step ? "step" : undefined}>
                      <span className="px-n" aria-hidden="true">{n + 1}</span>
                      <span><b>{x.name}</b><small>{x.text}</small></span>
                      <span className="film-prog" aria-hidden="true"><i ref={(e) => { bars.current[i * 3 + n] = e; }} /></span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** A line between a pane and the product, with a dot for each thing sent along it. */
function Wire({ run, back = [] }: { run: number[]; back?: number[] }) {
  return (
    <span className="px-wire">
      {run.map((t) => <i key={t} className="px-ghost" {...cue(`run@${t}`)} />)}
      {back.map((t) => <i key={`b${t}`} className="px-ghost" {...cue(`back@${t}`)} />)}
    </span>
  );
}
