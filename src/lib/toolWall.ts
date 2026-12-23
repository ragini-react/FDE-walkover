/**
 * The "Your tools" film, drawn on a canvas.
 *
 * A wall of tools on light drafting paper. The ones you already use are solid white cards; the
 * middle of the wall is empty. For each idea: the wall parts, the request is written down,
 * a pencil draws the tool, the pieces drop into the drawing, it plugs into four of the tools
 * you already have, and it takes its own place on the wall. Finished tools stay there.
 *
 * Every frame is a pure function of its arguments, so it can be paused, jumped or shown as a still.
 * Colour carries meaning: white = tools you have, outline = being drawn, yellow = made for you.
 */
import { both, box, clamp, css, GREEN, INK, LEAF, mark, mix, mixRGB, out, seg, TAU, text, WHITE, type C, type Pt, type RGB } from "./film";

/** Seconds per step: the same six as "How we work", 31.5 in total like the films. */
export const SECS = [4.4, 5.3, 5.3, 5.9, 4.9, 5.7];
const START = SECS.map((_, i) => SECS.slice(0, i).reduce((a, b) => a + b, 0));
export const LENGTH = SECS.reduce((a, b) => a + b, 0);
/** The moment that sums an idea up as a still: built, and plugged into the tools around it. */
export const STILL = START[4] + 4.3;
export const stepAt = (t: number) => START.findLastIndex((s) => t >= s);

const YELLOW: RGB = [255, 206, 66], AMBER_LINE = "rgb(214,150,14)", TRACING = "rgb(253,243,212)", EDGE = "rgba(24,25,29,.12)", MUTED = "rgba(24,25,29,.58)";

/** 20×20 line icons, as path data. */
export const ICONS = {
  mail: "M4.5 4.5h11a2 2 0 012 2v7a2 2 0 01-2 2h-11a2 2 0 01-2-2v-7a2 2 0 012-2zM3 5.5l7 5.5 7-5.5",
  chat: "M3.5 5.5a2 2 0 012-2h9a2 2 0 012 2v6a2 2 0 01-2 2H9l-3.5 3v-3a2 2 0 01-2-2zM7 8h6M7 10.5h4",
  phone: "M5 3h2.5l1.5 4-2 1.25a8.5 8.5 0 004.75 4.75L13 11l4 1.5V15a2 2 0 01-2 2A12.5 12.5 0 013 5a2 2 0 012-2z",
  bag: "M4.5 7h11l.8 10H3.7zM7 9V5.5a3 3 0 016 0V9",
  users: "M7.5 4.25a2.75 2.75 0 110 5.5 2.75 2.75 0 010-5.5M2.5 16.5a5 5 0 0110 0M13 4.5a2.6 2.6 0 010 5M14.5 12a4.5 4.5 0 013 4.5",
  sheet: "M3.5 3.5h13v13h-13zM3.5 8h13M3.5 12.2h13M8.5 3.5v13",
  doc: "M6 2.5h6l3.5 3.5v11.5H6zM12 2.5V6h3.5M8.5 10h4.5M8.5 13h4.5",
  book: "M4 4h5a1.5 1.5 0 011 .6A1.5 1.5 0 0111 4h5v11.5h-5a1 1 0 00-1 1 1 1 0 00-1-1H4zM10 4.6v11.9",
  bill: "M5 2.5h10v15l-2.5-1.6-2.5 1.6-2.5-1.6L5 17.5zM7.5 7h5M7.5 10h5",
  calendar: "M3.5 5h13v11.5h-13zM3.5 8.5h13M7 3v3.5M13 3v3.5",
  base: "M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z",
  cloud: "M6 15.5a3.5 3.5 0 01-.3-7 4.5 4.5 0 018.7-.7A3.9 3.9 0 0114 15.5z",
  card: "M2.5 5h15v10.5h-15zM2.5 8.5h15M5 12.5h3.5",
  server: "M3.5 3.5h13v5.5h-13zM3.5 11h13v5.5h-13zM6 6.25h.01M6 13.75h.01M9 6.25h4.5M9 13.75h4.5",
  spark: "M10 2.5l1.8 5.7 5.7 1.8-5.7 1.8L10 17.5l-1.8-5.7L2.5 10l5.7-1.8z",
  tag: "M3.5 9.8V4.5a1 1 0 011-1h5.3l6.7 6.7-6.3 6.3zM7 7h.01",
  plus: "M10 4v12M4 10h12",
} as const;
type IconKey = keyof typeof ICONS;
const paths = new Map<IconKey, Path2D>();
function icon(c: C, k: IconKey, x: number, y: number, s: number, col: string, lw = 1.6) {
  let p = paths.get(k);
  if (!p) paths.set(k, (p = new Path2D(ICONS[k])));
  c.save(); c.translate(x - s / 2, y - s / 2); c.scale(s / 20, s / 20);
  c.strokeStyle = col; c.lineWidth = lw; c.lineCap = c.lineJoin = "round"; c.stroke(p); c.restore();
}

/** The tools you already have. Narrow stages show the first twelve. */
const HAVE: { name: string; short?: string; role: string; icon: IconKey }[] = [
  { name: "Gmail", role: "Email", icon: "mail" },
  { name: "Slack", role: "Team chat", icon: "chat" },
  { name: "Google Sheets", short: "Sheets", role: "Spreadsheets", icon: "sheet" },
  { name: "WhatsApp", role: "Messages", icon: "phone" },
  { name: "Tally", role: "Accounts", icon: "book" },
  { name: "HubSpot", role: "CRM", icon: "users" },
  { name: "Shopify", role: "Online store", icon: "bag" },
  { name: "Google Calendar", short: "Calendar", role: "Schedules", icon: "calendar" },
  { name: "Airtable", role: "Database", icon: "base" },
  { name: "QuickBooks", role: "Accounts", icon: "bill" },
  { name: "Your old ERP", short: "Old ERP", role: "Yes, even that", icon: "server" },
  { name: "Notion", role: "Notes", icon: "doc" },
  { name: "Salesforce", role: "Sales", icon: "cloud" },
  { name: "Razorpay", role: "Payments", icon: "card" },
];
const GMAIL = 0, SLACK = 1, SHEETS = 2, WHATSAPP = 3, TALLY = 4, HUBSPOT = 5, CALENDAR = 7, AIRTABLE = 8, QUICKBOOKS = 9, NOTION = 11;

type Screen = "orders" | "shifts" | "quote" | "board";
/** links: the two tools it reads from, then the two it writes to. */
export type Idea = { name: string; lead: string; ask: string; icon: IconKey; screen: Screen; links: [number, number, number, number] };
export const IDEAS: Idea[] = [
  { name: "Order desk", lead: "I need a tool that", ask: "turns WhatsApp orders into invoices.", icon: "bill", screen: "orders", links: [WHATSAPP, SHEETS, TALLY, GMAIL] },
  { name: "Shift planner", lead: "I need a tool that", ask: "plans shifts around who is free.", icon: "calendar", screen: "shifts", links: [CALENDAR, SLACK, WHATSAPP, SHEETS] },
  { name: "Quote maker", lead: "I need a tool that", ask: "prices any custom job on the spot.", icon: "tag", screen: "quote", links: [HUBSPOT, AIRTABLE, GMAIL, QUICKBOOKS] },
];
/** The visitor's own idea. It takes the last empty place on the wall. */
export const ownIdea = (name: string): Idea => ({ name, lead: "I wish I had my own", ask: name, icon: "spark", screen: "board", links: [GMAIL, SHEETS, SLACK, NOTION] });

/* ---------- layouts: one for wide stages, one for narrow. Origin is the middle of the stage. ---------- */
type Rect = Pt & { w: number; h: number };
function build(narrow: boolean) {
  const [cols, rows, w, h, gap, cy] = narrow ? [4, 4, 78, 84, 8, 32] : [6, 3, 164, 116, 14, 34];
  const at = (col: number, row: number): Rect => ({ x: (col - (cols - 1) / 2) * (w + gap), y: cy + (row - (rows - 1) / 2) * (h + gap), w, h });
  const edge: Rect[] = [], slots: Rect[] = [];
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) (r && k && r < rows - 1 && k < cols - 1 ? slots : edge).push(at(k, r));
  // The four tools it plugs into: sources first, then where the results go.
  const side = (x: number, y: number): Rect => (narrow ? { x, y, w: 150, h: 44 } : { x, y, w, h });
  return {
    narrow, edge, slots, cy,
    panel: narrow ? { x: 0, y: 30, w: 322, h: 290 } : { x: 0, y: 34, w: 624, h: 420 },
    note: narrow ? { x: 0, y: 30, w: 322, h: 168 } : { x: 0, y: 34, w: 540, h: 190 },
    links: narrow ? [side(-82, -162), side(82, -162), side(-82, 222), side(82, 222)] : [side(-450, -52), side(-450, 120), side(450, -52), side(450, 120)],
  };
}
type Layout = ReturnType<typeof build>;
const layouts = new Map<boolean, Layout>();
const layout = (n: boolean) => layouts.get(n) ?? layouts.set(n, build(n)).get(n)!;
const mixRect = (a: Rect, b: Rect, k: number): Rect => ({ x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), w: mix(a.w, b.w, k), h: mix(a.h, b.h, k) });

/* ---------- one tool card ---------- */
const shadow = (c: C, x: number, y: number, w: number, h: number, r: number, lift: number) => {
  for (const [d, a] of [[3 + lift * 5, 0.08], [9 + lift * 12, 0.05]]) { box(c, x + 2, y + d, w - 4, h, r); c.fillStyle = `rgba(60,48,20,${a})`; c.fill(); }
};
/** Text cut to fit, so a long name of the visitor's own never spills out. */
function fit(c: C, font: string, s: string, size: number, weight: number, max: number) {
  c.font = `${weight} ${size}px ${font}`;
  if (c.measureText(s).width <= max) return s;
  while (s && c.measureText(s + "…").width > max) s = s.slice(0, -1);
  return s.trimEnd() + "…";
}
function tool(c: C, font: string, L: Layout, r: Rect, f: { name: string; role: string; icon: IconKey }, made: boolean, lift: number) {
  const x = r.x - r.w / 2, y = r.y - r.h / 2 - lift * 7, n = L.narrow;
  shadow(c, x, y, r.w, r.h, 16, lift);
  box(c, x, y, r.w, r.h, n ? 13 : 16); c.fillStyle = css(made ? YELLOW : WHITE); c.fill(); c.strokeStyle = EDGE; c.lineWidth = 1; c.stroke();
  // A short, wide card sets its icon beside the name instead of above it.
  const flat = n ? clamp((84 - r.h) / 40) : 0, s = n ? 28 : 36, pad = n ? 9 : 14;
  const ix = x + pad + s / 2, iy = y + mix(pad + s / 2, r.h / 2, flat);
  box(c, ix - s / 2, iy - s / 2, s, s, s * 0.28); c.fillStyle = made ? css(INK) : "rgba(24,25,29,.07)"; c.fill();
  icon(c, f.icon, ix, iy, s * 0.56, css(made ? YELLOW : INK));
  const size = n ? mix(11.2, 13.5, flat) : 16, tx = x + mix(pad, pad + s + 9, flat);
  const max = r.w - (tx - x) - 4, ty = n ? mix(y + r.h - 18, y + r.h / 2, flat) : y + r.h - 38;
  c.font = `600 ${size}px ${font}`;
  const cut = n && flat < 0.5 && c.measureText(f.name).width > max ? f.name.indexOf(" ") : -1;
  // On small cards a two-word name takes two lines
  if (cut > 0) text(c, font, fit(c, font, f.name.slice(0, cut), size, 600, max), tx, ty - 14, size, css(INK), 600);
  text(c, font, fit(c, font, f.name.slice(cut + 1), size, 600, max), tx, ty, size, css(INK), 600);
  if (!n) text(c, font, f.role, tx, y + r.h - 18, 13, made ? "rgba(24,25,29,.72)" : MUTED);
  if (!flat) { c.beginPath(); c.arc(x + r.w - pad - 3, y + pad + 5, n ? 3 : 4, 0, TAU); c.fillStyle = css(made ? INK : GREEN); c.fill(); }
}
function emptySlot(c: C, font: string, L: Layout, r: Rect, t: number, active: number, label: string) {
  c.save(); c.setLineDash([7, 6]); c.lineDashOffset = -t * 14 * active;
  box(c, r.x - r.w / 2 + 1, r.y - r.h / 2 + 1, r.w - 2, r.h - 2, L.narrow ? 13 : 16);
  c.fillStyle = active ? `rgba(255,206,66,${active * (0.2 + 0.08 * Math.sin(t * 3))})` : "rgba(24,25,29,.02)"; c.fill();
  c.strokeStyle = `rgba(24,25,29,${0.32 + active * 0.5})`; c.lineWidth = 1.5; c.stroke(); c.restore();
  const named = label && !(L.narrow && label.length > 10);
  icon(c, "plus", r.x, r.y - (named ? 11 : 0), L.narrow ? 18 : 22, `rgba(24,25,29,${0.5 + active * 0.5})`);
  if (named) text(c, font, label, r.x, r.y + (L.narrow ? 16 : 20), L.narrow ? 11 : 14, `rgba(24,25,29,${0.66 + active * 0.34})`, 500, "center");
}

/* ---------- the made tools: each piece is first an outline, then the real thing on the same spot ---------- */
/** paint draws the finished piece with its corner at 0,0. s = seconds since it was switched on. */
type Piece = Rect & { r: number; paint: (c: C, s: number) => void };
const piece = (x: number, y: number, w: number, h: number, paint: Piece["paint"], r = 12): Piece => ({ x, y, w, h, r, paint });
const fill = (c: C, x: number, y: number, w: number, h: number, r: number, col: string) => { box(c, x, y, w, h, r); c.fillStyle = col; c.fill(); };
const SOFT = "rgb(243,243,240)", LINE = "rgba(24,25,29,.14)";
/** A state label that turns green once it is done. */
function state(c: C, font: string, right: number, y: number, size: number, from: string, to: string, k: number) {
  const s = k > 0.5 ? to : from, done = k > 0.5;
  c.font = `600 ${size}px ${font}`;
  const tw = c.measureText(s).width, extra = done ? size * 1.3 : 0, w = tw + extra + size * 1.5, h = size * 2.1, pop = 1 + Math.sin(Math.PI * k) * 0.12;
  c.save(); c.translate(right - w / 2, y); c.scale(pop, pop);
  fill(c, -w / 2, -h / 2, w, h, h / 2, done ? "rgb(219,243,229)" : "rgba(24,25,29,.08)");
  if (done) mark(c, -w / 2 + size * 1.2, 0, size * 0.75, true, css(LEAF));
  text(c, font, s, -tw / 2 + extra / 2, size * 0.05, size, done ? "rgb(18,98,58)" : MUTED, 600); c.restore();
}

function pieces(idea: Idea, font: string, n: boolean): Piece[] {
  const { w: W, h: H } = layout(n).panel, head = n ? 48 : 62, m = n ? 13 : 22, g = n ? 8 : 12, top = head + m, bw = W - m * 2;
  const T = (c: C, s: string, x: number, y: number, size: number, col = css(INK), weight = 500, align: CanvasTextAlign = "left") => text(c, font, s, x, y, size, col, weight, align);
  const small = n ? 11.5 : 13, body = n ? 13 : 15;
  const bar = piece(0, 0, W, head, (c, s) => {
    c.save(); c.beginPath(); c.roundRect(0, 0, W, head, [18, 18, 0, 0]); c.fillStyle = css(YELLOW); c.fill(); c.restore();
    const i = n ? 28 : 36;
    fill(c, m, (head - i) / 2, i, i, i * 0.28, css(INK)); icon(c, idea.icon, m + i / 2, head / 2, i * 0.56, css(YELLOW));
    T(c, fit(c, font, idea.name, n ? 15 : 19, 600, W - m * 3 - i - (n ? 62 : 84)), m + i + 11, head / 2, n ? 15 : 19, css(INK), 600);
    const on = seg(s, 0.1, 0.4), lw = n ? 52 : 64, lh = n ? 23 : 28;
    fill(c, W - m - lw, (head - lh) / 2, lw, lh, lh / 2, css(INK));
    c.beginPath(); c.arc(W - m - lw + lh * 0.48, head / 2, 3.5, 0, TAU); c.fillStyle = css(mixRGB([120, 122, 130], GREEN, on)); c.fill();
    T(c, on > 0.5 ? "Live" : "New", W - m - lh * 0.45, head / 2 + 0.5, n ? 11 : 13, "#fff", 600, "right");
  }, 18);

  if (idea.screen === "orders") {
    const rows = [["Asha Stores", "40 boxes, tea"], ["Cafe Milan", "12 kg coffee"], ["Green Mart", "25 cases, water"], ["Hotel Lotus", "60 towels"]].slice(0, n ? 3 : 4);
    const lw = n ? bw : 372, rh = n ? 44 : (H - top - m - g * 3) / 4, sx = n ? m : m + lw + 16, sw = n ? (bw - g) / 2 : bw - lw - 16;
    const sy = n ? top + 3 * (rh + g) : top, sh = n ? H - sy - m : (H - top - m - g) / 2;
    const doneAt = (i: number) => 1 + i * 0.6;
    const count = (s: number) => rows.filter((_, i) => s > doneAt(i) + 0.2).length;
    return [bar,
      ...rows.map(([who, what], i) => piece(m, top + i * (rh + g), lw, rh, (c, s) => {
        fill(c, 0, 0, lw, rh, 12, SOFT);
        T(c, who, 14, rh / 2 - (n ? 8 : 11), body, css(INK), 600); T(c, what, 14, rh / 2 + (n ? 9 : 11), small, MUTED);
        state(c, font, lw - 12, rh / 2, small, "New order", "Invoiced", seg(s, doneAt(i), 0.4));
      })),
      piece(sx, sy, sw, sh, (c, s) => {
        fill(c, 0, 0, sw, sh, 12, css(INK));
        T(c, "Invoices sent", 14, n ? 17 : 26, small, "rgba(255,255,255,.72)"); T(c, String(count(s) + 24), 14, sh - (n ? 21 : 42), n ? 25 : 54, "#fff", 600);
      }),
      piece(n ? sx + sw + g : sx, n ? sy : sy + sh + g, sw, sh, (c, s) => {
        fill(c, 0, 0, sw, sh, 12, SOFT); T(c, "This week", 14, n ? 17 : 26, small, MUTED);
        const k = out(seg(s, 0.4, 1.4)), full = sh - (n ? 38 : 66), base = sh - (n ? 9 : 16), step = (sw - 28) / 5;
        [0.35, 0.5, 0.46, 0.72, 1].forEach((v, i) => { const bh = full * mix(0.2, v, k); fill(c, 14 + i * step, base - bh, step - 6, bh, 4, i === 4 ? css(YELLOW) : "rgba(24,25,29,.2)"); });
      })];
  }

  if (idea.screen === "shifts") {
    const people = ["Meera", "Arjun", "Sana", "Dev"].slice(0, n ? 3 : 4), days = ["M", "T", "W", "T", "F", "S"];
    const foot = n ? 46 : 54, dh = n ? 20 : 24, ly = top + dh, rh = (H - ly - m - foot - g * people.length) / people.length;
    const nx = n ? 63 : 98, dw = (bw - nx - 8) / 6;
    const plan: [number, number][][] = [[[0, 2], [4, 1]], [[1, 2], [5, 1]], [[0, 1], [2, 2]], [[2, 1], [4, 2]]];
    // One shift lands on someone who is already busy, and moves to someone who is free.
    const lane = (i: number) => -(rh + g) * (people.length - i) + 7;
    const shift = (c: C, x: number, y: number, len: number, h: number, col: string) => fill(c, x + 2, y, len * dw - 4, h, 7, col);
    return [bar,
      ...people.map((p, i) => piece(m, ly + i * (rh + g), bw, rh, (c) => {
        fill(c, 0, 0, bw, rh, 12, SOFT); T(c, p, 13, rh / 2, body, css(INK), 600);
        if (!i) days.forEach((d, j) => T(c, d, nx + (j + 0.5) * dw, -dh / 2 - 1, small, MUTED, 600, "center"));
        plan[i].forEach(([d, len]) => shift(c, nx + d * dw, 7, len, rh - 14, "rgb(206,204,197)"));
      })),
      piece(m, H - m - foot, bw, foot, (c, s) => {
        // Drawn from here so it passes over the lanes above
        shift(c, nx + 3 * dw, mix(lane(2), lane(1), both(seg(s, 1.3, 0.9))), 1, rh - 14, css(YELLOW));
        const ok = seg(s, 2.2, 0.4);
        fill(c, 0, 0, bw, foot, 12, css(INK));
        T(c, ok > 0.5 ? "Every shift covered" : "Finding who is free", 16, foot / 2, body, "#fff", 600);
        if (ok > 0) { c.save(); c.globalAlpha *= ok; state(c, font, bw - 13, foot / 2, small, "Team told", "Team told", 0.5 + ok / 2 + 0.001); c.restore(); }
      })];
  }

  if (idea.screen === "quote") {
    const opts: [string, number, number][] = [["Size", 0.3, 0.72], ["Quantity", 0.2, 0.55], ["Finish", 0.5, 0.86]];
    const lw = n ? bw : 330, ph = n ? 74 : H - top - m, rh = n ? (H - top - m - ph - g * 3) / 3 : (H - top - m - g * 2) / 3;
    const knob = (i: number, s: number) => mix(opts[i][1], opts[i][2], both(seg(s, 0.7 + i * 0.6, 0.9)));
    const px = n ? m : m + lw + 16, py = n ? H - m - ph : top, pw = n ? bw : bw - lw - 16;
    return [bar,
      ...opts.map(([o], i) => piece(m, top + i * (rh + g), lw, rh, (c, s) => {
        fill(c, 0, 0, lw, rh, 12, SOFT);
        const v = knob(i, s), x0 = n ? 92 : 16, x1 = lw - 18, y = n ? rh / 2 : rh * 0.68, x = mix(x0, x1, v);
        T(c, o, 14, n ? rh / 2 : rh * 0.32, body, css(INK), 600);
        fill(c, x0, y - 3, x1 - x0, 6, 3, LINE); fill(c, x0, y - 3, x - x0, 6, 3, css(INK));
        c.beginPath(); c.arc(x, y, n ? 9 : 12, 0, TAU); c.fillStyle = css(YELLOW); c.fill(); c.strokeStyle = css(INK); c.lineWidth = 2.5; c.stroke();
      })),
      piece(px, py, pw, ph, (c, s) => {
        const total = Math.round((900 + knob(0, s) * 1400 + knob(1, s) * 1900 + knob(2, s) * 700) / 5) * 50, sent = seg(s, 3.1, 0.4);
        fill(c, 0, 0, pw, ph, 12, css(INK));
        T(c, "Your quote", 16, n ? 21 : 30, small, "rgba(255,255,255,.72)"); T(c, `₹${total.toLocaleString("en-US")}`, 16, n ? 49 : 78, n ? 27 : 43, "#fff", 600);
        if (!n) ["Materials", "Labour", "Delivery"].forEach((l, i) => {
          const y = 142 + i * 32, v = [0.8, 0.6, 0.3][i] * mix(0.4, 1, (knob(0, s) + knob(1, s)) / 1.27);
          T(c, l, 16, y, 13, "rgba(255,255,255,.72)"); fill(c, 92, y - 3, pw - 108, 6, 3, "rgba(255,255,255,.16)"); fill(c, 92, y - 3, (pw - 108) * v, 6, 3, css(YELLOW));
        });
        const bh = n ? 36 : 44, w = n ? 106 : pw - 32, x = pw - 16 - w, y = n ? (ph - bh) / 2 : ph - bh - 16, press = Math.sin(Math.PI * seg(s, 2.9, 0.4)) * 2;
        fill(c, x + press, y + press, w - press * 2, bh - press * 2, bh / 2, css(sent > 0.5 ? GREEN : YELLOW));
        T(c, sent > 0.5 ? "Quote sent" : "Send quote", x + w / 2, y + bh / 2, n ? 13 : 15, css(INK), 600, "center");
      })];
  }

  // The visitor's own: a board that could hold anything.
  const cw = (bw - g * 2) / 3, ch = n ? 62 : 92, cy = top + ch + g, lh = H - cy - m;
  return [bar,
    ...([["To do", 9, 2], ["Doing", 3, 4], ["Done", 12, 18]] as [string, number, number][]).map(([l, a, b], i) => piece(m + i * (cw + g), top, cw, ch, (c, s) => {
      fill(c, 0, 0, cw, ch, 12, i === 2 ? css(INK) : SOFT);
      T(c, l, 13, n ? 18 : 25, small, i === 2 ? "rgba(255,255,255,.72)" : MUTED);
      T(c, String(Math.round(mix(a, b, out(seg(s, 0.8, 2.4))))), 13, ch - (n ? 20 : 30), n ? 23 : 34, i === 2 ? "#fff" : css(INK), 600);
    })),
    piece(m, cy, bw, lh, (c, s) => {
      fill(c, 0, 0, bw, lh, 12, SOFT); T(c, "Work done", 14, n ? 18 : 25, small, MUTED);
      const vals = [0.2, 0.32, 0.28, 0.46, 0.55, 0.5, 0.72, 0.8, 1], x0 = 16, x1 = bw - 18, y0 = lh - 16, up = lh - (n ? 52 : 70), k = seg(s, 0.6, 2.6) * (vals.length - 1);
      const p = (i: number) => ({ x: mix(x0, x1, i / (vals.length - 1)), y: y0 - vals[i] * up });
      for (const g3 of [0, 0.5, 1]) fill(c, x0, y0 - g3 * up, x1 - x0, 1, 0, LINE);
      const j = Math.min(vals.length - 2, Math.floor(k)), a = p(j), b = p(j + 1), e = { x: mix(a.x, b.x, k - j), y: mix(a.y, b.y, k - j) };
      c.beginPath(); c.moveTo(p(0).x, p(0).y); for (let i = 1; i <= j; i++) c.lineTo(p(i).x, p(i).y); c.lineTo(e.x, e.y);
      c.strokeStyle = css(INK); c.lineWidth = 3; c.lineCap = c.lineJoin = "round"; c.stroke();
      c.beginPath(); c.arc(e.x, e.y, 7, 0, TAU); c.fillStyle = css(YELLOW); c.fill(); c.lineWidth = 2.5; c.stroke();
    })];
}

/* ---------- the drawing ---------- */
const DRAW_FROM = 0.95, DRAW_FOR = 3.7;
/** When piece i of n is drawn (step 3) and dropped in (step 4). */
const drawnAt = (i: number, n: number) => DRAW_FROM + (i / n) * DRAW_FOR;
const setAt = (i: number, n: number) => 0.9 + (i / n) * 3.4;
/** A point k of the way around a rectangle, clockwise from its top left corner. */
function around(r: Rect, k: number): Pt {
  let d = k * 2 * (r.w + r.h);
  if (d <= r.w) return { x: r.x + d, y: r.y }; d -= r.w;
  if (d <= r.h) return { x: r.x + r.w, y: r.y + d }; d -= r.h;
  if (d <= r.w) return { x: r.x + r.w - d, y: r.y + r.h }; d -= r.w;
  return { x: r.x, y: r.y + r.h - d };
}
function sketch(c: C, p: Piece, k: number, col: string) {
  if (k <= 0) return;
  const edge = clamp(k / 0.75), inner = seg(k, 0.6, 0.4), len = 2 * (p.w + p.h);
  c.save(); c.strokeStyle = col; c.lineWidth = 1.6; c.lineCap = "round";
  if (edge < 1) c.setLineDash([len * edge, len]);
  box(c, p.x, p.y, p.w, p.h, p.r); c.stroke(); c.setLineDash([]);
  if (inner > 0) {
    // What goes here: a mark and two lines of text, or a crossed box for anything tall
    c.globalAlpha *= 0.62; c.lineWidth = 1.2; c.beginPath();
    if (p.h > 100) { c.moveTo(p.x + 14, p.y + 14); c.lineTo(p.x + 14 + (p.w - 28) * inner, p.y + 14 + (p.h - 28) * inner); c.moveTo(p.x + p.w - 14, p.y + 14); c.lineTo(p.x + p.w - 14 - (p.w - 28) * inner, p.y + 14 + (p.h - 28) * inner); }
    else {
      const q = Math.min(26, p.h * 0.45), y = p.y + p.h / 2;
      c.arc(p.x + 14 + q / 2, y, q / 2, -Math.PI / 2, -Math.PI / 2 + TAU * inner);
      for (const [dy, f] of [[-5, 0.5], [6, 0.32]]) { c.moveTo(p.x + 26 + q, y + dy); c.lineTo(p.x + 26 + q + (p.w - 50 - q) * f * inner, y + dy); }
    }
    c.stroke();
  }
  c.restore();
}
/** Arrows along the bottom and side, like a real drawing. */
function measure(c: C, font: string, r: Rect, k: number, narrow: boolean) {
  if (k <= 0 || narrow) return;
  const y = r.y + r.h / 2 + 24, half = (r.w / 2) * k;
  c.save(); c.globalAlpha *= Math.min(1, k * 2); c.strokeStyle = "rgba(24,25,29,.55)"; c.lineWidth = 1.2; c.beginPath();
  for (const d of [-1, 1]) { const x = r.x + d * half; c.moveTo(r.x + d * Math.min(half, 92), y); c.lineTo(x, y); c.moveTo(x, y - 7); c.lineTo(x, y + 7); c.moveTo(x - d * 7, y - 4); c.lineTo(x, y); c.lineTo(x - d * 7, y + 4); }
  c.stroke(); text(c, font, "Made to fit your work", r.x, y, 14, css(INK), 500, "center"); c.restore();
}
function pencil(c: C, p: Pt, size: number) {
  c.save(); c.translate(p.x, p.y); c.rotate(0.8); c.scale(size, size);
  c.fillStyle = "rgba(60,48,20,.16)"; c.fillRect(12, 4, 62, 11);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(15, -6.5); c.lineTo(15, 6.5); c.closePath(); c.fillStyle = "rgb(246,226,190)"; c.fill();
  c.beginPath(); c.moveTo(0, 0); c.lineTo(6, -2.6); c.lineTo(6, 2.6); c.closePath(); c.fillStyle = css(INK); c.fill();
  c.fillStyle = css(YELLOW); c.fillRect(15, -6.5, 46, 13); c.fillStyle = "rgba(24,25,29,.14)"; c.fillRect(15, 2.2, 46, 4.3);
  c.fillStyle = "rgb(214,218,232)"; c.fillRect(61, -6.5, 6, 13);
  c.beginPath(); c.roundRect(67, -6.5, 10, 13, [0, 4, 4, 0]); c.fillStyle = "rgb(255,134,120)"; c.fill();
  c.restore();
}

/** Where the request is written, letter by letter, and where the pencil is by then. */
function note(c: C, font: string, serif: string, L: Layout, idea: Idea, letters: number, draw: boolean): Pt {
  const n = L.narrow, size = n ? 27 : 38, lh = size * 1.14, max = L.note.w - (n ? 40 : 64), x = L.note.x - max / 2;
  c.font = `italic 400 ${size}px ${serif}`;
  const lines: string[] = [];
  for (const w of idea.ask.split(" ")) {
    const cur = lines[lines.length - 1];
    if (cur !== undefined && c.measureText(`${cur} ${w}`).width <= max) lines[lines.length - 1] = `${cur} ${w}`; else lines.push(w);
  }
  const y0 = L.note.y - ((lines.length - 1) * lh) / 2 + (n ? 14 : 18);
  if (draw) text(c, font, idea.lead, x, y0 - lh * 0.5 - (n ? 20 : 24), n ? 13 : 16, "rgba(24,25,29,.66)");
  let left = letters, tip: Pt = { x, y: y0 + size * 0.3 };
  c.font = `italic 400 ${size}px ${serif}`; c.textAlign = "left"; c.textBaseline = "middle"; c.fillStyle = css(INK);
  lines.forEach((l, i) => {
    if (left <= 0) return;
    const s = l.slice(0, left), y = y0 + i * lh;
    if (draw) c.fillText(s, x, y);
    tip = { x: x + c.measureText(s).width + 2, y: y + size * 0.3 }; left -= l.length + 1;
  });
  return tip;
}

/** A wire between a tool and the panel. Returns the point k of the way along. */
function wire(L: Layout, i: number): (k: number) => Pt {
  const a = L.links[i], p = L.panel, into = i < 2;
  const from = L.narrow ? { x: a.x, y: a.y + (into ? a.h / 2 : -a.h / 2) } : { x: a.x + (into ? a.w / 2 : -a.w / 2), y: a.y };
  const to = L.narrow ? { x: a.x * 0.6, y: p.y + (into ? -p.h / 2 : p.h / 2) } : { x: p.x + (into ? -p.w / 2 : p.w / 2), y: mix(a.y, p.y, 0.35) };
  const [s, e] = into ? [from, to] : [to, from];
  return (k) => { const u = k * k * (3 - 2 * k); return L.narrow ? { x: mix(s.x, e.x, u), y: mix(s.y, e.y, k) } : { x: mix(s.x, e.x, k), y: mix(s.y, e.y, u) }; };
}

/**
 * Draws idea `at` of `ideas`, `t` seconds in. `since` is the time since the film was started or
 * jumped, for the cards' entrance; `leave` (0-1) sends the wall away before the film starts over.
 */
export function draw(c: C, w: number, h: number, t: number, o: { ideas: Idea[]; at: number; since: number; leave: number; font: string; serif: string }) {
  const { ideas, at, since, leave, font, serif } = o, idea = ideas[at];
  c.clearRect(0, 0, w, h);
  const L = layout(w < 860), n = L.narrow, scale = n ? Math.min(w / 350, h / 560) : Math.min(w / 1180, h / 608);
  c.save(); c.translate(w / 2, h / 2); c.scale(scale, scale);
  const edgeX = w / 2 / scale + L.edge[0].w, step = stepAt(t), l = t - START[step];
  const during = (s: number) => t - START[s];
  const back = during(5), s5 = during(4), slot = L.slots[at];

  // How far each card has moved aside, and how high it rises when the wave passes.
  const aside = (r: Rect) => { const d = (Math.abs(r.x) / 520) * 0.25; return both(seg(during(1), 1.1 - d, 1)) * (1 - both(seg(back, 0.35 + d, 1))); };
  const wave = (r: Rect) => {
    const pulse = (s: number, d: number) => Math.sin(Math.PI * seg(s, d, 0.75));
    const near = Math.hypot(r.x - slot.x, r.y - slot.y) / (n ? 260 : 640);
    return Math.max(pulse(t, 1.6 + ((r.x + r.y * 0.6) / (n ? 420 : 1200) + 0.5) * 1.5), pulse(back, 1.9 + near * 1.1));
  };
  const place = (r: Rect, i: number): Rect => {
    const k = out(seg(since, 0.05 + (i % 7) * 0.06 + (i % 3) * 0.05, 0.9)), off = (1 - k) * (h / scale) + both(seg(leave, (i % 5) * 0.06, 0.7)) * (h / scale);
    return { ...r, y: r.y + off };
  };

  /* The wall */
  const shut = (r: Rect) => ({ ...r, x: mix(r.x, (r.x < 0 ? -1 : 1) * (edgeX + Math.abs(r.x) * 0.2), aside(r)) });
  L.slots.forEach((r, i) => {
    if (i === at) return;
    const p = place(shut(r), i + 3), done = i < at;
    if (done) tool(c, font, L, p, { ...ideas[i], role: "Made for you" }, true, wave(r)); else emptySlot(c, font, L, p, t, 0, i === 3 ? "Your idea" : "");
  });
  const face = (i: number) => (n ? { ...HAVE[i], name: HAVE[i].short ?? HAVE[i].name } : HAVE[i]);
  L.edge.forEach((r, i) => { if (!idea.links.includes(i)) tool(c, font, L, place(shut(r), i), face(i), false, wave(r)); });
  // The four it plugs into come alongside instead, and nudge up as each result arrives
  idea.links.forEach((i, j) => {
    const r = L.edge[i], live = s5 - 1.7 - (j - 2) * 0.3;
    const got = j > 1 && live > 0 && step === 4 ? 0.7 * Math.sin(Math.PI * seg(live % 1.5, 0, 0.6)) : 0;
    tool(c, font, L, place(mixRect(r, L.links[j], aside(r)), i), face(i), false, Math.max(wave(r) * (1 - aside(r)), got));
  });

  /* The wires: what it reads comes in dark, what it makes goes out yellow */
  const wired = out(seg(s5, 0.15, 0.9)) * (1 - seg(back, 0, 0.35));
  if (wired > 0) for (let i = 0; i < 4; i++) {
    const p = wire(L, i), into = i < 2, k = into ? wired : wired * seg(s5, 0.5, 0.7);
    if (k <= 0) continue;
    c.beginPath(); for (let j = 0; j <= 20; j++) { const q = p((j / 20) * k); if (j) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); }
    c.strokeStyle = into ? css(INK) : AMBER_LINE; c.lineWidth = 2.5; c.lineCap = "round"; c.stroke();
    if (s5 > 1.1 && k === 1) for (const d of [0, 0.5]) {
      const q = p(((s5 - 1.1 + (into ? 0 : 0.6) + (i % 2) * 0.3) / 1.5 + d) % 1);
      c.beginPath(); c.arc(q.x, q.y, n ? 4 : 5.5, 0, TAU); c.fillStyle = css(into ? INK : YELLOW); c.fill(); if (!into) { c.strokeStyle = AMBER_LINE; c.lineWidth = 2; c.stroke(); }
    }
  }
  if (!n && wired > 0) {
    c.globalAlpha = wired;
    text(c, font, "Uses what you have", L.links[0].x, L.links[0].y - 80, 14, css(INK), 500, "center"); text(c, font, "Sends results back", L.links[2].x, L.links[2].y - 80, 14, css(INK), 500, "center");
    c.globalAlpha = 1;
  }

  /* The new tool: an empty place, a note, a drawing, a working tool, and back to its place */
  const opened = both(seg(during(1), 1, 1)), grown = both(seg(during(2), 0.05, 0.85)), home = both(seg(back, 0.35, 1.05));
  let r = place(slot, at + 3);
  if (step > 0) r = mixRect(mixRect(slot, L.note, opened), L.panel, grown);
  if (home > 0) r = mixRect(L.panel, slot, home);
  if (step === 5 && leave > 0) r = place(slot, at + 3);

  if (opened < 0.02) emptySlot(c, font, L, r, t, seg(t, since < 2 ? 1.2 : 0.2, 0.8), n ? "Yours" : "Your own tool");
  else if (home >= 1) tool(c, font, L, r, { ...idea, role: "Made for you" }, true, wave(slot));
  else {
    const x = r.x - r.w / 2, y = r.y - r.h / 2, built = during(3), sheet = both(seg(built, 0.1, 1)), all = pieces(idea, font, n), count = all.length;
    shadow(c, x, y, r.w, r.h, 18, 0.8);
    // The drawing on tracing paper, with white filling it from the bottom up
    if (sheet < 1) {
      box(c, x, y, r.w, r.h, 18); c.fillStyle = TRACING; c.fill();
      c.save(); c.setLineDash(grown > 0 ? [] : [7, 6]); c.strokeStyle = css(INK, 0.85); c.lineWidth = 1.8; c.stroke(); c.restore();
    }
    const half = (from: number, to: number, line: string, paper: boolean) => {
      if (to <= from) return;
      c.save(); c.beginPath(); c.rect(x - 4, from, r.w + 8, to - from); c.clip();
      if (paper) { box(c, x, y, r.w, r.h, 18); c.fillStyle = css(mixRGB(WHITE, YELLOW, seg(home, 0.08, 0.4))); c.fill(); c.strokeStyle = EDGE; c.lineWidth = 1; c.stroke(); }
      c.globalAlpha = 1 - seg(home, 0, 0.45);
      c.translate(x, y); c.scale(r.w / L.panel.w, r.h / L.panel.h);
      all.forEach((p, i) => { if (built < setAt(i, count) + 0.5) sketch(c, p, seg(during(2), drawnAt(i, count), (DRAW_FOR / count) * 0.86), line); });
      c.restore();
    };
    const edge = y + r.h * (1 - sheet);
    if (step >= 2) { half(y - 4, edge, css(INK, 0.8), false); half(edge, y + r.h + 4, css(INK, 0.4), true); }
    // Each piece drops into its outline
    if (built > 0) {
      c.save(); c.translate(x, y); c.scale(r.w / L.panel.w, r.h / L.panel.h);
      const solid = 1 - seg(home, 0, 0.5);
      all.forEach((p, i) => {
        const k = seg(built, setAt(i, count), 0.65), e = out(k);
        if (k <= 0 || solid <= 0) return;
        c.save(); c.globalAlpha = Math.min(1, k * 4) * solid; c.translate(p.x + p.w / 2, p.y + p.h / 2 - (1 - e) * 74); c.scale(1 + (1 - e) * 0.07, 1 + (1 - e) * 0.07); c.translate(-p.w / 2, -p.h / 2);
        if (k < 1) shadow(c, 0, 0, p.w, p.h, p.r, 1 - e);
        p.paint(c, Math.max(0, s5)); c.restore();
      });
      c.restore();
    }
    // On the way home the tool becomes its own card
    if (home > 0.4) { c.save(); c.globalAlpha = seg(home, 0.45, 0.4); tool(c, font, L, r, { ...idea, role: "Made for you" }, true, 0); c.restore(); }
    measure(c, font, L.panel, both(seg(during(2), 3.9, 0.8)) * (1 - seg(during(4), 0, 0.4)), n);

    /* The request, and the pencil that writes and draws */
    const letters = Math.floor(seg(during(1), 2.05, Math.min(2.5, idea.ask.length * 0.062)) * idea.ask.length);
    if (opened > 0.6 && during(2) < 0.5) { c.globalAlpha = seg(opened, 0.6, 0.4) * (1 - seg(during(2), 0.05, 0.4)); note(c, font, serif, L, idea, letters, true); c.globalAlpha = 1; }
  }
  if (step >= 1 && step <= 3) {
    const rest = { x: n ? 120 : 330, y: h / scale / 2 + 80 }, start = note(c, font, serif, L, idea, 0, false), size = n ? 0.85 : 1.15;
    let p: Pt;
    if (step === 1) {
      const a = out(seg(l, 0.1, 0.9)), b = both(seg(l, 1.15, 0.8)), letters = Math.floor(seg(l, 2.05, Math.min(2.5, idea.ask.length * 0.062)) * idea.ask.length);
      p = l < 1.95 ? { x: mix(mix(rest.x, slot.x + 8, a), start.x, b), y: mix(mix(rest.y, slot.y + 12, a), start.y, b) } : note(c, font, serif, L, idea, letters, false);
    } else {
      const all = pieces(idea, font, n), ox = L.panel.x - L.panel.w / 2, oy = L.panel.y - L.panel.h / 2, each = DRAW_FOR / all.length;
      const tip = (i: number, k: number): Pt => { const q = around(all[i], k); return { x: ox + q.x, y: oy + q.y }; };
      const i = clamp(Math.floor((during(2) - DRAW_FROM) / each), 0, all.length - 1), k = (during(2) - drawnAt(i, all.length)) / each;
      if (during(2) < DRAW_FROM) { const a = note(c, font, serif, L, idea, 999, false), b = tip(0, 0), e = both(seg(l, 0.1, DRAW_FROM - 0.1)); p = { x: mix(a.x, b.x, e), y: mix(a.y, b.y, e) }; }
      else {
        // Follow the outline, then hop to the next one
        const line = tip(i, clamp(k / 0.645)), next = i + 1 < all.length ? tip(i + 1, 0) : line, hop = both(seg(k, 0.7, 0.3));
        p = { x: mix(line.x, next.x, hop), y: mix(line.y, next.y, hop) - Math.sin(Math.PI * hop) * 10 };
      }
      const away = both(seg(during(3), 0, 0.8)); p = { x: mix(p.x, rest.x + 200, away), y: mix(p.y, rest.y, away) };
    }
    pencil(c, p, size);
  }
  c.restore();
}
