/**
 * Motion for the product demos. An element says when it moves with a cue such as
 * "in@1.2" (preset "in", starting 1.2 s into the demo) or "wipe@5/0.8" (lasting 0.8 s).
 * All cues in a demo are held on one clock, so it can pause, resume and jump to any moment.
 * The markup itself is the finished picture: with no cues playing, nothing is missing.
 */
const OUT = "cubic-bezier(0.33, 1, 0.68, 1)", BOTH = "cubic-bezier(0.65, 0, 0.35, 1)";

type Preset = { frames: Keyframe[]; secs: number; ease?: string; /** Emphasis only: leaves no trace before or after. */ brief?: true };

const presets = {
  in: { frames: [{ opacity: 0, translate: "0 14px" }, { opacity: 1, translate: "0 0" }], secs: 0.65 },
  drop: { frames: [{ opacity: 0, translate: "0 -18px", scale: 0.97 }, { opacity: 1, translate: "0 0", scale: 1 }], secs: 0.7 },
  /** Comes out of the product and settles in its place. */
  arrive: { frames: [{ opacity: 0, translate: "-4.5rem 0", scale: 0.9 }, { opacity: 1, offset: 0.45 }, { opacity: 1, translate: "0 0", scale: 1 }], secs: 0.8 },
  /** Makes room for itself, pushing what is below it down. */
  open: { frames: [{ opacity: 0, maxHeight: "0px", paddingBlock: "0px" }, { opacity: 1, maxHeight: "2.4rem" }], secs: 0.7 },
  pop: { frames: [{ opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.12, offset: 0.65 }, { opacity: 1, scale: 1 }], secs: 0.55 },
  wipe: { frames: [{ clipPath: "inset(-4px 100% -4px 0)" }, { clipPath: "inset(-4px -4px -4px 0)" }], secs: 0.9, ease: "linear" },
  grow: { frames: [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], secs: 0.9, ease: BOTH },
  /** Visible until this moment, gone after it. The element is hidden in the finished picture. */
  until: { frames: [{ opacity: 1 }, { opacity: 0 }], secs: 0.25 },
  /** Visible only for the length of the cue. */
  during: { frames: [{ opacity: 0 }, { opacity: 1, offset: 0.08 }, { opacity: 1, offset: 0.92 }, { opacity: 0 }], secs: 1.5, ease: "linear" },
  /** A dot running along a wire. A wire has no width when upright and no height when level, so one preset does both. */
  run: { frames: [{ left: "0%", top: "0%", opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { left: "100%", top: "100%", opacity: 0 }], secs: 0.8, ease: BOTH },
  back: { frames: [{ left: "100%", top: "100%", opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { left: "0%", top: "0%", opacity: 0 }], secs: 0.8, ease: BOTH },
  /** A highlight reading down a list. */
  sweep: { frames: [{ top: "0%", opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.9 }, { top: "82%", opacity: 0 }], secs: 2.3, ease: "linear" },
  /** The pointer arrives from below right. */
  point: { frames: [{ opacity: 0, translate: "70px 60px" }, { opacity: 1, offset: 0.25 }, { opacity: 1, translate: "0 0" }], secs: 1, ease: BOTH },
  press: { frames: [{ scale: 1 }, { scale: 0.92 }, { scale: 1 }], secs: 0.4, brief: true },
  lift: { frames: [{ scale: 1 }, { scale: 1.07 }, { scale: 1 }], secs: 0.8, ease: BOTH, brief: true },
  spin: { frames: [{ rotate: "0deg" }, { rotate: "540deg" }], secs: 3, ease: BOTH, brief: true },
  shake: { frames: Array.from({ length: 25 }, (_, i) => ({ rotate: `${i % 24 ? (i % 2 ? 1.6 : -1.6) : 0}deg` })), secs: 1.6, ease: "linear", brief: true },
} satisfies Record<string, Preset>;

export type Cue = `${keyof typeof presets}@${number}` | `${keyof typeof presets}@${number}/${number}`;
/** Spread onto an element: `<li {...cue("in@1.2", "press@4")}>`. */
export const cue = (...cues: Cue[]) => ({ "data-cue": cues.join(" ") });

/** Holds every cue under `root` on one clock. Call the result with a time in seconds; `stop` lets go of them. */
export function score(root: HTMLElement) {
  const all: Animation[] = [];
  root.querySelectorAll<HTMLElement>("[data-cue]").forEach((el) => {
    for (const one of el.dataset.cue!.split(" ")) {
      const [name, when] = one.split("@"), [start, secs] = when.split("/").map(Number);
      const p: Preset = presets[name as keyof typeof presets];
      const a = el.animate(p.frames, { delay: start * 1000, duration: (secs || p.secs) * 1000, easing: p.ease ?? OUT, fill: p.brief ? "none" : "both" });
      a.pause();
      all.push(a);
    }
  });
  return {
    seek: (t: number) => { for (const a of all) a.currentTime = t * 1000; },
    stop: () => { for (const a of all) a.cancel(); },
  };
}
