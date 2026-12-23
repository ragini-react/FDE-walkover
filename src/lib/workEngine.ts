/**
 * The "What we solve" film, drawn on a canvas.
 *
 * One pile of 60 jobs is followed all the way through: it piles up, AI pulls it in and
 * writes a card for each job, solves one, tests everything, turns it into a report, and
 * then every workflow runs at once. The tiles are never swapped out: the same 60 change
 * shape from scene to scene, so the eye can follow the work.
 *
 * Every frame is a pure function of time, `draw(ctx, width, height, t)`, so the film can
 * be paused, jumped to any step, or shown as a single still.
 *
 * Colour carries meaning: amber = waiting, white = AI is on it, green = done.
 */
import { AMBER, both, box, CELL, clamp, css, drawHub, glow, GREEN, INK, inn, LEAF, mark, mix, mixRGB, out, PAPER, pill, RED, rnd, seg, TAU, text, WHITE, type C, type Pt, type RGB } from "./film";

const N = 60;

/** Scene lengths in seconds. The last two scenes are one step ("Everything") in the rail. */
const DUR = [3.8, 4.9, 4.9, 4.7, 4.6, 3.6, 5];
const START = DUR.map((_, i) => DUR.slice(0, i).reduce((a, b) => a + b, 0));
export const TOTAL = DUR.reduce((a, b) => a + b, 0);

/** Each step in the rail: when it starts, how long it lasts, and the moment that sums it up as a still. */
export const STEPS = [0, 1, 2, 3, 4, 5].map((s) => ({
  start: START[s],
  length: s === 5 ? DUR[5] + DUR[6] : DUR[s],
  still: [3.6, START[1] + 4.6, START[2] + 4.6, START[3] + 4.3, START[4] + 4.3, START[6] + 3][s],
}));
export const stepAt = (t: number) => STEPS.findLastIndex((s) => t >= s.start);

/** Jobs finished by time t: a person working by hand, and AI. */
export function race(t: number) {
  const k = clamp((t - START[1] - 0.8) / (START[5] - START[1] - 1.4));
  const over = Math.max(0, t - START[5]);
  return { hand: Math.floor(t / 9), handBar: 0.004 + (t / TOTAL) * 0.05, ai: Math.round(k * N + over * over * 16), aiBar: k };
}

/** One job. det = paper detail, ok/bad = tick/cross, lab = message text, hero = opened as a full card. */
type Tile = { x: number; y: number; w: number; h: number; r: number; c: RGB; a: number; det: number; ok: number; bad: number; lab: number; hero: number };
const tile = (o: Partial<Tile>): Tile => ({ x: 0, y: 0, w: 10, h: 10, r: 0, c: PAPER, a: 1, det: 0, ok: 0, bad: 0, lab: 0, hero: 0, ...o });
const mixTile = (a: Tile, b: Tile, k: number): Tile => ({
  x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), w: mix(a.w, b.w, k), h: mix(a.h, b.h, k), r: mix(a.r, b.r, k), c: mixRGB(a.c, b.c, k), a: mix(a.a, b.a, k),
  det: mix(a.det, b.det, k), ok: mix(a.ok, b.ok, k), bad: mix(a.bad, b.bad, k), lab: mix(a.lab, b.lab, k), hero: mix(a.hero, b.hero, k),
});

/* ---------- layouts: one for wide stages, one for narrow. Origin is the middle of the stage. ---------- */
const LABELS = ["Checkout fails!", "Where is my order?", "Report due today", "Invoice #4471", "Any update??"];
const LAYERS = [5, 10, 14, 15, 15];
const BARS = [2, 3, 4, 4, 5, 6, 7, 8, 10, 11];
const FAILS = [27, 44];
const FLOWS = ["Orders", "Stock", "Reports", "Testing", "Billing", "Sales", "Support", "Hiring"];
const STOPS = ["New work", "Card", "Fix", "Test", "Report"];

type Node = Pt & { layer: number; parent: number };
type Layout = ReturnType<typeof build>;

function build(narrow: boolean) {
  // The pile: drop each job onto whatever is already below it. Named jobs (0-4) land last, on top.
  const [tw, th, spread, floor, reach] = narrow ? [56, 36, 74, 196, 190] : [86, 52, 200, 200, 540];
  const heights = new Array(60).fill(0);
  const pile: Tile[] = [];
  const spots = narrow ? [0, -112, 112, -98, 104] : [0, -205, 210, -385, 395];
  for (let k = 0; k < N; k++) {
    const i = N - 1 - k, named = i < LABELS.length;
    const w = named ? (narrow ? 156 : 196) : tw * mix(0.85, 1.1, rnd(i, 1)), h = named ? (narrow ? 34 : 46) : th;
    const bin = (v: number) => clamp(Math.floor(((v + reach) / (2 * reach)) * 60), 0, 59);
    const span = (v: number) => [bin(v - w * 0.3), bin(v + w * 0.3)] as const;
    const under = (v: number) => { const [a, b] = span(v); return Math.max(...heights.slice(a, b + 1)); };
    // Of a few places it could fall, take the one that keeps the pile a mound rather than towers.
    const tries = [0, 1, 2, 3, 4].map((n) => clamp((rnd(i, 20 + n) + rnd(i, 30 + n) + rnd(i, 40 + n) - 1.5) * spread * 1.7, -reach + w / 2, reach - w / 2));
    const score = (v: number) => under(v) + Math.abs(v) * (narrow ? 0.95 : 0.42);
    const x = named ? spots[i] : tries.reduce((a, b) => (score(b) < score(a) ? b : a));
    const [from, to] = span(x), base = under(x);
    for (let b = from; b <= to; b++) heights[b] = base + h * (named ? 1.05 : narrow ? 0.42 : 0.6);
    pile[i] = tile({ x, y: floor - base - h / 2, w, h, r: (rnd(i, 5) - 0.5) * (named ? 0.16 : 0.75), c: mixRGB([150, 147, 140], PAPER, named ? 1 : 0.25 + 0.5 * (k / N)), det: named ? 0 : 1, lab: named ? 1 : 0 });
  }

  // Cards: a tidy wall, with one card opened in front.
  const wall = Array.from({ length: N }, (_, i): Pt => narrow
    ? { x: -162.5 + (i % 6) * 65, y: -62 + Math.floor(i / 6) * 28 }
    : { x: -115 + (i % 10) * 70, y: -160 + Math.floor(i / 10) * 64 });

  // Solving: a tree of possible causes, explored all at once.
  const nodes: Node[] = [];
  let n = 1, prev = [0];
  LAYERS.forEach((size, layer) => {
    const row: number[] = [];
    for (let k = 0; k < size; k++) {
      const u = size === 1 ? 0 : (k / (size - 1)) * 2 - 1;
      const jit = (rnd(n, 6) - 0.5) * (narrow ? 12 : 26);
      nodes[n] = {
        layer, parent: prev[Math.min(prev.length - 1, Math.floor((k / size) * prev.length))],
        ...(narrow ? { x: u * (82 + layer * 24), y: 20 + layer * 41 + jit * 0.6 } : { x: 10 + layer * 124 + jit, y: u * (88 + layer * 25) }),
      };
      row.push(n++);
    }
    prev = row;
  });
  const leaf = N - (narrow ? 8 : 11);
  const path: number[] = [];
  for (let k = leaf; k; k = nodes[k].parent) path.unshift(k);

  // Tests: one cell each.
  const cols = narrow ? 6 : 12;
  const cells = Array.from({ length: N }, (_, i): Pt => narrow
    ? { x: -145 + (i % cols) * 58, y: -171 + Math.floor(i / cols) * 38 }
    : { x: -440 + (i % cols) * 80, y: -134 + Math.floor(i / cols) * 67 });

  // Report: the same tiles, stacked into bars on a page.
  const page = narrow ? { x: 0, y: 4, w: 356, h: 380 } : { x: 0, y: 0, w: 860, h: 372 };
  const bw = narrow ? 24 : 34, bh = narrow ? 13 : 17, px = narrow ? 31 : 43, py = narrow ? 15.5 : 20;
  const x0 = narrow ? -139.5 : -375, y0 = narrow ? 172 : 150;
  const bars: (Pt & { col: number; row: number })[] = [];
  BARS.forEach((count, col) => { for (let row = 0; row < count; row++) bars.push({ x: x0 + col * px, y: y0 - row * py, col, row }); });
  const tops = BARS.map((count, col): Pt => ({ x: x0 + col * px, y: y0 - (count - 1) * py - (narrow ? 15 : 20) }));

  return {
    narrow, pile, wall, nodes, leaf, path, cells, page, bars, tops, bw, bh,
    hub1: narrow ? { x: 0, y: -132 } : { x: -350, y: 0 },
    hub2: narrow ? { x: 0, y: -34 } : { x: -120, y: 0 },
    card: narrow ? { w: 62 - 6, h: 23 } : { w: 60, h: 50 },
    open: narrow ? { x: 0, y: 62, w: 300, h: 186 } : { x: 215, y: 0, w: 400, h: 248 },
    side: narrow ? { x: 0, y: -132, w: 214, h: 132.7 } : { x: -400, y: 0, w: 290, h: 179.8 },
    cell: narrow ? { w: 50, h: 31 } : { w: 68, h: 55 },
    loop: narrow ? { rx: 158, ry: 172 } : { rx: 470, ry: 158 },
    tip: narrow ? { rx: 160, ry: 178, across: 24 } : { rx: 500, ry: 176, across: 44 },
  };
}
const layouts = new Map<boolean, Layout>();
const layout = (narrow: boolean) => layouts.get(narrow) ?? layouts.set(narrow, build(narrow)).get(narrow)!;

/* ---------- where each job is, in each scene (l = seconds into the scene) ---------- */
const scanAt = (L: Layout, i: number) => 1.15 + ((L.narrow ? L.cells[i].y + 190 : L.cells[i].x + 480) / (L.narrow ? 380 : 960)) * 1.05;
const fixAt = (i: number) => (i === FAILS[0] ? 2.95 : 3.4);
const petal = (L: Layout, k: number, ph: number): Pt => {
  const th = (k / 8) * TAU + TAU / 16, tx = Math.cos(th) * L.tip.rx, ty = Math.sin(th) * L.tip.ry, len = Math.hypot(tx, ty);
  const along = (1 - Math.cos(ph)) / 2, across = Math.sin(ph) * L.tip.across;
  return { x: tx * along - (ty / len) * across, y: ty * along + (tx / len) * across };
};

function pose(L: Layout, scene: number, i: number, l: number): Tile {
  switch (scene) {
    case 0: {
      const p = L.pile[i], k = seg(l, -0.7 + ((N - 1 - i) / N) * 3.2, 0.5);
      const fretting = seg(l, 2.8, 0.8) * (i < LABELS.length ? 1 : 0.35);
      return { ...p, x: p.x + Math.sin(l * 31 + i) * fretting, y: p.y - (1 - k * k) * 560, r: p.r + (1 - k) * (rnd(i, 8) - 0.5) * 2, a: k > 0 ? 1 : 0 };
    }
    case 1: {
      const w = L.wall[i], slot = tile({ ...w, ...L.card, det: 1 });
      if (i) return { ...slot, a: mix(1, 0.3, seg(l, 2.75, 0.5)) };
      return mixTile(slot, tile({ ...L.open, hero: 1 }), both(seg(l, 2.7, 0.65)));
    }
    case 2: {
      if (!i) return tile({ ...L.side, hero: 1 });
      const q = L.nodes[i], lit = seg(l, reachAt(q.layer, i), 0.2), won = L.path.includes(i);
      const done = seg(l, 3.05, 0.45), s = L.narrow ? 9 : 14;
      const c = mixRGB(mixRGB(CELL, WHITE, lit), won ? GREEN : CELL, done);
      const pop = 1 + Math.sin(seg(l, reachAt(q.layer, i), 0.35) * Math.PI) * 0.7 + (won ? done * 0.5 : 0);
      return tile({ x: q.x, y: q.y, w: s * pop, h: s * pop, c });
    }
    case 3: {
      const q = L.cells[i], bad = FAILS.includes(i), hit = seg(l, scanAt(L, i), 0.22), fixed = bad ? seg(l, fixAt(i), 0.25) : 1;
      const c = mixRGB(mixRGB(CELL, bad ? RED : GREEN, hit), GREEN, bad ? fixed : 0);
      const pop = 1 + Math.sin(seg(l, scanAt(L, i), 0.35) * Math.PI) * 0.13 + (bad ? Math.sin(seg(l, fixAt(i), 0.4) * Math.PI) * 0.35 : 0);
      return tile({ ...q, w: L.cell.w * pop, h: L.cell.h * pop, c, ok: bad ? fixed : hit, bad: bad ? hit * (1 - fixed) : 0 });
    }
    case 4: {
      const q = L.bars[i];
      return tile({ x: q.x, y: q.y, w: L.bw, h: L.bh, c: q.col === BARS.length - 1 ? LEAF : mixRGB([188, 189, 194], INK, q.col / 9) });
    }
    case 5: {
      const u = (i / N + l * 0.17) % 1, th = Math.PI + u * TAU;
      const c = mixRGB(mixRGB(AMBER, PAPER, seg(u, 0.17, 0.05)), GREEN, seg(u, 0.57, 0.05));
      const s = L.narrow ? 0.62 : 1;
      return tile({ x: Math.cos(th) * L.loop.rx, y: Math.sin(th) * L.loop.ry, w: 26 * s, h: 17 * s, r: Math.atan2(Math.cos(th) * L.loop.ry, -Math.sin(th) * L.loop.rx), c, a: clamp(Math.min(u, 1 - u) * 30) });
    }
    default: {
      const ph = ((Math.floor(i / 8) / 7.5 + (i % 8) * 0.06) * TAU + l * 2.3) % TAU, q = petal(L, i % 8, ph), s = L.narrow ? 0.7 : 1;
      return tile({ ...q, w: 19 * s, h: 13 * s, c: mixRGB(PAPER, GREEN, seg(ph, Math.PI - 0.3, 0.6)) });
    }
  }
}
/** When the search reaches this layer of the tree. */
const reachAt = (layer: number, i: number) => 0.85 + layer * 0.36 + rnd(i, 9) * 0.22;

const sceneAt = (t: number) => Math.max(0, START.findLastIndex((s) => t >= s));

function tileAt(L: Layout, i: number, t: number): Tile {
  const s = sceneAt(t), l = t - START[s];
  const now = pose(L, s, i, l);
  if (s === 0) return now;
  const was = pose(L, s - 1, i, DUR[s - 1] + (s > 5 ? l : 0));
  if (s === 1) {
    // Pulled into the AI, then dealt out as a card.
    const d = 0.35 + rnd(i, 10) * 0.35 + (Math.hypot(was.x - L.hub1.x, was.y - L.hub1.y) / (L.narrow ? 330 : 850)) * 1.1;
    const a = inn(seg(l, d, 0.6)), b = out(seg(l, d + 0.6, 0.55));
    const mid = tile({ ...L.hub1, w: 10, h: 7, r: was.r + 3, a: 1 });
    if (b > 0) return { ...mixTile({ ...mid, r: 0, c: WHITE }, now, b), y: mix(mid.y, now.y, b) - Math.sin(b * Math.PI) * 14 };
    const m = mixTile(was, mid, a), swirl = Math.sin(a * Math.PI) * (L.narrow ? 30 : 70);
    return { ...m, y: m.y - swirl, lab: was.lab * (1 - seg(a, 0, 0.3)) };
  }
  const k = both(seg(l, rnd(i, 11 + s) * 0.35, s === 6 ? 1 : 0.7));
  if (k >= 1) return now;
  const m = mixTile(was, now, k), arc = Math.sin(k * Math.PI) * (s > 4 ? 0 : 34) * (rnd(i, 12) - 0.5) * 2;
  return { ...m, x: m.x + arc, y: m.y + arc };
}

/** The AI itself: where it is and how big. It moves to wherever the work is. */
function hub(L: Layout, scene: number, l: number): Pt & { s: number } {
  const big = L.narrow ? 27 : 46, small = L.narrow ? 17 : 25;
  switch (scene) {
    case 0: return { ...L.hub1, s: 0 };
    case 1: return { ...L.hub1, s: big * (0.2 + 0.8 * out(seg(l, 0.05, 0.4))) * (l > 0 ? 1 : 0) + Math.sin(l * 22) * 1.5 * (l < 2.4 ? 1 : 0) };
    case 2: return { ...L.hub2, s: L.narrow ? 21 : 38 };
    case 3: {
      const k = seg(l, 1.05, 1.2), edge = L.narrow ? { x: 0, y: -200 + k * 400 } : { x: -500 + k * 1000, y: 0 };
      const [a, b] = FAILS.map((f) => L.cells[f]);
      const go = both(seg(l, 2.4, 0.42)), next = both(seg(l, 3.02, 0.3)), away = both(seg(l, 3.6, 0.5));
      const end = L.narrow ? { x: 0, y: 216 } : { x: 0, y: 206 };
      let x = mix(edge.x, a.x, go), y = mix(edge.y, a.y, go);
      x = mix(mix(x, b.x, next), end.x, away); y = mix(mix(y, b.y, next), end.y, away);
      return { x, y, s: mix(small, 0, seg(l, 3.85, 0.3)) };
    }
    case 4: { const p = pen(L, l); return { x: p.x, y: p.y, s: small * (L.narrow ? 0.85 : 0.9) }; }
    case 5: return { x: 0, y: 0, s: big * 1.15 };
    default: return { x: 0, y: 0, s: big * (1.15 + 0.1 * out(seg(l, 0, 0.6))) };
  }
}

/** Report text: [x, y, width, height] of each line, written in order by the AI. */
const LINES = (L: Layout) => (L.narrow
  ? [[-150, -82, 230, 7], [-150, -66, 190, 7], [-150, -50, 130, 7]]
  : [[110, -62, 270, 9], [110, -38, 236, 9], [110, -14, 262, 9], [110, 10, 150, 9], [110, 52, 270, 9], [110, 76, 210, 9], [110, 100, 110, 9]]) as [number, number, number, number][];
const WRITE = 1.05, WRITTEN = 2.6;
function pen(L: Layout, l: number): Pt {
  const lines = LINES(L), k = seg(l, WRITE, WRITTEN - WRITE) * lines.length, i = Math.min(lines.length - 1, Math.floor(k)), [x, y, w, h] = lines[i];
  const at = { x: x + w * clamp(k - i), y: y + h / 2 }, rest = both(seg(l, WRITTEN + 0.1, 0.6));
  const home = L.narrow ? { x: 134, y: -148 } : { x: 374, y: -138 };
  return { x: mix(at.x, home.x, rest), y: mix(at.y, home.y, rest) };
}

/* ---------- drawing ---------- */
function drawTile(c: C, font: string, T: Tile, i: number, L: Layout, typed: number, solved: number) {
  if (T.a <= 0.01 || T.w < 1) return;
  c.save(); c.globalAlpha *= T.a; c.translate(T.x, T.y); c.rotate(T.r);
  const { w, h } = T, x = -w / 2, y = -h / 2;
  if (T.det > 0.5 || T.lab > 0.3 || T.hero > 0.3) { box(c, x, y + 3, w, h, 8); c.fillStyle = "rgba(0,0,0,.28)"; c.fill(); }
  box(c, x, y, w, h, T.hero > 0.3 ? 16 : Math.min(8, h * 0.24)); c.fillStyle = css(T.c); c.fill();
  if (T.det > 0.02 && T.hero < 0.3) {
    const slim = h < 28;
    c.globalAlpha *= T.det; c.fillStyle = css(AMBER); c.beginPath(); c.arc(x + w * 0.16, y + h * (slim ? 0.5 : 0.28), Math.min(3.6, h * 0.1), 0, TAU); c.fill();
    c.fillStyle = "rgba(24,25,29,.42)";
    if (slim) c.fillRect(x + w * 0.3, -1.5, w * 0.52, 3);
    else { c.fillRect(x + w * 0.29, y + h * 0.25, w * 0.5, 3.5); c.fillStyle = "rgba(24,25,29,.2)"; c.fillRect(x + w * 0.12, y + h * 0.52, w * 0.74, 3); c.fillRect(x + w * 0.12, y + h * 0.7, w * 0.5, 3); }
  }
  if (T.lab > 0.02 && LABELS[i]) {
    const s = L.narrow ? 12.5 : 16.5;
    c.globalAlpha *= T.lab; c.fillStyle = css([222, 120, 30]); c.beginPath(); c.arc(x + s * 1.05, 0, s * 0.27, 0, TAU); c.fill();
    text(c, font, LABELS[i], x + s * 1.75, 1, s, css(INK), 600);
  }
  if (T.ok > 0.02) mark(c, 0, 0, Math.min(w, h) * 0.42 * T.ok, true, "rgba(8,38,22,.9)");
  if (T.bad > 0.02) mark(c, 0, 0, Math.min(w, h) * 0.42, false, "#fff", T.bad);
  if (T.hero > 0.6) {
    // The opened card, designed at 400 wide and scaled.
    const s = w / 400; c.globalAlpha *= seg(T.hero, 0.6, 0.4); c.translate(x, y); c.scale(s, s);
    box(c, 26, 26, solved > 0.5 ? 112 : 66, 32, 16); c.fillStyle = solved > 0.5 ? css(LEAF) : "rgba(222,120,30,.16)"; c.fill();
    if (solved > 0.5) { mark(c, 48, 42, 13, true, "#fff"); text(c, font, "Solved", 64, 43, 17, "#fff", 600); }
    else text(c, font, "Bug", 43, 43, 17, "rgb(168,82,10)", 600);
    const title = "Checkout fails on phones";
    text(c, font, title.slice(0, Math.round(title.length * seg(typed, 0, 0.5))), 26, 98, 28, css(INK), 600);
    [["Priority", "High"], ["Owner", "AI"]].forEach(([k, v], n) => {
      const a = seg(typed, 0.55 + n * 0.2, 0.2), yy = 156 + n * 42; if (a <= 0) return;
      c.save(); c.globalAlpha *= a;
      c.fillStyle = "rgba(24,25,29,.12)"; c.fillRect(26, yy - 21, 348, 1);
      text(c, font, k, 26, yy + 1, 19, "rgba(24,25,29,.58)"); text(c, font, v, 374, yy + 1, 19, css(INK), 600, "right"); c.restore();
    });
  }
  c.restore();
}

/** Draw the whole stage at time t (seconds). `font` is the page's sans family. */
export function draw(c: C, W: number, H: number, t: number, font: string) {
  const narrow = W < 860, L = layout(narrow);
  const s = Math.min(W / (narrow ? 412 : 1190), H / (narrow ? 580 : 604));
  const scene = sceneAt(t), l = t - START[scene];
  const f = (size: number) => size / Math.min(1, Math.max(0.72, s)); // keep labels readable when scaled down
  c.save(); c.clearRect(0, 0, W, H); c.translate(W / 2, H / 2 + (narrow ? 4 : 8) * s); c.scale(s, s);
  // Dissolve at the end of the film, so the loop starts clean.
  c.globalAlpha = 1 - seg(t, TOTAL - 0.45, 0.4);
  const base = c.globalAlpha;

  const from = scene ? hub(L, scene - 1, DUR[scene - 1]) : null, here = hub(L, scene, l), hk = scene > 1 ? both(seg(l, 0, 0.75)) : 1;
  const ai = from ? { x: mix(from.x, here.x, hk), y: mix(from.y, here.y, hk), s: mix(from.s, here.s, hk) } : here;

  /* Behind the tiles */
  if (scene === 0) glow(c, 0, 90, narrow ? 260 : 520, AMBER, 0.2 * seg(l, 0.6, 2.6));
  if (scene === 1) glow(c, 0, 90, narrow ? 260 : 520, AMBER, 0.2 * (1 - seg(l, 0.3, 1.2)));

  if (scene === 2 || (scene === 3 && l < 0.4)) {
    const lt = scene === 2 ? l : DUR[2], fade = scene === 2 ? 1 : 1 - l / 0.4, won = seg(lt, 3.05, 0.5);
    const at = (n: number): Pt => (n ? L.nodes[n] : L.hub2);
    c.lineCap = "round";
    for (let i = 1; i < N; i++) {
      const q = L.nodes[i], p = at(q.parent), k = out(seg(lt, reachAt(q.layer, i) - 0.3, 0.3)); if (k <= 0) continue;
      c.globalAlpha = base * fade; c.strokeStyle = `rgba(255,255,255,${mix(0.5, 0.1, won)})`; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(mix(p.x, q.x, k), mix(p.y, q.y, k)); c.stroke();
      const z = (lt * 2.4 + rnd(i, 14)) % 1;
      if (k === 1 && won < 1) { c.fillStyle = `rgba(255,255,255,${1 - won})`; c.beginPath(); c.arc(mix(p.x, q.x, z), mix(p.y, q.y, z), 2.4, 0, TAU); c.fill(); }
    }
    // The answer runs back from the cause to the card.
    const line: Pt[] = [L.nodes[L.leaf], ...[...L.path].reverse().slice(1).map((n) => L.nodes[n]), L.hub2, narrow ? { x: 0, y: L.side.y + 66 } : { x: L.side.x + 145, y: 0 }];
    const k = both(seg(lt, 3.05, 0.75)) * (line.length - 1);
    c.globalAlpha = base * fade; c.strokeStyle = css(GREEN); c.lineWidth = narrow ? 4 : 5.5; c.lineJoin = "round"; c.beginPath();
    if (k > 0) {
      c.moveTo(line[0].x, line[0].y);
      for (let n = 1; n <= Math.ceil(k); n++) { const e = Math.min(1, k - n + 1); c.lineTo(mix(line[n - 1].x, line[n].x, e), mix(line[n - 1].y, line[n].y, e)); }
      c.stroke(); glow(c, line[0].x, line[0].y, 70, GREEN, 0.5 * won);
    }
    c.globalAlpha = base;
  }

  if (scene === 4 || (scene === 5 && l < 0.5)) {
    const lt = scene === 4 ? l : DUR[4], P = L.page, a = scene === 4 ? out(seg(l, 0.05, 0.5)) : 1 - l / 0.5;
    c.globalAlpha = base * a; c.save(); c.translate(0, scene === 4 ? (1 - a) * 60 : 0);
    glow(c, 0, 0, P.w * 0.75, WHITE, 0.14);
    box(c, P.x - P.w / 2, P.y - P.h / 2, P.w, P.h, 20); c.fillStyle = "#f7f6f2"; c.fill();
    const left = narrow ? -150 : -392;
    text(c, font, "Weekly report", left, P.y - P.h / 2 + (narrow ? 42 : 50), narrow ? 23 : 30, css(INK), 600);
    LINES(L).forEach(([x, y, w, h], i, all) => {
      const k = clamp(seg(lt, WRITE, WRITTEN - WRITE) * all.length - i); if (k <= 0) return;
      box(c, x, y, Math.max(h, w * k), h, h / 2); c.fillStyle = "rgba(24,25,29,.22)"; c.fill();
    });
    // Trend line over the bars
    const k = both(seg(lt, 1.7, 0.9)) * (L.tops.length - 1);
    if (k > 0) {
      c.strokeStyle = css(LEAF); c.lineWidth = narrow ? 2.5 : 3.5; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(L.tops[0].x, L.tops[0].y);
      for (let n = 1; n <= Math.ceil(k); n++) { const e = Math.min(1, k - n + 1); c.lineTo(mix(L.tops[n - 1].x, L.tops[n].x, e), mix(L.tops[n - 1].y, L.tops[n].y, e)); }
      c.stroke();
    }
    const ready = out(seg(lt, 2.75, 0.4));
    if (ready > 0) { c.globalAlpha = base * a * ready; pill(c, font, "60 of 60 done", narrow ? -84 : 206, narrow ? -110 : -138, f(narrow ? 13 : 17), css(LEAF), "#fff", true); }
    c.restore(); c.globalAlpha = base;
  }

  if (scene === 5 || (scene === 6 && l < 0.6)) {
    c.globalAlpha = base * (scene === 5 ? seg(l, 0.2, 0.6) : 1 - l / 0.6);
    c.strokeStyle = "rgba(255,255,255,.13)"; c.lineWidth = narrow ? 22 : 34; c.beginPath(); c.ellipse(0, 0, L.loop.rx, L.loop.ry, 0, 0, TAU); c.stroke();
    c.globalAlpha = base;
  }
  if (scene === 6) {
    const a = seg(l, 0.15, 0.7), r = (l * 0.75) % 1;
    glow(c, 0, 0, narrow ? 240 : 520, GREEN, 0.16 * a);
    for (let k = 0; k < 8; k++) {
      c.globalAlpha = base * a; c.strokeStyle = "rgba(255,255,255,.16)"; c.lineWidth = 1.4; c.beginPath();
      for (let n = 0; n <= 40; n++) { const q = petal(L, k, (n / 40) * TAU); if (n) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); }
      c.stroke();
      for (let n = 0; n < 30; n++) {
        const ph = ((n / 30) * TAU + l * (1.9 + rnd(k, 15) * 0.8)) % TAU, q = petal(L, k, ph);
        c.fillStyle = ph < Math.PI ? "rgba(255,255,255,.75)" : css(GREEN, 0.9); c.beginPath(); c.arc(q.x, q.y, narrow ? 1.5 : 2.2, 0, TAU); c.fill();
      }
    }
    c.globalAlpha = base * (1 - r) * a * 0.5; c.strokeStyle = "#fff"; c.lineWidth = 1.5; c.beginPath(); c.ellipse(0, 0, mix(50, L.tip.rx, r), mix(50, L.tip.ry, r), 0, 0, TAU); c.stroke();
    c.globalAlpha = base;
  }

  /* Tiles, with a streak behind anything moving fast */
  const typed = scene === 1 ? seg(l, 3.1, 1.1) : scene > 1 ? 1 : 0;
  const solved = scene === 2 ? seg(l, 3.75, 0.1) : scene > 2 ? 1 : 0;
  c.lineCap = "round";
  for (let i = N - 1; i >= 0; i--) {
    const T = tileAt(L, i, t), old = tileAt(L, i, Math.max(0, t - 0.055)), d = Math.hypot(T.x - old.x, T.y - old.y);
    if (d > 9 && d < 400 && T.a > 0.1 && scene > 0) {
      const g = c.createLinearGradient(old.x, old.y, T.x, T.y); g.addColorStop(0, css(T.c, 0)); g.addColorStop(1, css(T.c, 0.42 * T.a));
      c.strokeStyle = g; c.lineWidth = Math.min(T.h * 0.7, 22); c.beginPath(); c.moveTo(mix(T.x, old.x, 1.5), mix(T.y, old.y, 1.5)); c.lineTo(T.x, T.y); c.stroke();
    }
    drawTile(c, font, T, i, L, typed, solved);
  }

  /* In front of the tiles */
  if (scene === 2) {
    const k = out(seg(l, 3.5, 0.35)), q = L.nodes[L.leaf];
    if (k > 0) { c.globalAlpha = base * k; pill(c, font, "Cause found", clamp(q.x, narrow ? -130 : -480, narrow ? 130 : 480), q.y - (narrow ? 26 : 38) + (1 - k) * 10, f(narrow ? 13 : 17), css(GREEN), "rgb(8,38,22)"); c.globalAlpha = base; }
  }
  if (scene === 3) {
    const k = seg(l, 1.05, 1.2);
    if (k > 0 && k < 1) {
      c.globalAlpha = base * Math.min(1, k * 8, (1 - k) * 8);
      const g = narrow ? c.createLinearGradient(0, ai.y - 70, 0, ai.y) : c.createLinearGradient(ai.x - 110, 0, ai.x, 0);
      g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(255,255,255,.34)"); c.fillStyle = g;
      if (narrow) { c.fillRect(-190, ai.y - 70, 380, 70); c.fillStyle = "#fff"; c.fillRect(-190, ai.y - 1.5, 380, 3); }
      else { c.fillRect(ai.x - 110, -190, 110, 380); c.fillStyle = "#fff"; c.fillRect(ai.x - 1.5, -190, 3, 380); }
      c.globalAlpha = base;
    }
    FAILS.forEach((n) => {
      const z = seg(l, fixAt(n), 0.55); if (z <= 0 || z >= 1) return;
      c.globalAlpha = base * (1 - z); c.strokeStyle = css(GREEN); c.lineWidth = 3; c.beginPath(); c.arc(L.cells[n].x, L.cells[n].y, 20 + z * 90, 0, TAU); c.stroke(); c.globalAlpha = base;
    });
  }
  // The AI sits in front, so work disappears into it and comes back out.
  drawHub(c, font, ai, t, scene === 1 && l < 2.6 ? 0.7 : scene === 3 || scene === 4 ? 0.4 : 0, scene === 4 ? seg(l, 0.25, 0.35) : scene === 5 ? 1 - seg(l, 0, 0.3) : 0);

  if (scene === 5) STOPS.forEach((name, k) => {
    const th = Math.PI + (k / STOPS.length) * TAU, a = out(seg(l, 0.35 + k * 0.13, 0.35)), last = k === 4;
    c.globalAlpha = base * a * (1 - seg(l, DUR[5] - 0.25, 0.25));
    pill(c, font, name, Math.cos(th) * L.loop.rx * (narrow ? 0.86 : 1), Math.sin(th) * L.loop.ry, f(narrow ? 13.5 : 19), last ? css(GREEN) : k ? "#fff" : css(AMBER), last ? "rgb(8,38,22)" : css(INK), last);
  });
  if (scene === 6) FLOWS.forEach((name, k) => {
    const q = petal(L, k, Math.PI), a = out(seg(l, 0.5 + k * 0.07, 0.4));
    c.globalAlpha = base * a; pill(c, font, name, q.x, q.y, f(narrow ? 12.5 : 16.5), "#fff", css(INK));
  });
  c.restore();
}
