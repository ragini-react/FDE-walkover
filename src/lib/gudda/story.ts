import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { demo, steps } from "@/content/gudda";
import { links, tall, wide, type Box, type Layout } from "./layout";

gsap.registerPlugin(ScrollTrigger);

/**
 * The eight scenes as one GSAP timeline, tied to the scroll position. One unit of time is
 * one scene, so scene 3 runs from 2 to 3. Pieces hand over inside the same move: the search
 * result becomes the email's recipient, the sent plane comes back as the reply, the reply's
 * four lines become problems, then workflow steps, then finished jobs.
 */
export type Story = { time: () => number; layout: () => Layout; destroy: () => void };
export const WIDE = "(min-width: 1000px)";

const IN = "power3.out", MOVE = "power3.inOut";
const pos = ([x, y, width, height]: Box) => ({ x, y, width, height });

export function createStory(root: HTMLElement, onScene: (i: number) => void): Story {
  const board = root.querySelector<HTMLElement>(".gd-board")!, wrap = board.parentElement!, track = root.querySelector<HTMLElement>(".gd-track")!;
  const parts = new Map<string, HTMLElement>();
  board.querySelectorAll<HTMLElement>("[data-k]").forEach((e) => parts.set(e.dataset.k!, e));
  const $ = (k: string) => parts.get(k)!;
  const caps = Array.from(root.querySelectorAll<HTMLElement>(".gd-cap"));
  const bars = Array.from(root.querySelectorAll<HTMLElement>(".gd-rail i"));
  let layout = wide, tl: gsap.core.Timeline | null = null, scene = -1;

  /** Fit the window into the space it has. */
  const fit = () => {
    const s = Math.min(wrap.clientWidth / layout.W, wrap.clientHeight / layout.H, layout === wide ? 1.25 : 1.9);
    board.style.setProperty("--fit", String(Math.max(0.3, s)));
  };

  const build = (l: Layout) => {
    layout = l;
    board.style.width = `${l.W}px`; board.style.height = `${l.H}px`;
    board.dataset.layout = l === wide ? "wide" : "tall";
    fit();
    const four = [0, 1, 2, 3] as const, X = l === wide ? 1 : 0.5;

    // Starting positions.
    const place: Record<string, Box> = {
      search: l.search, row0: l.rows[0], row1: l.rows[2], row2: l.rows[3], client: l.rows[1], site: l.site, mail: l.mail, post: l.post, reply: l.reply,
      needs: l.needs, answer: l.answer, total: l.total, start: l.start, brain: l.brain, panel: l.panel, count: l.count, big: l.big, chart: l.chart,
    };
    const all = [...Object.keys(place), "links", "plane", ...four.map((i) => `job${i}`), ...demo.apps.map((_, i) => `app${i}`)];
    gsap.set(all.map($), { autoAlpha: 0 });
    for (const [k, b] of Object.entries(place)) gsap.set($(k), pos(b));
    four.forEach((i) => gsap.set($(`job${i}`), pos(l.asks[i])));
    const seats = [l.start, l.brain, l.nodes[2], l.nodes[0], l.nodes[1], l.nodes[3]];
    seats.forEach(([x, y, w, h], i) => gsap.set($(`app${i}`), { x: x + 6, y: y + h + (l === wide ? 4 : 2), width: w - 12, height: l.chip }));
    $("links").setAttribute("viewBox", `0 0 ${l.W} ${l.H}`);
    const paths = links(l), line = (i: number, c: string) => board.querySelector<SVGPathElement>(`[data-link="${i}"] .${c}`)!;
    paths.forEach((d, i) => ["plan", "live", "run"].forEach((c) => line(i, c).setAttribute("d", d)));
    const plans = paths.map((_, i) => line(i, "plan")), lives = paths.map((_, i) => line(i, "live")), runs = paths.map((_, i) => line(i, "run"));
    gsap.set([...plans, ...lives], { strokeDashoffset: 1 });
    gsap.set(runs, { opacity: 0 });
    gsap.set(["jobM0", "jobM1", "jobM2", "jobM3", "jobB0", "jobB1", "jobB2", "jobB3", "state1", "state2", "state3", "state0", "build", "log", "countB", "posted"].map($), { autoAlpha: 0 });

    const t = gsap.timeline({ defaults: { duration: 0.14, ease: IN } });
    const show = (k: string | string[], at: number, from: gsap.TweenVars = { y: "+=22" }, extra: gsap.TweenVars = {}) =>
      t.from((Array.isArray(k) ? k : [k]).map($), { ...from, duration: 0.16, ...extra }, at).to((Array.isArray(k) ? k : [k]).map($), { autoAlpha: 1, duration: 0.1, ease: "none", stagger: extra.stagger }, at);
    const hide = (k: string | string[], at: number, to: gsap.TweenVars = {}) =>
      t.to((Array.isArray(k) ? k : [k]).map($), { autoAlpha: 0, duration: 0.1, ease: "power2.in", ...to }, at);
    const write = (k: string, text: string, at: number, duration: number) => {
      const n = { v: 0 }, el = $(k);
      el.textContent = "";
      t.to(n, { v: text.length, duration, ease: "none", onUpdate: () => { el.textContent = text.slice(0, Math.round(n.v)); } }, at);
    };
    const count = (k: string, to: number, at: number, duration: number) => {
      const n = { v: 0 }, el = $(k);
      el.textContent = "0";
      t.to(n, { v: to, duration, ease: "power2.out", onUpdate: () => { el.textContent = String(Math.round(n.v)); } }, at);
    };
    const state = (i: number, at: number) => { if (i) t.to($(`state${i - 1}`), { autoAlpha: 0, y: -8, duration: 0.05 }, at); t.fromTo($(`state${i}`), { y: 8 }, { autoAlpha: 1, y: 0, duration: 0.07 }, at + 0.03); };

    // Captions.
    caps.forEach((c, i) => {
      if (i) t.fromTo(c, { y: 26 }, { y: 0, opacity: 1, duration: 0.13 }, i + 0.02); else gsap.set(c, { opacity: 1 });
      if (i < caps.length - 1) t.to(c, { y: -22, opacity: 0, duration: 0.1, ease: "power2.in" }, i + 0.92);
    });
    bars.forEach((b, i) => { gsap.set(b, { scaleX: 0 }); t.to(b, { scaleX: 1, duration: 1, ease: "none" }, i); });

    // 1. Discovery -------------------------------------------------------------
    gsap.set($("search"), { autoAlpha: 1 });
    write("query", demo.query, 0.02, 0.2);
    ["row0", "client", "row1", "row2"].forEach((k, i) => show(k, 0.2 + i * 0.045));
    show("site", 0.36, { x: `+=${40 * X}`, y: l === wide ? "+=0" : "+=20" });
    t.fromTo($("scan"), { top: "0%" }, { top: "100%", duration: 0.13, ease: "sine.inOut", repeat: 1, yoyo: true }, 0.44);
    [0, 1, 2].forEach((i) => t.from($(`find${i}`), { opacity: 0, x: -10, duration: 0.07 }, 0.5 + i * 0.07));
    t.fromTo($("ring"), { strokeDashoffset: 100 }, { strokeDashoffset: 8, duration: 0.16 }, 0.64); count("fit", 92, 0.64, 0.16);
    t.to(["row0", "row1", "row2"].map($), { opacity: 0.32, duration: 0.1 }, 0.6);
    state(0, 0.7);
    t.to($("client"), { "--on": 1, duration: 0.08 }, 0.68);
    hide(["row0", "row1", "row2"], 0.9, { x: "-=30", stagger: 0.015 }); hide("site", 0.9, { x: `+=${30 * X}` }); hide("search", 0.92, { y: "-=14" });
    t.to($("client"), { ...pos(l.client), duration: 0.2, ease: MOVE }, 0.93);

    // 2. Outreach --------------------------------------------------------------
    show("mail", 1.07, { y: "+=36", scale: 0.94 });
    write("subject", demo.subject, 1.14, 0.09); write("email", demo.email, 1.22, 0.32);
    show("post", 1.34, { x: `+=${36 * X}`, y: l === wide ? "+=0" : "+=20" });
    t.to($("posted"), { autoAlpha: 1, duration: 0.06 }, 1.52).from($("posted"), { scale: 0.7, duration: 0.09, ease: "back.out(3)" }, 1.52);
    t.to($("send"), { scale: 0.88, duration: 0.03, yoyo: true, repeat: 1, ease: "power1.inOut" }, 1.58);
    // The email folds into a plane and flies off.
    const [mx, my, mw, mh] = l.mail, px = mx + mw - 90, py = my + mh - 70;
    gsap.set($("plane"), { x: px, y: py, scale: 0.6, rotation: 0 });
    t.to($("mail"), { scale: 0.08, rotation: -14, x: mx + mw * 0.32, y: my + mh * 0.32, duration: 0.12, ease: "power2.in" }, 1.64).to($("mail"), { autoAlpha: 0, duration: 0.04 }, 1.73);
    t.to($("plane"), { autoAlpha: 1, scale: 1.25, duration: 0.07, ease: "back.out(2)" }, 1.68);
    state(1, 1.74);
    t.to($("plane"), { x: l.W - 30, duration: 0.24, ease: "power1.in" }, 1.75).to($("plane"), { y: l === wide ? -70 : 20, rotation: -12, duration: 0.24, ease: "power2.out" }, 1.75).to($("plane"), { autoAlpha: 0, duration: 0.05 }, 1.94);
    hide("post", 1.9, { x: `+=${30 * X}` });

    // 3. The reply -------------------------------------------------------------
    const [rx, ry, rw, rh] = l.reply;
    t.set($("plane"), { scaleX: -1.1, scaleY: 1.1, rotation: 14 }, 2.0).to($("plane"), { autoAlpha: 1, duration: 0.04 }, 2.03);
    t.to($("plane"), { x: rx + rw / 2 - 24, duration: 0.17, ease: "power2.out" }, 2.03).to($("plane"), { y: ry + rh / 2 - 24, duration: 0.17, ease: "power1.in" }, 2.03);
    t.to($("plane"), { autoAlpha: 0, scaleX: -0.3, scaleY: 0.3, duration: 0.05 }, 2.18);
    show("reply", 2.18, { scale: 0.5, y: "+=8" }); state(2, 2.2);
    four.forEach((i) => show(`job${i}`, 2.3 + i * 0.08, { y: "+=18", scale: 0.9 }));
    show("needs", 2.44, { x: `+=${30 * X}`, y: l === wide ? "+=0" : "+=16" });
    [0, 1, 2].forEach((i) => t.from($(`need${i}`), { opacity: 0, x: -10, duration: 0.07 }, 2.52 + i * 0.07));
    show("answer", 2.74, { scale: 0.6, y: "+=10" });
    hide(["reply", "needs", "answer"], 2.92, { y: "-=14", stagger: 0.02 });

    // 4. The problems ----------------------------------------------------------
    four.forEach((i) => t.to($(`job${i}`), { ...pos(l.jobs[i]), duration: 0.22, ease: MOVE }, 2.97 + i * 0.025).to($(`job${i}`), { "--warm": 1, duration: 0.12 }, 3.1 + i * 0.03));
    four.forEach((i) => {
      t.to($(`jobM${i}`), { autoAlpha: 1, duration: 0.09 }, 3.22 + i * 0.08);
      t.fromTo($(`jobH${i}`), { scaleX: 0 }, { scaleX: demo.jobs[i].hours / 4, duration: 0.14 }, 3.24 + i * 0.08);
      t.fromTo($(`seg${i}`), { scaleX: 0 }, { scaleX: 1, duration: 0.1 }, 3.3 + i * 0.08);
      t.fromTo($(`jobOk${i}`), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.08 }, 3.64 + i * 0.05).to($(`job${i}`), { "--warm": 0, "--on": 1, duration: 0.08 }, 3.64 + i * 0.05);
    });
    show("total", 3.22); count("hours", 11, 3.3, 0.34);
    hide("total", 3.91, { y: "+=16" });

    // 5. The plan --------------------------------------------------------------
    four.forEach((i) => {
      const at = 3.95 + i * 0.03;
      t.to($(`jobM${i}`), { autoAlpha: 0, duration: 0.06 }, at).to($(`jobA${i}`), { autoAlpha: 0, duration: 0.08 }, at + 0.03);
      t.to($(`job${i}`), { ...pos(l.nodes[i]), "--on": 0, duration: 0.22, ease: MOVE }, at).fromTo($(`jobB${i}`), { y: 6 }, { autoAlpha: 1, y: 0, duration: 0.1 }, at + 0.12);
    });
    show("start", 4.14, { x: `-=${30 * X}` }); show("brain", 4.2, { scale: 0.7 });
    t.set($("links"), { autoAlpha: 1 }, 4.24);
    plans.forEach((p, i) => t.to(p, { strokeDashoffset: 0, duration: 0.1, ease: "power1.inOut" }, 4.3 + i * 0.095));
    show("panel", 4.3); [0, 1, 2].forEach((i) => t.from($(`note${i}`), { opacity: 0, y: 8, duration: 0.08 }, 4.42 + i * 0.12));

    // 6. The build -------------------------------------------------------------
    t.to($("notes"), { autoAlpha: 0, duration: 0.06 }, 4.98).to($("build"), { autoAlpha: 1, duration: 0.06 }, 5.03);
    show("count", 5.02, { scale: 0.85 }); t.set($("countA"), { autoAlpha: 1 }, 5);
    const linked = $("linked");
    linked.textContent = "0";
    demo.apps.forEach((_, i) => {
      const at = 5.1 + i * 0.115;
      show(`app${i}`, at, l === wide ? { x: -110, y: 330 } : { x: 260, y: -60 }, { ease: "power2.inOut" });
      t.from($(`line${i}`), { opacity: 0, duration: 0.05 }, at + 0.1);
      const n = { v: i };
      t.to(n, { v: i + 1, duration: 0.02, ease: "none", onUpdate: () => { linked.textContent = String(Math.round(n.v)); } }, at + 0.14);
      t.to($(`app${i}`), { "--on": 1, duration: 0.05 }, at + 0.14);
      if (i) t.to(lives[i - 1], { strokeDashoffset: 0, duration: 0.09, ease: "power1.inOut" }, at + 0.13);
    });

    // 7. Running ----------------------------------------------------------------
    t.to($("build"), { autoAlpha: 0, duration: 0.06 }, 5.98).to($("log"), { autoAlpha: 1, duration: 0.06 }, 6.03);
    t.to($("countA"), { autoAlpha: 0, duration: 0.05 }, 5.98).to($("countB"), { autoAlpha: 1, duration: 0.05 }, 6.03);
    t.to(runs, { opacity: 1, duration: 0.08 }, 6.02); count("runs", 128, 6.05, 0.8);
    ["start", "brain", "job2", "job0", "job1", "job3"].forEach((k, i) => t.to($(k), { "--on": 1, duration: 0.07 }, 6.1 + i * 0.1));
    demo.log.forEach((_, i) => t.from($(`log${i}`), { opacity: 0, y: 8, duration: 0.05 }, 6.14 + i * 0.11));

    // 8. The result --------------------------------------------------------------
    hide(["panel", "count"], 6.92, { y: "+=16" }); hide(["links"], 6.92); hide(demo.apps.map((_, i) => `app${i}`), 6.9, { stagger: 0.008 });
    hide(["start", "brain"], 6.93, { scale: 0.8 });
    four.forEach((i) => t.to($(`job${i}`), { ...pos(l.tiles[i]), duration: 0.22, ease: MOVE }, 6.97 + i * 0.02));
    state(3, 7.1);
    show("big", 7.12, { y: "+=26", scale: 0.94 }); count("saved", 11, 7.16, 0.26);
    show("chart", 7.2, { y: "+=26" });
    [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => t.from($(`col${i}`), { scaleY: 0, duration: 0.12 }, 7.26 + i * 0.03));
    t.set({}, {}, steps.length);

    const status = $("status");
    t.eventCallback("onUpdate", () => {
      const i = Math.min(steps.length - 1, Math.floor(t.time() + 0.02));
      if (i === scene) return;
      scene = i; status.textContent = steps[i].status; onScene(i);
    });
    ScrollTrigger.create({ animation: t, trigger: track, start: "top top", end: "bottom bottom", scrub: 0.7, invalidateOnRefresh: false });
    // The window rises into place while the section scrolls in.
    gsap.fromTo(board, { "--rise": 0 }, { "--rise": 1, ease: "none", scrollTrigger: { trigger: track, start: "top 85%", end: "top 10%", scrub: 0.4 } });
    tl = t;
    onScene(scene < 0 ? 0 : scene);
    return () => { tl = null; };
  };

  ScrollTrigger.config({ ignoreMobileResize: true });
  const mm = gsap.matchMedia();
  mm.add(WIDE, () => build(wide));
  mm.add(`not all and ${WIDE}`, () => build(tall));
  const ro = new ResizeObserver(fit); ro.observe(wrap);
  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return { time: () => tl?.time() ?? 0, layout: () => layout, destroy: () => { ro.disconnect(); mm.revert(); } };
}
