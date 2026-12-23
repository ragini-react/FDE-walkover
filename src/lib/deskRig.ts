/**
 * The person in "How we work" on the home page, as a small rig.
 *
 * Each chapter names a pose: a flat list of numbers (where the hands are, how the brows sit,
 * how tangled the thread is). Moving from one chapter to the next blends every number, so arms
 * travel and faces change instead of one drawing fading into another.
 * `attrs` turns the numbers into SVG attributes for the parts drawn by DeskScene.
 */
import { both, clamp, mix, out, seg, TAU } from "./film";

/** The resting pose: at the laptop, calm. Chapters list only what differs. */
const base = {
  lean: 0, sink: 0, headRot: 0, headY: 0,
  // Arms: hand, elbow (curve control), hand size, and how firmly the hand is fixed to the head.
  lhx: 122, lhy: 222, lex: 84, ley: 200, lr: 8, lOn: 0,
  rhx: 208, rhy: 220, rex: 176, rey: 198, rr: 8, rOn: 0,
  /** 1 = arms pass behind the head. */
  behind: 0,
  // Brows: left then right, each as three heights.
  b0: 85, b1: 85, b2: 85, b3: 85, b4: 85, b5: 85,
  eyeX: 1, eyeY: 0, eyeR: 2.8, joy: 0,
  // Mouth: corners, their height, and the pull of the upper and lower lip.
  mL: 125, mR: 135, mY: 110, mT: 110, mB: 110,
  typing: 0, talk: 0, stress: 0, blush: 0, spark: 0, mug: 0, lit: 0,
  // The phone lies on the desk until it is needed.
  px: 160, py: 224.5, pw: 30, ph: 5, pr: 0, msg: 0,
  // Paper pile: each sheet leaves on its own (0 on the pile, 1 gone).
  s0: 0, s1: 0, s2: 0, s3: 0,
  /** Which way sheets travel: 1 = down onto the pile, 0 = off into the laptop. */
  drop: 1,
  tangle: 1, done: 0,
};
export type Pose = typeof base;
type Key = keyof Pose;
const KEYS = Object.keys(base) as Key[];
const gone = { s0: 1, s1: 1, s2: 1, s3: 1, drop: 0 };

/** One pose per chapter: stuck, searches, finds us, one call, delivered, relieved. */
export const POSES: Pose[] = [
  { ...base, sink: 4, headRot: 5, headY: 2, lhx: 122, rhx: 161, rhy: 80, rex: 206, rey: 128, rr: 9, rOn: 1,
    b0: 86, b1: 84, b2: 82, b3: 82, b4: 84, b5: 86, eyeX: 0, mL: 122, mR: 138, mY: 113, mT: 106, mB: 106, stress: 1 },
  { ...base, lean: 2.5, eyeX: 2, typing: 1, tangle: 0.8 },
  { ...base, lhx: 118, lhy: 198, lex: 88, ley: 200, lr: 7, rhx: 142, rhy: 198, rex: 172, rey: 200, rr: 7, headRot: 3,
    b0: 84, b1: 81, b2: 83, b3: 83, b4: 81, b5: 84, eyeX: 0, eyeY: 2, mL: 123, mR: 137, mY: 109, mT: 114, mB: 114,
    px: 130, py: 184, pw: 26, ph: 40, msg: 1, tangle: 0.55 },
  { ...base, rhx: 170, rhy: 100, rex: 204, rey: 140, rOn: 1, headRot: -2,
    b1: 83, b4: 83, eyeX: 0, mT: 104, mB: 116, talk: 1, px: 167, py: 92, pw: 13, ph: 28, pr: 14, tangle: 0.28 },
  { ...base, ...gone, lean: 1, headRot: -3, b0: 80, b1: 77, b2: 79, b3: 79, b4: 77, b5: 80, eyeX: 2, eyeR: 3.6,
    mL: 123, mR: 139, mY: 106, mT: 106, mB: 118, spark: 1, lit: 1, tangle: 0, done: 1 },
  { ...base, ...gone, lean: -4, lhx: 113, lhy: 82, lex: 46, ley: 118, lr: 5, lOn: 1, rhx: 147, rhy: 82, rex: 214, rey: 118, rr: 5, rOn: 1, behind: 1,
    b0: 84, b1: 81, b2: 83, b3: 83, b4: 81, b5: 84, eyeX: 0, joy: 1, mL: 119, mR: 141, mY: 105, mT: 105, mB: 120,
    blush: 1, spark: 1, mug: 1, lit: 1, tangle: 0, done: 1 },
];

/** When each part moves within a chapter: [start, length] in seconds. Everything else uses MOVE. */
const MOVE = [0, 0.9] as const;
function timing(k: Key, to: number): readonly [number, number] {
  // Sheets lift off one by one, and drop back quickly when the story starts again.
  if (k === "s0" || k === "s1" || k === "s2" || k === "s3") { const i = +k[1]; return to ? [0.35 + (3 - i) * 0.3, 0.9] : [0.1 + i * 0.12, 0.6]; }
  if (k === "drop") return [-1, 0.5]; // decided before anything moves
  if (k === "tangle" || k === "done") return [0.15, 1.3];
  if (k === "mug" || k === "spark" || k === "blush") return [0.5, 0.7];
  if (k === "lit") return [0.9, 0.7];
  if (k.startsWith("b") || k.startsWith("m") || k.startsWith("eye") || k === "joy") return [0.2, 0.5];
  return MOVE;
}

/** The pose `local` seconds into a chapter, on the way from `from` to `to`. */
export function blend(from: Pose, to: Pose, local: number): Pose {
  const o = {} as Pose;
  for (const k of KEYS) { const [at, len] = timing(k, to[k]); o[k] = mix(from[k], to[k], both(seg(local, at, len))); }
  return o;
}

/** Slow clocks that must never jump: the wall clock's hand (turns) and the flow along the thread. */
export type Drift = { clock: number; flow: number };
export function drift(d: Drift, p: Pose, dt: number) {
  d.clock += dt * mix(1 / 14, 1 / 0.8, p.stress);
  d.flow += dt * mix(0.32, 0.06, p.tangle);
}

const n = (v: number) => v.toFixed(2);
type P = readonly [number, number];
const turn = ([x, y]: P, deg: number, ox: number, oy: number): P => {
  const a = (deg * Math.PI) / 180, dx = x - ox, dy = y - oy;
  return [ox + dx * Math.cos(a) - dy * Math.sin(a), oy + dx * Math.sin(a) + dy * Math.cos(a)];
};

/** The thread from the laptop to the screen: a knot that loosens until it is a clean line. */
function threadAt(u: number, tangle: number, t: number): P {
  const x = mix(284, 560, u), y = mix(182, 118, both(clamp(u * 2.1)));
  const near = Math.exp(-Math.pow((u - 0.37) / 0.13, 2)) * tangle;
  const a = u * TAU * 8.2 + t * 0.35, r = 27 + 10 * Math.sin(u * 47 + t * 0.5);
  // Sideways swing fades first, so loops relax into waves and then into a line, without sharp turns.
  return [x + Math.cos(a) * r * near * tangle, y + Math.sin(a) * r * 1.15 * near];
}

export type Attrs = Record<string, Record<string, string>>;
/** Sheets on the pile, bottom to top: centre and tilt. */
const sheets = [[51, 220, -3], [54, 209, 4], [49, 199, -5], [55, 187, 1]] as const;

/** SVG attributes for every moving part. t = seconds since the story began, for breathing and blinking. */
export function attrs(p: Pose, d: Drift, t: number): Attrs {
  const breath = Math.sin(t * 1.85) * 0.9;
  const headRot = p.headRot + Math.sin(t * 1.1) * 0.9 + p.stress * Math.sin(t * 2.3) * 1.4 + p.talk * Math.sin(t * 4.2) * 1.3;
  const headY = p.headY + breath * 0.5;
  const sink = p.sink + breath;
  const body = (q: P): P => turn([q[0], q[1] + sink], p.lean, 130, 236);
  const head = (q: P): P => body(turn([q[0], q[1] + headY], headRot, 130, 122));

  // Hands: free in the room, or fixed to the head so they move with it.
  const hold = (x: number, y: number, on: number): P => { const h = head([x, y]); return [mix(x, h[0], on), mix(y, h[1], on)]; };
  const tap = (phase: number) => p.typing * Math.max(0, Math.sin(t * 12 + phase)) * 3;
  const lh = hold(p.lhx, p.lhy - tap(0), p.lOn), rh = hold(p.rhx, p.rhy - tap(2.6), p.rOn);
  const ls = body([94, 159]), rs = body([166, 159]);
  const arm = (s: P, ex: number, ey: number, h: P) => `M${n(s[0])} ${n(s[1])}Q${n(ex)} ${n(ey)} ${n(h[0])} ${n(h[1])}`;
  const arms = arm(ls, p.lex, p.ley, lh) + arm(rs, p.rex, p.rey, rh);

  // Eyes close for a moment every few seconds.
  const blink = clamp(Math.abs(((t + 1.4) % 3.7) - 0.09) / 0.09), open = p.eyeR * Math.max(0.08, blink) * (1 - p.joy);
  const talk = p.talk * (0.5 + 0.5 * Math.sin(t * 11) * Math.sin(t * 3.1 + 1)), shut = p.talk * (1 - talk) * 0.8;
  const mT = mix(p.mT, p.mY, shut), mB = mix(p.mB, p.mY, shut);

  const [phx, phy] = p.rOn > 0 && p.talk > 0 ? hold(p.px, p.py, p.rOn * p.talk) : [p.px, p.py];
  let thread = "";
  for (let i = 0; i <= 240; i++) { const q = threadAt(i / 240, p.tangle, t); thread += `${i ? "L" : "M"}${n(q[0])} ${n(q[1])}`; }

  const o: Attrs = {
    clockM: { transform: `rotate(${n((d.clock * 360) % 360)} 52 46)` },
    clockH: { transform: `rotate(${n((d.clock * 30) % 360)} 52 46)` },
    leaves: { transform: `translate(318 196) rotate(${n(p.stress * 9 + Math.sin(t * 0.9) * 1.2)}) scale(1 ${n(1 - p.stress * 0.16)}) translate(-318 -196)` },
    cloud: { opacity: n(p.stress), transform: `translate(0 ${n(Math.sin(t * 1.6) * 2 + (1 - p.stress) * 8)})` },
    body: { transform: `rotate(${n(p.lean)} 130 236) translate(0 ${n(sink)})` },
    head: { transform: `rotate(${n(headRot)} 130 122) translate(0 ${n(headY)})` },
    armsBackO: { d: arms }, armsBack: { d: arms },
    armsFront: { opacity: n(1 - seg(p.behind, 0.5, 0.2)) }, hands: { opacity: n(1 - seg(p.behind, 0.5, 0.2)) },
    armsO: { d: arms }, arms: { d: arms },
    handL: { cx: n(lh[0]), cy: n(lh[1]), r: n(p.lr) }, handR: { cx: n(rh[0]), cy: n(rh[1]), r: n(p.rr) },
    brows: { d: `M111 ${n(p.b0)}Q116 ${n(p.b1)} 122 ${n(p.b2)}M138 ${n(p.b3)}Q144 ${n(p.b4)} 149 ${n(p.b5)}` },
    eyeL: { cx: n(119 + p.eyeX), cy: n(96 + p.eyeY), rx: n(p.eyeR * (1 - p.joy)), ry: n(open) },
    eyeR: { cx: n(141 + p.eyeX), cy: n(96 + p.eyeY), rx: n(p.eyeR * (1 - p.joy)), ry: n(open) },
    joy: { opacity: n(p.joy) }, blush: { opacity: n(p.blush) }, sweat: { opacity: n(p.stress) },
    mouth: { d: `M${n(p.mL)} ${n(p.mY)}Q130 ${n(mT)} ${n(p.mR)} ${n(p.mY)}Q130 ${n(mB)} ${n(p.mL)} ${n(p.mY)}Z` },
    phone: { transform: `translate(${n(phx)} ${n(phy)}) rotate(${n(p.pr)})` },
    phoneBox: { x: n(-p.pw / 2), y: n(-p.ph / 2), width: n(p.pw), height: n(p.ph), rx: n(Math.min(5, p.ph / 2.4)) },
    msg: { opacity: n(p.msg) }, waves: { opacity: n(p.talk) },
    mug: { opacity: n(p.mug), transform: `translate(0 ${n((1 - p.mug) * -16)})` },
    sparks: { opacity: n(p.spark) },
    glow: { opacity: n(p.lit), r: n(5 + p.lit * 15 + p.lit * Math.sin(t * 2.4) * 2) }, lit: { opacity: n(p.lit) },
    thread: { d: thread, opacity: n(1 - p.done) }, threadDone: { d: thread, opacity: n(p.done) },
  };
  // Beads carry work along the thread; they fade in as it leaves the laptop.
  for (let i = 0; i < 4; i++) {
    const u = (d.flow + i / 4) % 1, q = threadAt(u, p.tangle, t);
    o[`bead${i}`] = { cx: n(q[0]), cy: n(q[1]), opacity: n(clamp(u * 9)) };
  }
  // Sheets: over in a low arc and into the laptop, or down onto the pile when the story restarts.
  sheets.forEach(([x, y, r], i) => {
    const k = p[`s${i}` as "s0"], flutter = i === 3 ? p.stress * Math.max(0, Math.sin(t * 5)) * -4 : 0;
    o[`sheet${i}`] = p.drop
      ? { transform: `translate(${n(x)} ${n(y - k * 70)}) rotate(${n(r + flutter + k * 12)})`, opacity: n(1 - seg(k, 0.25, 0.75)) }
      : { transform: `translate(${n(mix(x, 241, k))} ${n(mix(y, 178, k) - Math.sin(k * Math.PI) * 32)}) rotate(${n(r + k * 22)}) scale(${n(1 - 0.8 * out(k) * k)})`, opacity: n(1 - seg(k, 0.82, 0.18)) };
  });
  return o;
}
