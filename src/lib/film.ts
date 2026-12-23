/** Shared pieces for the canvas films (workEngine, beforeAfter): easing, colour and drawing helpers. */
export type C = CanvasRenderingContext2D;
export type Pt = { x: number; y: number };
export const TAU = Math.PI * 2;

/** What a film gives the player: its length, and for each step where it starts, how long it lasts and its best still. */
export type FilmStep = { start: number; length: number; still: number };

export type RGB = [number, number, number];
export const PAPER: RGB = [234, 232, 226], INK: RGB = [24, 25, 29], AMBER: RGB = [242, 172, 74], RED: RGB = [236, 98, 74];
export const GREEN: RGB = [78, 203, 136], LEAF: RGB = [30, 146, 88], CELL: RGB = [46, 48, 55], WHITE: RGB = [255, 255, 255];

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const seg = (t: number, from: number, len: number) => clamp((t - from) / len);
export const out = (k: number) => 1 - Math.pow(1 - k, 3);
export const inn = (k: number) => k * k * k;
export const both = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export const mixRGB = (a: RGB, b: RGB, k: number): RGB => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
export const css = (c: RGB, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
/** Repeatable "random" number for tile i, so every play looks the same. */
export const rnd = (i: number, salt = 0) => { const s = Math.sin(i * 127.1 + salt * 311.7 + 7.3) * 43758.5453; return s - Math.floor(s); };

export const box = (c: C, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); };
export function glow(c: C, x: number, y: number, r: number, col: RGB, a: number) {
  if (r <= 0 || a <= 0) return;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, css(col, a)); g.addColorStop(0.4, css(col, a * 0.35)); g.addColorStop(1, css(col, 0));
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}
export function text(c: C, font: string, s: string, x: number, y: number, size: number, col: string, weight = 500, align: CanvasTextAlign = "left") {
  c.font = `${weight} ${size}px ${font}`; c.textAlign = align; c.textBaseline = "middle"; c.fillStyle = col; c.fillText(s, x, y);
}
export function mark(c: C, x: number, y: number, s: number, good: boolean, col: string, k = 1) {
  c.strokeStyle = col; c.lineWidth = s * 0.24; c.lineCap = c.lineJoin = "round"; c.globalAlpha *= k; c.beginPath();
  if (good) { c.moveTo(x - s * 0.5, y + s * 0.03); c.lineTo(x - s * 0.12, y + s * 0.4); c.lineTo(x + s * 0.54, y - s * 0.4); }
  else { c.moveTo(x - s * 0.38, y - s * 0.38); c.lineTo(x + s * 0.38, y + s * 0.38); c.moveTo(x + s * 0.38, y - s * 0.38); c.lineTo(x - s * 0.38, y + s * 0.38); }
  c.stroke(); c.globalAlpha /= k || 1;
}
/** A rounded label, centred on x. */
export function pill(c: C, font: string, s: string, x: number, y: number, size: number, bg: string, fg: string, tick = false) {
  c.font = `600 ${size}px ${font}`;
  const tw = c.measureText(s).width, extra = tick ? size * 1.35 : 0, w = tw + extra + size * 1.7, h = size * 2.1;
  box(c, x - w / 2, y - h / 2, w, h, h / 2); c.fillStyle = bg; c.fill();
  if (tick) mark(c, x - w / 2 + size * 1.35, y, size * 0.8, true, fg);
  text(c, font, s, x - tw / 2 + extra / 2, y + size * 0.05, size, fg, 600);
}

/** onPage (0-1) turns the AI dark, so it stands out on the white report. */
export function drawHub(c: C, font: string, h: Pt & { s: number }, t: number, busy: number, onPage: number) {
  if (h.s < 1) return;
  const line = mixRGB(WHITE, INK, onPage);
  glow(c, h.x, h.y, h.s * 4.2, WHITE, (0.3 + 0.1 * Math.sin(t * 5)) * (1 - onPage));
  c.lineCap = "round";
  for (let k = 0; k < 3; k++) {
    const r = h.s * (1.32 + k * 0.24), a0 = t * (2.6 - k * 1.7) * (k % 2 ? -1 : 1);
    c.strokeStyle = css(line, 0.75 - k * 0.22); c.lineWidth = Math.max(1.2, h.s * 0.045);
    c.beginPath(); c.arc(h.x, h.y, r, a0, a0 + 1.5 + busy); c.stroke();
    c.beginPath(); c.arc(h.x, h.y, r, a0 + Math.PI, a0 + Math.PI + 0.8 + busy); c.stroke();
  }
  c.beginPath(); c.arc(h.x, h.y, h.s, 0, TAU); c.fillStyle = css(line); c.fill();
  text(c, font, "AI", h.x, h.y + h.s * 0.05, h.s * 0.92, css(mixRGB(INK, WHITE, onPage)), 700, "center");
}

