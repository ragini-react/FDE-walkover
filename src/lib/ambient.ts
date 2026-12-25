/**
 * Runs a quiet background drawing (footer orbits, closing lines) on one clock.
 * Several stacked canvases can share the clock, so dots can pass behind and in front of text.
 * Pauses off-screen and resumes in place; draws one still frame for reduced motion.
 */
import { AMBER, LEAF, type C, type RGB } from "./film";

export type Frame = { w: number; h: number; /** Seconds of running time. */ t: number; /** The canvas's CSS text colour, so drawings follow light and dark mode. */ ink: RGB };

/** The few accent colours dots may take, besides the text colour. */
export const ACCENTS: RGB[] = [AMBER, LEAF, [77, 141, 255]];

const STILL = 7;

export function ambient(layers: HTMLCanvasElement[], draw: (ctx: C[], f: Frame) => void) {
  const found = layers.map((l) => l.getContext("2d"));
  if (!found.length || found.some((c) => !c)) return () => {};
  const ctx = found as C[], first = layers[0];
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scheme = window.matchMedia("(prefers-color-scheme: dark)");
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const f: Frame = { w: 0, h: 0, t: STILL, ink: [24, 25, 29] };
  let raf = 0, last = 0, visible = false;

  // The colour may be oklch, so let a 1px canvas turn it into r, g, b.
  const readInk = () => {
    if (!probe) return;
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = getComputedStyle(first).color;
    probe.fillRect(0, 0, 1, 1);
    const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
    f.ink = [r, g, b];
  };
  const paint = () => {
    for (const c of ctx) c.clearRect(0, 0, f.w, f.h);
    if (f.w > 0 && f.h > 0) draw(ctx, f);
  };
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    f.w = first.clientWidth; f.h = first.clientHeight;
    layers.forEach((l, i) => { l.width = Math.round(f.w * dpr); l.height = Math.round(f.h * dpr); ctx[i].setTransform(dpr, 0, 0, dpr, 0, 0); });
    paint();
  };
  const loop = (now: number) => {
    f.t += Math.min(0.05, (now - last) / 1000); last = now;
    paint();
    raf = requestAnimationFrame(loop);
  };
  const sync = () => {
    const run = visible && !still.matches;
    if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  const onScheme = () => { readInk(); paint(); };

  readInk();
  const ro = new ResizeObserver(resize);
  ro.observe(first);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
  io.observe(first);
  still.addEventListener("change", sync);
  scheme.addEventListener("change", onScheme);
  return () => {
    cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
    still.removeEventListener("change", sync); scheme.removeEventListener("change", onScheme);
  };
}
