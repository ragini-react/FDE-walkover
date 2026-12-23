/**
 * Timelines for the blog's animated scenes, written as data on the element that moves:
 *   <g {...m({ o: 0, y: 12 }, [2.5, { o: 1, y: 0 }])}>
 * means "start hidden and 12px low; at 2.5s move to the normal position".
 * The markup itself is always the finished picture, so a scene is complete without
 * JavaScript and for visitors who prefer reduced motion. Scene.tsx plays the timelines.
 */
export type Pose = { x?: number | string; y?: number | string; s?: number; sx?: number; r?: number; o?: number; draw?: number };
/** [seconds from the start, pose to reach, seconds it takes, "io" to ease both ends] */
export type Step = [at: number, to: Pose, len?: number, ease?: "io"];

export const m = (from: Pose, ...steps: Step[]) => ({ "data-m": JSON.stringify([from, ...steps]) });
export const rise = (at: number, y = 14) => m({ o: 0, y }, [at, { o: 1, y: 0 }]);
export const pop = (at: number) => m({ o: 0, s: 0.4 }, [at, { o: 1, s: 1 }, 0.7]);
/** Needs pathLength={1} and className="sc-draw". */
export const draw = (at: number, len = 1.1) => m({ draw: 0 }, [at, { draw: 1 }, len, "io"]);
/** Set transform-origin on the element to choose the side it grows from. */
export const grow = (at: number, len = 1.1) => m({ sx: 0 }, [at, { sx: 1 }, len, "io"]);

const OUT = "cubic-bezier(0.215, 0.61, 0.355, 1)", BOTH = "cubic-bezier(0.645, 0.045, 0.355, 1)";
/** Seconds the scene takes to return to its opening pose at the end of each loop. */
const REWIND = 1.1;

/** Turns one element's timeline into Web Animations keyframes for a loop of `dur` seconds. */
export function keyframes(data: string, dur: number): Keyframe[] {
  const [from, ...steps] = JSON.parse(data) as [Pose, ...Step[]];
  const used = new Set([from, ...steps.map((s) => s[1])].flatMap((p) => Object.keys(p)));
  const moves = ["x", "y", "s", "sx", "r"].some((k) => used.has(k));
  const px = (v: number | string = 0) => (typeof v === "number" ? `${v}px` : v);
  const css = (p: Pose): Keyframe => ({
    ...(moves && { transform: `translate(${px(p.x)}, ${px(p.y)}) rotate(${p.r ?? 0}deg) scale(${(p.s ?? 1) * (p.sx ?? 1)}, ${p.s ?? 1})` }),
    ...(used.has("o") && { opacity: p.o ?? 1 }),
    ...(used.has("draw") && { strokeDashoffset: 1 - (p.draw ?? 1) }),
  });
  let pose = from, clock = 0;
  const out: Keyframe[] = [{ ...css(pose), offset: 0 }];
  for (const [at, to, len = 0.9, ease] of steps) {
    const start = Math.max(at, clock);
    out.push({ ...css(pose), offset: start / dur, easing: ease === "io" ? BOTH : OUT });
    pose = { ...pose, ...to };
    clock = start + len;
    out.push({ ...css(pose), offset: clock / dur });
  }
  out.push({ ...css(pose), offset: (dur - REWIND) / dur, easing: BOTH }, { ...css(from), offset: 1 });
  return out;
}
