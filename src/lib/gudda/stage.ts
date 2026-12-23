import { createRobot, REST, type Pose } from "./robot";
import { tall } from "./layout";
import type { Story } from "./story";

/**
 * Directs GUDDA through the whole section. The robot is one small canvas that flies between
 * places on the page, on a spring, so any scroll speed still gives a natural flight. A second,
 * lighter canvas behind it draws the work beam, sparks and confetti.
 *
 * Stops, from the top: the opening, the eight scenes, the promise, the service cards, the ask.
 * Outside the scenes a stop is an element marked `data-perch`.
 */
type Spot = { x: number; y: number; size: number; pose: Pose; beam?: { el: string; power: number } };
type Bit = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; hue: number; spin: number; paper: boolean };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const step = (p: number, from: number, to: number) => { const k = clamp((p - from) / (to - from)); return k * k * (3 - 2 * k); };
const pick = (list: string[], p: number, from: number, to: number) => list[Math.min(list.length - 1, Math.floor(clamp((p - from) / (to - from)) * list.length))];

export function startStage(root: HTMLElement, story: Story) {
  const layer = root.querySelector<HTMLElement>(".gd-layer")!, bot = root.querySelector<HTMLCanvasElement>(".gd-bot")!, fx = root.querySelector<HTMLCanvasElement>(".gd-fx")!;
  const track = root.querySelector<HTMLElement>(".gd-track")!, home = root.querySelector<HTMLElement>(".gd-home")!, board = root.querySelector<HTMLElement>(".gd-board")!;
  const parts = new Map(Array.from(board.querySelectorAll<HTMLElement>("[data-k]"), (e) => [e.dataset.k!, e]));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-stop]"));
  const robot = createRobot(bot);
  const c = fx.getContext("2d")!;

  let W = 0, H = 0, dpr = 1, size = 0, quality = Math.min(2, window.devicePixelRatio || 1);
  let raf = 0, before = 0, slow = 0, frames = 0, alive = true, seen = false, placed = false;
  const at = { x: 0, y: 0, s: 1, vx: 0, vy: 0 }, beam = { x: 0, y: 0, a: 0 };
  const mouse = { x: 0, y: 0, on: false };
  let lastPerch: Element | null = null, lastTop = 0, party = false, glad = 0, hover = false;
  const bits: Bit[] = [];
  const motes = Array.from({ length: 34 }, (_, i) => ({ x: (i * 0.618) % 1, y: (i * 0.377) % 1, z: 0.3 + ((i * 0.271) % 1) * 0.7 }));

  const resize = () => {
    W = layer.clientWidth; H = layer.clientHeight; dpr = Math.min(1.5, window.devicePixelRatio || 1);
    fx.width = Math.round(W * dpr); fx.height = Math.round(H * dpr);
    size = Math.round(Math.min(620, Math.max(260, W < 1000 ? Math.min(W * 0.86, 380) : H * 0.68)));
    bot.style.width = bot.style.height = `${size}px`;
    robot.resize(size, quality);
  };

  /** Where GUDDA works during scene i, and what it is doing p of the way through. */
  function work(i: number, p: number, box: DOMRect, top: DOMRect, now: number): Spot {
    const l = story.layout(), small = l === tall, k = box.width / l.W;
    const full = small ? home.clientHeight / robot.fill : Math.min(home.clientHeight * 1.12, home.clientWidth * 1.35);
    const r = home.getBoundingClientRect();
    let x = small ? r.left + r.width / 2 : Math.min(r.left + r.width / 2 + full * 0.06, box.left - full * 0.2), y = r.top + r.height / 2 - top.top, s = full;
    x -= top.left;
    const pose: Pose = { ...REST, turn: 0.45, look: [0.5, 0] };
    let target: Spot["beam"];
    const sway = Math.sin(now * 1.3);
    if (i === 0) {
      const seek = pick(["query", "row0", "client", "row1", "row2", "client", "scan"], p, 0.05, 0.62);
      target = { el: p > 0.64 ? "client" : seek, power: step(p, 0.02, 0.1) };
      Object.assign(pose, { prop: "lens", mood: p > 0.68 ? "happy" : "focus", right: [0.78 + sway * 0.12, 0.08 + Math.sin(now * 1.9) * 0.1, 0.78], look: [0.5, -0.1 + sway * 0.12] });
    } else if (i === 1) {
      const typing = 1 - step(p, 0.54, 0.6), wind = step(p, 0.58, 0.68) * (1 - step(p, 0.7, 0.74)), thrown = step(p, 0.7, 0.75) * (1 - step(p, 0.94, 1));
      target = { el: p < 0.3 ? "subject" : p < 0.62 ? "email" : "plane", power: 1 - step(p, 0.76, 0.86) };
      Object.assign(pose, {
        type: typing, mood: p > 0.72 ? "happy" : "focus", look: [0.5, typing > 0.5 ? -0.15 : 0.35], turn: 0.5 - wind * 0.35,
        left: [-0.34, -0.7, 0.82], right: [0.4 + wind * 0.55 + thrown * 0.85, -0.7 + wind * 1.1 + thrown * 0.95, 0.82 - wind * 0.9 - thrown * 0.3],
      });
      if (typing < 0.5) pose.left = REST.left;
    } else if (i === 2) {
      const answering = step(p, 0.66, 0.72) * (1 - step(p, 0.84, 0.9));
      target = { el: pick(["reply", "job0", "job1", "job2", "job3", "needs", "answer"], p, 0.18, 0.84), power: step(p, 0.18, 0.26) };
      Object.assign(pose, { mood: p > 0.82 ? "happy" : "listen", turn: 0.3, nod: p > 0.3 && answering < 0.5 ? 1 : 0, type: answering, right: answering > 0.5 ? [0.4, -0.7, 0.82] : [1.2, 0.46, 0.2], left: answering > 0.5 ? [-0.34, -0.7, 0.82] : REST.left });
      x -= full * 0.03;
    } else if (i === 3) {
      const found = p > 0.62;
      target = { el: pick(["job0", "job1", "job2", "job3"], p, found ? 0.62 : 0.2, found ? 0.88 : 0.58), power: step(p, 0.18, 0.26) };
      Object.assign(pose, found ? { mood: "happy", right: [1.28, -0.12 + sway * 0.08, 0.55] } : { mood: "think", turn: 0.28, right: [0.42, 0.02, 0.86], left: [-0.02, -0.62, 0.72], look: [0.55, 0.25 + sway * 0.15] });
    } else if (i === 4) {
      target = { el: pick(["start", "brain", "job2", "job0", "job1", "job3"], p, 0.14, 0.78), power: step(p, 0.1, 0.18) };
      Object.assign(pose, { prop: "pen", mood: p > 0.84 ? "proud" : "focus", right: [1.0 + Math.sin(now * 3.1) * 0.12, 0.1 + Math.sin(now * 2.3) * 0.2, 0.62], turn: 0.5 });
      if (!small) { y -= full * 0.03; x += full * 0.02; }
    } else if (i === 5) {
      const n = clamp((p - 0.1) / 0.69) * 6, push = Math.pow(Math.max(0, Math.sin((n % 1) * Math.PI)), 2);
      target = { el: `app${Math.min(5, Math.floor(n))}`, power: step(p, 0.06, 0.12) * (1 - step(p, 0.84, 0.92)) };
      Object.assign(pose, { prop: "plug", mood: p > 0.82 ? "happy" : "focus", turn: 0.55, right: [0.82 + push * 0.42, -0.22 + push * 0.12, 0.72] });
      x += full * 0.02 * push;
    } else if (i === 6) {
      target = { el: pick(["start", "brain", "job2", "job0", "job1", "job3"], (now * 0.22) % 1, 0, 1), power: 0.45 };
      Object.assign(pose, { conduct: 1, mood: "proud", turn: 0.36, look: [0.45, sway * 0.15] });
      x -= full * 0.04;
    } else {
      // Into the dashboard, next to the result.
      const [hx, hy, hw, hh] = l.hero, go = step(p, 0.02, 0.1);
      const tx = box.left - top.left + (hx + hw / 2) * k, ty = box.top - top.top + (hy + hh / 2) * k, ts = Math.min((hh * k) / robot.fill * 0.94, hw * k * 1.75);
      x += (tx - x) * go; y += (ty - y) * go; s += (ts - s) * go;
      Object.assign(pose, { cheer: step(p, 0.14, 0.2), mood: "happy", turn: 0, look: [0, 0.1] });
    }
    if (small && i < 7) { pose.turn *= -0.55; pose.look = [-pose.look[0] * 0.5, -0.75]; }
    return { x, y, size: s, pose, beam: target };
  }

  /** Where GUDDA is outside the scenes: on the perch of the panel being read. */
  function rest(panel: HTMLElement, top: DOMRect): Spot {
    const name = panel.dataset.stop!, chosen = panel.querySelector<HTMLElement>('[data-on="true"]');
    const perch = chosen ?? panel.querySelector<HTMLElement>("[data-perch]")!, r = perch.getBoundingClientRect();
    if (perch === lastPerch) at.y += (r.top - top.top - lastTop) * 0.9; // ride along with the page
    lastPerch = perch; lastTop = r.top - top.top;
    let x = r.left + r.width / 2 - top.left, y = r.top + r.height / 2 - top.top, s = Math.min(r.height / robot.fill, r.width * 1.5);
    const pose: Pose = { ...REST };
    if (chosen) {
      // Sitting on the top edge of the active card, right-hand side.
      s = W < 700 ? 118 : 158;
      x = r.right - top.left - s * 0.34; y = r.top - top.top - s * 0.2;
      Object.assign(pose, { sit: 1, turn: -0.3, look: [-0.5, -0.6], mood: "happy", left: [-0.7, -1.1, 0.5], right: [0.62, -1.12, 0.45] });
    } else if (name === "open") {
      const cycle = (performance.now() / 1000) % 7;
      Object.assign(pose, { wave: cycle < 2.6 ? 1 : 0, mood: cycle < 3.2 ? "happy" : "calm", turn: W < 1000 ? 0 : -0.22, look: W < 1000 ? [0, 0.1] : [-0.3, 0] });
    } else if (name === "promise") {
      y = r.bottom - top.top - s * 0.3;
      Object.assign(pose, { sit: 1, mood: "listen", turn: -0.15, look: [-0.2, -0.55], left: [-0.66, -1.1, 0.5], right: [0.66, -1.1, 0.5] });
    } else if (name === "ask") {
      Object.assign(pose, { mood: "happy", look: [0, -0.35], left: [-1.15, -0.35, 0.6], right: [1.15, -0.35, 0.6] });
    }
    return { x, y, size: s, pose };
  }

  function burst(x: number, y: number, n: number, power: number) {
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.5, v = power * (0.45 + Math.random() * 0.75);
      bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 1.7 + Math.random() * 1.3, size: 4 + Math.random() * 5, hue: Math.floor(Math.random() * 4), spin: Math.random() * 6, paper: true });
    }
  }
  const COLOURS = ["95,230,255", "91,128,255", "157,112,255", "255,255,255"];

  function paint(dt: number, now: number, spot: Spot, top: DOMRect) {
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    c.globalCompositeOperation = "lighter";
    for (const m of motes) {
      const y = (((m.y - now * 0.012 * m.z) % 1) + 1) % 1, a = 0.32 * m.z * (0.5 + 0.5 * Math.sin(now * 1.4 + m.x * 40));
      c.fillStyle = `rgba(150,180,255,${a})`; c.beginPath(); c.arc(((m.x + Math.sin(now * 0.12 + m.y * 9) * 0.012) * W), y * H, 1 + m.z * 0.9, 0, 7); c.fill();
    }
    // The work beam: from the hand to whatever GUDDA is working on.
    const el = spot.beam && parts.get(spot.beam.el), k = 1 - Math.exp(-7 * dt);
    let want = 0;
    if (el && spot.beam) {
      const r = el.getBoundingClientRect(), tx = r.left + Math.min(r.width * 0.5, 90) - top.left, ty = r.top + Math.min(r.height / 2, 40) - top.top;
      if (beam.a < 0.02) { beam.x = tx; beam.y = ty; }
      beam.x += (tx - beam.x) * k; beam.y += (ty - beam.y) * k; want = spot.beam.power;
    }
    beam.a += (want - beam.a) * k;
    if (beam.a > 0.02) {
      const [hx, hy] = robot.hand(), sx = at.x + (hx - 0.5) * size * at.s, sy = at.y + (hy - 0.5) * size * at.s;
      const dx = beam.x - sx, dy = beam.y - sy, d = Math.hypot(dx, dy) || 1, wide = Math.min(30, d * 0.13), nx = (-dy / d) * wide, ny = (dx / d) * wide;
      const flick = 0.9 + 0.1 * Math.sin(now * 23);
      const g = c.createLinearGradient(sx, sy, beam.x, beam.y);
      g.addColorStop(0, `rgba(95,230,255,${0.42 * beam.a * flick})`); g.addColorStop(0.6, `rgba(91,128,255,${0.14 * beam.a})`); g.addColorStop(1, "rgba(143,99,255,0)");
      c.fillStyle = g; c.beginPath(); c.moveTo(sx, sy); c.lineTo(beam.x + nx, beam.y + ny); c.lineTo(beam.x - nx, beam.y - ny); c.fill();
      const h = c.createRadialGradient(beam.x, beam.y, 0, beam.x, beam.y, 54);
      h.addColorStop(0, `rgba(95,230,255,${0.2 * beam.a})`); h.addColorStop(1, "rgba(95,230,255,0)");
      c.fillStyle = h; c.fillRect(beam.x - 54, beam.y - 54, 108, 108);
      for (let i = 0; i < 4; i++) { const u = (now * 0.75 + i / 4) % 1; c.fillStyle = `rgba(190,245,255,${beam.a * Math.sin(u * Math.PI) * 0.85})`; c.beginPath(); c.arc(sx + dx * u, sy + dy * u, 1.7, 0, 7); c.fill(); }
    }
    // Sparks from the jets while flying.
    const speed = Math.hypot(at.vx, at.vy);
    if (speed > 160 && bits.length < 150) for (let i = 0; i < 2; i++) bits.push({ x: at.x + (Math.random() - 0.5) * size * at.s * 0.18, y: at.y + size * at.s * 0.36, vx: -at.vx * 0.08 + (Math.random() - 0.5) * 40, vy: 40 + Math.random() * 60, life: 0, max: 0.5 + Math.random() * 0.5, size: 1.2 + Math.random() * 1.8, hue: i, spin: 0, paper: false });
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i]; b.life += dt;
      if (b.life > b.max) { bits.splice(i, 1); continue; }
      const drag = Math.exp(-(b.paper ? 1.7 : 1) * dt); b.vx *= drag; b.vy = b.vy * drag + (b.paper ? 420 : 0) * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      const a = Math.min(1, (1 - b.life / b.max) * 2.2);
      c.globalCompositeOperation = b.paper ? "source-over" : "lighter"; c.fillStyle = `rgba(${COLOURS[b.hue]},${a})`;
      if (b.paper) { c.save(); c.translate(b.x, b.y); c.rotate(b.spin + b.life * 4); c.scale(1, Math.cos(b.life * 9 + b.spin)); c.fillRect(-b.size / 2, -b.size / 3, b.size, b.size * 0.66); c.restore(); }
      else { c.beginPath(); c.arc(b.x, b.y, b.size, 0, 7); c.fill(); }
    }
  }

  function frame(ms: number) {
    raf = requestAnimationFrame(frame);
    const raw = (ms - before) / 1000; before = ms;
    const dt = clamp(raw, 0.001, 0.05), now = ms / 1000;
    // Drop the resolution on slow machines, once it is clearly slow.
    if (raw < 0.2) { slow += raw; if (++frames === 50) { if (slow / 50 > 0.024 && quality > 1) { quality = Math.max(1, quality - 0.5); robot.resize(size, quality); } slow = frames = 0; } }

    const top = layer.getBoundingClientRect(), tr = track.getBoundingClientRect();
    let spot: Spot, inScene = -1, p = 0;
    if (tr.top < H * 0.5 && tr.bottom > H * 0.72) {
      const time = Math.min(7.999, story.time());
      inScene = Math.floor(time); p = time - inScene;
      spot = work(inScene, p, board.getBoundingClientRect(), top, now);
      // Until the scenes are pinned, travel with them.
      const lead = tr.top > 0 ? tr.top : tr.bottom < H ? tr.bottom - H : 0;
      if (lastPerch === track) at.y += (lead - lastTop) * 0.9;
      lastPerch = track; lastTop = lead;
    } else {
      let panel = panels[0];
      for (const s of panels) if (s.getBoundingClientRect().top < H * 0.62) panel = s;
      spot = rest(panel, top);
    }

    // One burst of confetti each time the last scene is reached.
    if (inScene === 7 && p > 0.16) { if (!party && Math.hypot(at.x - spot.x, at.y - spot.y) < 60) { party = true; burst(at.x, at.y - size * at.s * 0.2, W < 700 ? 60 : 120, W < 700 ? 480 : 760); } } else if (inScene !== 7) party = false;
    glad = Math.max(0, glad - dt);
    if (glad > 0 || hover) spot.pose = { ...spot.pose, mood: "happy", cheer: spot.pose.sit ? 0 : 1, wave: spot.pose.sit ? 1 : 0 };

    // Critically damped spring towards the spot.
    const f = 5.2;
    if (!placed) { Object.assign(at, { x: spot.x, y: spot.y + 60, s: (spot.size / size) * 0.7 }); placed = true; }
    at.vx += (f * f * (spot.x - at.x) - 2 * f * at.vx) * dt; at.vy += (f * f * (spot.y - at.y) - 2 * f * at.vy) * dt;
    at.x += at.vx * dt; at.y += at.vy * dt; at.s += (spot.size / size - at.s) * (1 - Math.exp(-4.6 * dt));

    const big = Math.max(120, size * at.s);
    robot.point(mouse.on ? clamp((mouse.x - at.x) / (W * 0.5), -1, 1) : 0, mouse.on ? clamp((at.y - mouse.y) / (H * 0.5), -1, 1) : 0);
    robot.set(spot.pose);
    robot.update(dt, clamp(at.vx / big / 2.2, -1.3, 1.3), clamp(at.vy / big / 3, -1, 1));
    const show = at.y > -big && at.y < H + big;
    if (show) robot.render();
    bot.style.transform = `translate3d(${(at.x - size / 2).toFixed(2)}px,${(at.y - size / 2).toFixed(2)}px,0) scale(${at.s.toFixed(4)})`;
    paint(dt, now, spot, top);
  }

  const play = () => { if (!raf && seen && !document.hidden && alive) { before = performance.now(); raf = requestAnimationFrame(frame); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const sync = () => (seen && !document.hidden ? play() : stop());

  const near = (e: PointerEvent) => { const b = layer.getBoundingClientRect(); return Math.hypot(e.clientX - b.left - at.x, e.clientY - b.top - at.y) < size * at.s * 0.32; };
  const busy = (e: Event) => !!(e.target as HTMLElement).closest("a,button");
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    const b = layer.getBoundingClientRect();
    mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; mouse.on = true;
    hover = !!(e.target as HTMLElement).closest?.("[data-cheer]");
    root.style.cursor = !busy(e) && near(e) ? "pointer" : "";
  };
  const onLeave = () => { mouse.on = hover = false; };
  const onTap = (e: MouseEvent) => { if (busy(e) || !near(e as PointerEvent)) return; robot.spin(); glad = 1.6; burst(at.x, at.y - size * at.s * 0.2, 26, 420); };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { rootMargin: "80px" });
  const ro = new ResizeObserver(resize);

  resize();
  root.addEventListener("pointermove", onMove, { passive: true }); root.addEventListener("pointerleave", onLeave); root.addEventListener("click", onTap);
  document.addEventListener("visibilitychange", sync);
  ro.observe(layer);
  // Shaders compile in the background; the still picture stays until then.
  robot.ready().catch(() => undefined).then(() => { if (!alive) return; root.dataset.ready = "true"; io.observe(root); });

  return () => {
    alive = false; stop(); io.disconnect(); ro.disconnect();
    root.removeEventListener("pointermove", onMove); root.removeEventListener("pointerleave", onLeave); root.removeEventListener("click", onTap);
    document.removeEventListener("visibilitychange", sync);
    delete root.dataset.ready; robot.dispose();
  };
}
