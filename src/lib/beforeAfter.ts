/**
 * The "Before and after" film, drawn on a canvas.
 *
 * One thread of work is the whole story. By hand, a person drags a job along it through a
 * tangle of steps while the clock runs, and the result is average. MisterMake takes over:
 * the pale stage turns dark, the same thread snaps straight, and AI runs the same five
 * steps. Then both halves are shown side by side, row by row.
 *
 * Like workEngine, every frame is a pure function of time.
 * Amber = by hand, white = AI at work, green = done well.
 */
import { site } from "@/config/site";
import { AMBER, both, box, clamp, css, drawHub, glow, GREEN, INK, inn, LEAF, mark, mix, mixRGB, out, PAPER, pill, rnd, seg, TAU, text, WHITE, type C, type FilmStep, type Pt, type RGB } from "./film";

/** Seconds: by hand, handed over, results. The loop is the same length as the version it replaced. */
const BY_HAND = 7, HANDED = 8.9, RESULTS = 8.45;
export const TOTAL = BY_HAND + HANDED + RESULTS;
const T1 = BY_HAND, T2 = BY_HAND + HANDED;
export const STEPS: FilmStep[] = [
  { start: 0, length: BY_HAND, still: 6.8 },
  { start: T1, length: HANDED, still: T1 + 6 },
  { start: T2, length: RESULTS, still: T2 + 5.5 },
];
/** Moments within the handover. */
const WIPE = 1.35, SNAP = 1.65, RUN = 2.6;
/** Which caption goes with time t (see BeforeAfter). */
export const captionAt = (t: number) => (t < T1 ? 0 : t < T1 + WIPE + 0.3 ? 1 : t < T2 + 0.35 ? 2 : t < TOTAL - 0.5 ? 3 : 0);

const PALE: RGB = [236, 233, 225], RUST: RGB = [196, 104, 22], STICKY: RGB = [250, 220, 120];

/* ---------- the thread ---------- */
const JOBS = ["Read it", "Type it in", "Check it", "Chase it", "Send it"];
/** Bends of the tangle, on the wide stage. The steps sit at AT. */
const BENDS: [number, number][] = [
  [-480, 40], [-330, -92], [-205, -20], [-262, 118], [-400, 70], [-300, -5], [-150, 138], [-20, 62], [-90, -62], [-205, -96], [-120, 20], [15, -108], [112, 0],
  [-8, 158], [-62, 40], [60, 8], [150, 142], [262, 62], [180, -82], [86, -30], [205, 48], [300, -58], [385, -30], [352, 96], [440, 40],
];
const AT = [1, 6, 11, 16, 21], END = BENDS.length - 1;
const STEP_TILT = [-0.09, 0.07, 0.06, -0.08, 0.09];

const lay = (narrow: boolean) => {
  // Narrow stages run top to bottom instead of left to right.
  const tangle = BENDS.map(([x, y]): Pt => (narrow ? { x: y * 0.98, y: x * 0.4 } : { x, y }));
  const stops = narrow ? [-200, -140, -76, -12, 52, 116, 172] : [-480, -320, -160, 0, 160, 320, 440];
  const anchors = [0, ...AT, END];
  const straight = BENDS.map((_, i): Pt => {
    const n = Math.min(anchors.length - 2, anchors.findLastIndex((a) => i >= a)), v = mix(stops[n], stops[n + 1], (i - anchors[n]) / (anchors[n + 1] - anchors[n]));
    return narrow ? { x: 56, y: v } : { x: v, y: 84 };
  });
  return {
    narrow, tangle, straight,
    chip: narrow ? { w: 118, h: 36, f: 14.5 } : { w: 138, h: 46, f: 17.5 },
    queue: narrow ? { x: -18, y: -196 } : { x: -534, y: 60 },
    doc: narrow ? { x: 48, y: 222, w: 66, h: 84 } : { x: 510, y: 46, w: 112, h: 146 },
    verdict: narrow ? { x: -66, y: 226 } : { x: 510, y: 148 },
    clock: narrow ? { x: 158, y: -160, r: 28 } : { x: 505, y: -140, r: 46 },
    hub: narrow ? { x: -118, y: -12, s: 29 } : { x: 0, y: -88, s: 48 },
    rest: narrow ? { x: -156, y: 112 } : { x: -528, y: 222 },
    notes: (narrow ? [[22, -98], [16, -28], [52, 94]] : [[-400, 172], [-62, -172], [312, 188]]) as [number, number][],
  };
};
type Layout = ReturnType<typeof lay>;
const wide = lay(false), slim = lay(true);

/** A point on the thread: s from 0 to END, k from tangled (0) to straight (1; a little over = the snap). */
function on(L: Layout, s: number, k: number): Pt {
  const i = clamp(Math.floor(s), 0, END - 1), u = clamp(s - i), P = L.tangle, p = (n: number) => P[clamp(n, 0, END)];
  const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
  const cr = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
  const q = L.straight[i], r = L.straight[i + 1];
  return { x: mix(cr(a.x, b.x, c.x, d.x), mix(q.x, r.x, u), k), y: mix(cr(a.y, b.y, c.y, d.y), mix(q.y, r.y, u), k) };
}
function thread(c: C, L: Layout, from: number, to: number, k: number) {
  c.beginPath();
  const n = Math.max(2, Math.ceil((to - from) * 20));
  for (let j = 0; j <= n; j++) { const q = on(L, mix(from, to, j / n), k); if (j) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); }
  c.stroke();
}
/** Pulled tight like a string: overshoots, then settles. */
const snap = (u: number) => (u <= 0 ? 0 : 1 - Math.exp(-5.2 * u) * Math.cos(11 * u));

/** How far along the person has got by hand: stuck at every step. */
function trudge(t: number) {
  const marks = [0, ...AT, END];
  for (let n = 1; n < marks.length; n++) { const s = 0.35 + (n - 1) * 0.98; if (t < s + 0.98) return mix(marks[n - 1], marks[n], both(seg(t, s, 0.7))); }
  return END;
}
const reached = (n: number) => 0.35 + n * 0.98 + 0.7;

/* ---------- pieces ---------- */
function person(c: C, x: number, y: number, s: number, col: string) {
  c.fillStyle = col; c.beginPath(); c.arc(x, y - s * 0.52, s * 0.36, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(x - s * 0.62, y + s * 0.62); c.bezierCurveTo(x - s * 0.62, y - s * 0.22, x + s * 0.62, y - s * 0.22, x + s * 0.62, y + s * 0.62); c.closePath(); c.fill();
}
function star(c: C, x: number, y: number, r: number, col: string) {
  c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * TAU) / 10, q = i % 2 ? r * 0.44 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  c.closePath(); c.lineJoin = "round"; c.lineWidth = r * 0.22; c.strokeStyle = c.fillStyle = col; c.fill(); c.stroke();
}
function paper(c: C, x: number, y: number, w: number, h: number, r: number, col: RGB, dot: RGB) {
  c.save(); c.translate(x, y); c.rotate(r);
  box(c, -w / 2, -h / 2 + 2.5, w, h, h * 0.16); c.fillStyle = "rgba(0,0,0,.2)"; c.fill();
  box(c, -w / 2, -h / 2, w, h, h * 0.16); c.fillStyle = css(col); c.fill(); c.strokeStyle = "rgba(24,25,29,.22)"; c.lineWidth = 1; c.stroke();
  c.fillStyle = css(dot); c.beginPath(); c.arc(-w * 0.32, -h * 0.18, h * 0.1, 0, TAU); c.fill();
  c.fillStyle = "rgba(24,25,29,.4)"; c.fillRect(-w * 0.18, -h * 0.22, w * 0.5, h * 0.08);
  c.fillStyle = "rgba(24,25,29,.2)"; c.fillRect(-w * 0.38, h * 0.08, w * 0.74, h * 0.07); c.fillRect(-w * 0.38, h * 0.26, w * 0.5, h * 0.07);
  c.restore();
}
/** The finished work. good 0 = crooked, patchy, 3 stars; 1 = crisp, 5 stars. */
function result(c: C, x: number, y: number, w: number, h: number, good: number) {
  c.save(); c.translate(x, y); c.rotate(0.09 * (1 - good));
  box(c, -w / 2, -h / 2 + 4, w, h, w * 0.1); c.fillStyle = "rgba(0,0,0,.22)"; c.fill();
  box(c, -w / 2, -h / 2, w, h, w * 0.1); c.fillStyle = css(mixRGB([214, 209, 196], WHITE, good)); c.fill();
  c.fillStyle = css(mixRGB([150, 144, 130], INK, good)); c.fillRect(-w * 0.36, -h * 0.37, w * 0.42, h * 0.055);
  [0.7, 0.58, 0.68, 0.4].forEach((len, i) => {
    c.save(); c.rotate((rnd(i, 3) - 0.5) * 0.14 * (1 - good)); c.fillStyle = `rgba(24,25,29,${mix(0.17, 0.24, good)})`;
    c.fillRect(-w * 0.36, -h * 0.22 + i * h * 0.105, w * len, h * 0.035); c.restore();
  });
  if (good < 0.5) { c.strokeStyle = css(RUST, 0.85 * (1 - good * 2)); c.lineWidth = w * 0.025; c.beginPath(); c.ellipse(w * 0.1, -h * 0.11, w * 0.2, h * 0.055, -0.1, 0, TAU); c.stroke(); }
  for (let i = 0; i < 5; i++) {
    const lit = i < 3 ? 1 : good;
    star(c, (i - 2) * w * 0.165, h * 0.33, w * 0.062, lit > 0.5 ? css(mixRGB(AMBER, LEAF, good)) : "rgba(24,25,29,.16)");
  }
  c.restore();
}
/** full = share of the day used up. */
function clock(c: C, x: number, y: number, r: number, full: number, hand: number, face: RGB, line: RGB, fill: RGB) {
  c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = css(face); c.fill();
  if (full > 0.002) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r * 0.86, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(0.9999, full)); c.closePath(); c.fillStyle = css(fill, 0.85); c.fill(); }
  c.lineCap = "round"; c.strokeStyle = css(line); c.lineWidth = r * 0.085; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  [[hand, 0.64], [-Math.PI / 2 + TAU * full, 0.42]].forEach(([a, l]) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * l, y + Math.sin(a) * r * l); c.stroke(); });
}
function cup(c: C, x: number, y: number, s: number, t: number, col: string) {
  c.strokeStyle = col; c.fillStyle = col; c.lineWidth = s * 0.14; c.lineCap = "round";
  c.beginPath(); c.roundRect(x - s * 0.5, y - s * 0.3, s, s * 0.8, [s * 0.08, s * 0.08, s * 0.36, s * 0.36]); c.fill();
  c.beginPath(); c.arc(x + s * 0.55, y + s * 0.02, s * 0.22, -Math.PI / 2, Math.PI / 2); c.stroke();
  for (const d of [-0.2, 0.2]) { c.beginPath(); for (let i = 0; i <= 8; i++) c.lineTo(x + s * (d + 0.07 * Math.sin(i * 0.9 + t * 4)), y - s * (0.48 + i * 0.055)); c.stroke(); }
}

/* ---------- scenes ---------- */
/** By hand and handed over share one picture: the same thread, steps and result, transformed. dark = coloured for the dark stage. */
function work(c: C, font: string, L: Layout, t: number, fade: number, f: (n: number) => number, dark: 0 | 1) {
  const l = t - T1, n = L.narrow, k = snap(l - SNAP), base = fade;
  c.globalAlpha = base;
  const pop = (at: number, len = 0.35) => out(seg(t, at, len));

  // Thread: a faint guide, then the trail left by all that running around
  const gone = trudge(t);
  c.lineCap = c.lineJoin = "round";
  c.strokeStyle = css(mixRGB(INK, WHITE, dark), 0.13); c.lineWidth = n ? 2 : 2.5; c.globalAlpha = base * pop(0, 0.5); thread(c, L, 0, END, k); c.globalAlpha = base;
  if (gone > 0) { c.strokeStyle = css(mixRGB(RUST, WHITE, dark), mix(0.9, 0.55, dark)); c.lineWidth = n ? 3 : 4; thread(c, L, 0, gone, k); }

  // Waiting work: grows while it is done by hand, then is swallowed by MisterMake
  const Q = L.queue, qs = n ? 46 : 74;
  for (let i = 0; i < 9; i++) {
    const a = pop(0.1 + i * 0.62, 0.3), g = inn(seg(l, 0.55 + (8 - i) * 0.06, 0.5)); if (a <= 0 || g >= 1) continue;
    const y = Q.y - i * (n ? 6 : 17) + (n ? 20 : 66);
    c.globalAlpha = base * a;
    paper(c, mix(Q.x, L.hub.x, g), mix(y, L.hub.y, g) - (1 - a) * 40 - Math.sin(g * Math.PI) * 60, mix(qs, 12, g), mix(qs * 0.62, 8, g), (rnd(i, 2) - 0.5) * 0.4 + g * 3, mixRGB(PAPER, WHITE, 0.8), AMBER);
  }
  c.globalAlpha = base;

  // AI reaching every step
  const run = l - RUN;
  if (l > SNAP + 0.4) JOBS.forEach((_, i) => {
    const a = out(seg(l, SNAP + 0.5 + i * 0.13, 0.3)), q = on(L, AT[i], k), e = n ? { x: q.x - L.chip.w / 2, y: q.y } : { x: q.x, y: q.y - L.chip.h / 2 };
    c.strokeStyle = `rgba(255,255,255,${0.32 * a})`; c.lineWidth = 1.6; c.beginPath(); c.moveTo(L.hub.x, L.hub.y); c.lineTo(mix(L.hub.x, e.x, a), mix(L.hub.y, e.y, a)); c.stroke();
    for (let z = 0; z < 2; z++) { const u = (t * 1.5 + i * 0.23 + z / 2) % 1; if (a === 1) { c.fillStyle = `rgba(255,255,255,${Math.sin(u * Math.PI)})`; c.beginPath(); c.arc(mix(L.hub.x, e.x, u), mix(L.hub.y, e.y, u), n ? 2 : 2.8, 0, TAU); c.fill(); } }
  });

  // Jobs streaming down the straight thread
  if (run > -0.3) for (let j = 0; j < 16; j++) {
    const raw = run * 0.36 - j / 16 + 0.12; if (raw < 0) continue;
    const u = raw % 1, a = on(L, 0, 1), b = on(L, END, 1), x = mix(a.x, b.x, u), y = mix(a.y, b.y, u);
    const first = n ? (y > -140 ? 1 : 0) : seg(x, -330, 20), last = n ? (y > 116 ? 1 : 0) : seg(x, 310, 20), col = mixRGB(mixRGB(AMBER, WHITE, first), GREEN, last), w = n ? 15 : 27, h = n ? 11 : 18;
    const g = n ? c.createLinearGradient(x, y - 30, x, y) : c.createLinearGradient(x - 46, y, x, y); g.addColorStop(0, css(col, 0)); g.addColorStop(1, css(col, 0.5));
    c.globalAlpha = base * clamp(Math.min(u, 1 - u) * 24); c.fillStyle = g; if (n) c.fillRect(x - w / 2, y - 30, w, 30); else c.fillRect(x - 46, y - h / 2, 46, h);
    box(c, x - w / 2, y - h / 2, w, h, 4); c.fillStyle = css(col); c.fill();
  }
  c.globalAlpha = base;

  // The five steps: the same ones, tidied up
  JOBS.forEach((name, i) => {
    const q = on(L, AT[i], k), a = pop(0.05 + i * 0.07), did = out(seg(l, SNAP + 0.75 + i * 0.13, 0.3)), { w, h } = L.chip;
    const stuck = clamp(1 - Math.abs(t - reached(i) - 0.12) / 0.3), bump = 1 + did * (1 - seg(l, SNAP + 1.05 + i * 0.13, 0.3)) * 0.1;
    c.save(); c.globalAlpha = base * a; c.translate(q.x + Math.sin(t * 42) * stuck * 2.2, q.y); c.rotate(STEP_TILT[i] * (1 - Math.min(1, k))); c.scale(bump, bump);
    box(c, -w / 2, -h / 2 + 3, w, h, 13); c.fillStyle = "rgba(0,0,0,.18)"; c.fill();
    box(c, -w / 2, -h / 2, w, h, 13); c.fillStyle = "#fff"; c.fill();
    if (stuck > 0) { c.strokeStyle = css(RUST, stuck); c.lineWidth = 2.5; c.stroke(); }
    text(c, font, name, -w / 2 + h * 0.36, 1, L.chip.f, css(INK), 600);
    const ix = w / 2 - h * 0.46, r = h * 0.23;
    if (did > 0) { c.beginPath(); c.arc(ix, 0, r * did, 0, TAU); c.fillStyle = css(LEAF); c.fill(); mark(c, ix, 0, r * did, true, "#fff"); }
    else person(c, ix, 0, r * 1.15, css(RUST, t > reached(i) ? 0.9 : 0.28));
    c.restore();
  });

  // Mistakes and hold-ups along the way
  ["Wrong total?", "Which file?", "No reply yet"].forEach((s, i) => {
    const a = pop(1.9 + i * 1.25, 0.3) * (1 - seg(l, 0.9 + i * 0.12, 0.3)); if (a <= 0) return;
    const [x, y] = L.notes[i], size = f(n ? 12.5 : 16.5); c.save(); c.globalAlpha = base * a; c.translate(x, y); c.rotate([-0.07, 0.05, -0.05][i]); c.scale(0.6 + 0.4 * a, 0.6 + 0.4 * a);
    c.font = `600 ${size}px ${font}`; const w = c.measureText(s).width + size * 1.7, h = size * 2.3;
    c.fillStyle = "rgba(0,0,0,.14)"; c.fillRect(-w / 2 + 1, -h / 2 + 4, w, h); c.fillStyle = css(STICKY); c.fillRect(-w / 2, -h / 2, w, h);
    text(c, font, s, 0, 1, size, css(INK), 600, "center"); c.restore();
  });

  // The clock: a whole day gone, then barely any of it
  const used = l < SNAP ? seg(t, 0.2, reached(5) - 0.2) : mix(1, 0.06, both(seg(l, SNAP, 0.8))), K = L.clock;
  clock(c, K.x, K.y, K.r, used, l < SNAP ? t * 5.2 : t * 0.5, mixRGB(WHITE, [40, 42, 48], dark), mixRGB(INK, WHITE, dark), mixRGB(AMBER, GREEN, dark));

  // The result
  const D = L.doc, here = out(seg(t, reached(5) - 0.05, 0.35)), good = both(seg(l, SNAP + 0.9, 0.5));
  if (here > 0) {
    if (good > 0) glow(c, D.x, D.y, D.h * 1.15, GREEN, 0.3 * good);
    const pile = run > 1.2 ? Math.min(3, Math.floor((run - 1.2) / 0.9) + 1) : 0;
    for (let i = pile; i > 0; i--) { c.globalAlpha = base * (0.75 - i * 0.17); result(c, D.x + i * (n ? 6 : 8), D.y - i * (n ? 6 : 9), D.w, D.h, 1); }
    c.globalAlpha = base * here; const s = 0.7 + 0.3 * here; result(c, D.x, D.y, D.w * s, D.h * s, good);
    const v = L.verdict, a = out(seg(t, reached(5) + 0.2, 0.3)), size = f(n ? 13 : 16.5);
    c.globalAlpha = base * a * (1 - good); pill(c, font, "Late. Just OK.", v.x, v.y, size, css(RUST), "#fff");
    c.globalAlpha = base * good; pill(c, font, "Done right", v.x, v.y, size, css(GREEN), "rgb(8,38,22)", true);
    c.globalAlpha = base;
  }

  // You: running around, then free
  const from = on(L, gone, 0), off = both(seg(l, 0.35, 0.9)), ps = n ? 17 : 27;
  // Stand on the thread, or on top of a step when stopped at one.
  const near = Math.max(...AT.map((a) => clamp(1.3 - Math.abs(gone - a) * 1.6))), lift = mix(n ? 18 : 30, n ? 32 : 46, both(near));
  const hop = t < reached(5) && gone % 1 > 0.02 ? Math.abs(Math.sin(t * 13)) * 4 : 0;
  const px = mix(from.x, L.rest.x, off), py = mix(from.y - lift, L.rest.y, off) - hop, tone = css(mixRGB(INK, WHITE, dark));
  c.globalAlpha = base * pop(0.2);
  if (off < 0.1 && t < reached(5) - 0.15) { c.beginPath(); c.arc(px, py, ps * 1.12, 0, TAU); c.fillStyle = css(PALE); c.fill(); }
  person(c, px, py, ps, tone);
  if (off < 1 && t < reached(5)) paper(c, px + ps * 0.95, py + ps * 0.25, ps * 1.15, ps * 0.8, 0.12 * Math.sin(t * 13), WHITE, AMBER);
  const free = out(seg(l, SNAP + 0.3, 0.4));
  if (free > 0) { c.globalAlpha = base * free; cup(c, px + ps * 1.5, py + ps * 0.12, ps * 0.62, t, tone); text(c, font, "You", px + ps * 2.35, py + ps * 0.15, f(n ? 13 : 17), tone, 600); }
  c.globalAlpha = base;

  // MisterMake
  const inK = out(seg(l, 0.05, 0.45)), H = L.hub;
  if (inK > 0) {
    drawHub(c, font, { x: H.x, y: H.y - (1 - inK) * 120, s: H.s * inK + Math.sin(t * 22) * 1.5 * (l < SNAP ? 1 : 0) }, t, l < SNAP ? 0.7 : 0, 1 - dark);
    c.globalAlpha = base * inK; pill(c, font, site.brand, H.x, n ? H.y - H.s * 2.15 : H.y - H.s * 2.1, f(n ? 13 : 17), css(mixRGB(INK, WHITE, dark)), css(mixRGB(WHITE, INK, dark))); c.globalAlpha = base;
  }
}

/** Side by side, one row at a time. */
function compare(c: C, font: string, L: Layout, l: number, fade: number, f: (n: number) => number) {
  const n = L.narrow, cx = n ? 103 : 320, rows = n ? [-150, -44, 62, 168] : [-128, -26, 76, 178], end = 1 - seg(l, RESULTS - 0.5, 0.3);
  const a = (row: number, side: number, i = 0, len = 0.35) => out(seg(l, 0.75 + row * 0.6 + side * 0.32 + i * 0.05, len));
  const put = (alpha: number) => { c.globalAlpha = fade * end * alpha; };
  const good = css(GREEN), faint = (side: number) => (side ? "rgba(255,255,255,.14)" : "rgba(24,25,29,.13)");
  ["Time", "Manual work", "Workflow", "Result"].forEach((name, r) => {
    put(out(seg(l, 0.65 + r * 0.6, 0.3))); pill(c, font, name, 0, rows[r] - (n ? 36 : 0), f(n ? 13 : 17), "#fff", css(INK));
  });
  for (const side of [0, 1]) {
    const x0 = side ? cx : -cx;
    // Time: a whole week, or one day with the rest free
    const bw = n ? 29 : 58, gap = n ? 5 : 11;
    ["Mon", "Tue", "Wed", "Thu", "Fri"].forEach((d, i) => {
      const x = x0 + (i - 2) * (bw + gap), y = rows[0], used = !side || !i, k = a(0, side, i * 2); put(k);
      const h = (n ? 31 : 56) * (0.6 + 0.4 * k); box(c, x - bw / 2, y - h / 2, bw, h, n ? 7 : 12);
      if (used) { c.fillStyle = side ? good : css(AMBER); c.fill(); } else { c.strokeStyle = "rgba(255,255,255,.26)"; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.stroke(); c.setLineDash([]); }
      if (used && side) mark(c, x, y, n ? 12 : 21, true, "rgb(8,38,22)");
      else text(c, font, n ? d[0] : d, x, y + 1, f(n ? 12.5 : 16), used ? css(INK) : "rgba(255,255,255,.5)", 600, "center");
    });
    // Manual work: everybody, or one person signing off
    for (let i = 0; i < 8; i++) { put(a(1, side, i)); person(c, x0 + (i - 3.5) * (n ? 21 : 43), rows[1], n ? 14 : 28, !side ? css(RUST) : i ? faint(1) : good); }
    // Workflow: the tangle, or a straight line
    const k = a(2, side, 0, 0.8), sx = n ? 0.172 : 0.36, sy = n ? 0.17 : 0.25;
    put(k > 0 ? 1 : 0); c.save(); c.translate(x0 + 20 * sx, rows[2] - (side ? 84 : 25) * sy); c.lineCap = c.lineJoin = "round"; c.strokeStyle = side ? good : css(RUST); c.lineWidth = n ? 2 : 3.2;
    c.beginPath(); for (let j = 0; j <= 480 * k; j++) { const q = on(wide, (j / 480) * END, side); c.lineTo(q.x * sx, q.y * sy); } c.stroke();
    if (side && k === 1) for (let j = 0; j < 5; j++) { const u = (l * 0.36 + j / 5) % 1; c.fillStyle = `rgba(255,255,255,${clamp(Math.min(u, 1 - u) * 10)})`; box(c, mix(-480, 440, u) * sx - (n ? 5 : 9), 84 * sy - (n ? 4 : 6), n ? 10 : 18, n ? 8 : 12, 3); c.fill(); }
    if (!side) { const q = on(wide, trudge((l * 1) % 6.2), 0); put(k === 1 ? 1 : 0); c.fillStyle = css(INK); c.beginPath(); c.arc(q.x * sx, q.y * sy, n ? 3.5 : 6, 0, TAU); c.fill(); }
    c.restore();
    // Result: average, or excellent
    for (let i = 0; i < 5; i++) {
      const s = a(3, side, i * 2); put(s); const lit = side || i < 3;
      star(c, x0 + (i - 2) * (n ? 32 : 64), rows[3], (n ? 11 : 22) * (0.4 + 0.6 * s) * (1 + (side ? Math.sin(s * Math.PI) * 0.35 : 0)), lit ? (side ? good : css(AMBER)) : faint(side));
    }
  }
  c.globalAlpha = 1;
}

/** Draw the whole stage at time t (seconds). `font` is the page's sans family. */
export function draw(c: C, W: number, H: number, t: number, font: string) {
  const narrow = W < 860, L = narrow ? slim : wide;
  const s = Math.min(W / (narrow ? 412 : 1190), H / (narrow ? 580 : 604)), oy = H / 2 + (narrow ? 14 : 8) * s;
  const f = (size: number) => size / Math.min(1, Math.max(0.72, s)); // keep labels readable when scaled down
  const l = t - T1, r = t - T2;
  c.clearRect(0, 0, W, H);

  // The pale "by hand" stage. MisterMake opens the dark one; the comparison is half and half; then it is pale again.
  const cx = W / 2 + L.hub.x * s, cy = oy + L.hub.y * s, open = both(seg(l, WIPE, 0.9)) * Math.hypot(W, H);
  const edge = r < 0 ? 0 : r < 1 ? both(seg(r, 0, 0.8)) * (W / 2) : mix(W / 2, W, both(seg(r, RESULTS - 0.5, 0.5)));
  c.fillStyle = css(PALE); c.beginPath();
  if (r < 0) { c.rect(0, 0, W, H); if (open > 0) c.arc(cx, cy, open, 0, TAU, true); } else c.rect(0, 0, edge, H);
  c.fill();
  if (open > 0 && r < 0) { c.strokeStyle = `rgba(255,255,255,${0.9 * (1 - seg(l, WIPE + 0.5, 0.4))})`; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy, open, 0, TAU); c.stroke(); }
  if (r > 0) { const g = c.createRadialGradient(W * 0.75, H * 0.55, 0, W * 0.75, H * 0.55, W * 0.3); g.addColorStop(0, css(GREEN, 0.15 * seg(r, 1, 1) * (1 - seg(r, RESULTS - 0.5, 0.3)))); g.addColorStop(1, css(GREEN, 0)); c.fillStyle = g; c.fillRect(edge, 0, W - edge, H); }

  c.save(); c.translate(W / 2, oy); c.scale(s, s);
  if (r < 0.4) {
    const fade = 1 - seg(r, 0, 0.35), done = open >= Math.hypot(W, H);
    // While the dark stage opens, draw each side of its edge in its own colours.
    if (!done) { c.save(); if (open > 0) { c.beginPath(); c.rect(-W / s, -H / s, (2 * W) / s, (2 * H) / s); c.arc(L.hub.x, L.hub.y, open / s, 0, TAU, true); c.clip(); } work(c, font, L, t, fade, f, 0); c.restore(); }
    if (open > 0) { c.save(); if (!done) { c.beginPath(); c.arc(L.hub.x, L.hub.y, open / s, 0, TAU); c.clip(); } work(c, font, L, t, fade, f, 1); c.restore(); }
  }
  if (r > 0) compare(c, font, L, r, 1, f);
  c.restore();
}
