"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Product } from "@/content/products";
import { MAIN_PRODUCTS, productDemos } from "@/content/productDemos";
import { cue, score, type Cue } from "@/lib/cues";
import { both, seg } from "@/lib/film";
import { useAutoplay } from "@/lib/useAutoplay";
import { ProductMark } from "./ProductMark";
import { scenes, STEP } from "./productScenes";

/**
 * Technology: Walkover's products, shown working and explained. Four main products are tabs and the
 * rest wait in the More menu. The stage plays the chosen one's demo (components/productScenes), and
 * the three steps below say how it works (content/productDemos). Full details live on /technology.
 *
 * Shares the films' pace, easing, pause button and single pausable clock. Left alone, it tours
 * the four main products; pick one, or read its steps, and it stays on that product. Reduced-motion visitors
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
  const main = items.slice(0, MAIN_PRODUCTS), more = items.slice(MAIN_PRODUCTS);

  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const moreButton = useRef<HTMLButtonElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const extra = useRef(0); // How much taller the scene is than its window (phones only).
  const cues = useRef<ReturnType<typeof score> | null>(null);
  const clock = useRef({ at: 0, t: DONE });
  /** Stay on this product instead of moving to the next. */
  const picked = useRef(false), reading = useRef(false);

  const { enabled, playing } = useAutoplay(root, 0.2);
  const [at, setAt] = useState(0);
  const [step, setStep] = useState(2);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);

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
      if (c.t >= LENGTH) { c.t = 0; if (!picked.current && !reading.current) c.at = c.at + 1 < MAIN_PRODUCTS ? c.at + 1 : 0; }
      paint();
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [enabled, playing, paused, paint]);

  // The More menu closes on a press elsewhere, or on Escape.
  useEffect(() => {
    if (!open) return;
    const press = (e: PointerEvent) => { if (!menu.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); moreButton.current?.focus(); } };
    document.addEventListener("pointerdown", press);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", press); document.removeEventListener("keydown", key); };
  }, [open]);

  const moves = enabled && !paused;
  const pick = (i: number, focus = false) => {
    picked.current = true;
    show(i, moves ? 0 : DONE);
    if (focus) tabs.current[i]?.focus();
  };
  const goStep = (s: number) => { picked.current = true; show(clock.current.at, moves ? s * STEP : still(s)); };
  const onKey = (e: KeyboardEvent) => {
    const from = tabs.current.findIndex((t) => t === e.target), n = main.length;
    const to = { ArrowRight: from + 1, ArrowLeft: from - 1, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); pick((to + n) % n, true);
  };

  const now = items[at], { scene: s } = now;
  /** The product chosen from the More menu, if one is showing. */
  const extraNow = at >= MAIN_PRODUCTS ? now : null;
  const wire = (...when: (number | undefined)[]) => when.filter((x) => x !== undefined);
  // What goes in leaves at the end of step one; what comes out leaves in step two, unless the demo says otherwise.
  const inAt = wire(STEP - 1.1, s.into), outAt = wire(s.out), backAt = wire(s.back);

  return (
    // data-reveal sits on a wrapper whose className never changes: SiteEffects adds .in-view to it directly.
    <div data-reveal>
      <noscript><style>{".px-panel{visibility:visible!important;grid-area:auto!important}.px-panels{gap:1.5rem}.px-more>button{display:none!important}.px-more{grid-column:1/-1}.px-menu{display:grid!important;position:static!important;width:100%!important;grid-template-columns:repeat(auto-fit,minmax(12rem,1fr))!important}"}</style></noscript>
      <div className="px" style={{ "--px-c": `oklch(0.55 0.13 ${now.hue})` } as CSSProperties}>
        <div className="px-dock">
          <div className="px-tabs" role="tablist" aria-label="Walkover products" onKeyDown={onKey}>
            {main.map(({ id, p, job }, i) => (
              <button key={id} ref={(e) => { tabs.current[i] = e; }} type="button" role="tab" id={`px-tab-${id}`} aria-controls={`px-panel-${id}`}
                aria-selected={i === at} tabIndex={i === (extraNow ? 0 : at) ? 0 : -1} onClick={() => pick(i)}>
                <ProductMark p={p} />
                <Label name={p.name} job={job} />
              </button>
            ))}
          </div>
          <div ref={menu} className="px-more" onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
            <button ref={moreButton} type="button" className={extraNow ? "is-on" : undefined} aria-expanded={open} aria-controls="px-menu"
              aria-label={extraNow ? `More products, now showing ${extraNow.p.name}` : `More, ${more.length} products`} onClick={() => setOpen((x) => !x)}>
              {extraNow ? <ProductMark p={extraNow.p} /> : (
                <span className="px-grid" aria-hidden="true"><svg viewBox="0 0 20 20"><circle cx="6" cy="6" r="2" /><circle cx="14" cy="6" r="2" /><circle cx="6" cy="14" r="2" /><circle cx="14" cy="14" r="2" /></svg></span>
              )}
              <Label name={extraNow ? extraNow.p.name : "More"} job={extraNow ? extraNow.job : `${more.length} products`} />
              <svg className="px-chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
            </button>
            <ul id="px-menu" className="px-menu" hidden={!open}>
              {more.map(({ id, p, job }, n) => (
                <li key={id}>
                  <button type="button" id={`px-tab-${id}`} aria-current={extraNow?.id === id ? "true" : undefined}
                    onClick={() => { pick(MAIN_PRODUCTS + n); setOpen(false); moreButton.current?.focus({ preventScroll: true }); }}>
                    <ProductMark p={p} />
                    <Label name={p.name} job={job} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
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
                <p {...cue(`in@${STEP - 0.4}`)}><b>{now.p.name}{now.p.status !== "Live" && <span className="px-tag">{now.p.status}</span>}</b></p>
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
                      <b>{x.name}</b><small>{x.text}</small>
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

/** A product's name, with what it is for underneath. */
function Label({ name, job }: { name: string; job: string }) {
  return <span className="px-label"><b>{name}</b> <small>{job}</small></span>;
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
