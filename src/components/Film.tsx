"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { FilmStep } from "@/lib/film";
import { useAutoplay } from "@/lib/useAutoplay";
import { Icon, type IconName } from "./Icon";

/**
 * Player for the canvas films. It owns the clock, the pause button and the row of steps;
 * the film itself is a pure `draw(ctx, width, height, seconds, font)`.
 * Plays on a loop while on screen. Reduced-motion visitors get a still of each step;
 * without JavaScript the stage is hidden and the list of steps remains.
 * `draw`, `marks` and `onFrame` must be stable (module-level or memoised).
 */
type Props = {
  draw: (c: CanvasRenderingContext2D, w: number, h: number, t: number, font: string) => void;
  total: number;
  marks: FilmStep[];
  steps: { name: string; icon: IconName }[];
  /** Called with the time of every painted frame, for captions and counters. */
  onFrame?: (t: number) => void;
  /** What happens in the film, for screen readers. */
  describe: string;
  className?: string;
  /** Laid over the picture. Decorative: hide it from screen readers. */
  children: ReactNode;
};

export function Film({ draw, total, marks, steps, onFrame, describe, className = "", children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const last = marks.length - 1;
  const time = useRef(marks[last].still);
  const { enabled, playing } = useAutoplay(root, 0.2);
  const [step, setStep] = useState(last);
  const [paused, setPaused] = useState(false);

  /** Show the film at the current time: picture, overlay and progress. */
  const paint = useCallback(() => {
    const el = canvas.current, ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const t = time.current, w = el.clientWidth, h = el.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!w || !h) return;
    const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (el.width !== pw || el.height !== ph) { el.width = pw; el.height = ph; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(ctx, w, h, t, getComputedStyle(el).fontFamily);
    const at = marks.findLastIndex((s) => t >= s.start);
    bars.current.forEach((b, i) => { if (b) b.style.transform = `scaleX(${i === at ? Math.min(1, (t - marks[i].start) / marks[i].length) : 0})`; });
    setStep(at);
    onFrame?.(t);
  }, [draw, marks, onFrame]);

  // Start from the beginning once motion is allowed.
  useEffect(() => { if (enabled) { time.current = 0; paint(); } }, [enabled, paint]);

  useEffect(() => {
    if (!enabled || !playing || paused) return;
    let id = 0, before = performance.now();
    const tick = (now: number) => {
      // A long gap (a stalled tab) must not skip part of the story.
      time.current = (time.current + Math.min(0.05, Math.max(0, now - before) / 1000)) % total;
      before = now;
      paint();
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [enabled, playing, paused, paint, total]);

  // Repaint stills when the stage changes size or the web font arrives.
  useEffect(() => {
    paint();
    document.fonts?.ready.then(paint);
    if (!canvas.current || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(paint);
    ro.observe(canvas.current);
    return () => ro.disconnect();
  }, [paint]);

  const go = (i: number) => {
    time.current = enabled && !paused ? marks[i].start : marks[i].still;
    paint();
  };

  return (
    <div data-reveal>
      <noscript><style>{".film-stage{display:none}"}</style></noscript>
      <div ref={root} className={`film ${className}`}>
        <div className="film-stage">
          <canvas ref={canvas} className="film-canvas" aria-hidden="true" />
          {children}
          {enabled && (
            <button type="button" className="film-play" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play the animation" : "Pause the animation"}>
              <svg viewBox="0 0 16 16" aria-hidden="true">{paused ? <path className="fill" d="M5.5 3.5l7 4.5-7 4.5z" /> : <path d="M5.5 4v8M10.5 4v8" />}</svg>
            </button>
          )}
        </div>
        <p className="sr-only">{describe}</p>
        <ol className="film-rail">
          {steps.map((s, i) => (
            <li key={s.name}>
              <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined}>
                <Icon name={s.icon} size={18} />
                <span>{s.name}</span>
                <span className="film-prog" aria-hidden="true"><i ref={(e) => { bars.current[i] = e; }} /></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
