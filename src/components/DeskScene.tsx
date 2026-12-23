"use client";
import { useImperativeHandle, useRef, type Ref } from "react";
import { attrs, blend, drift, POSES, type Drift, type Pose } from "@/lib/deskRig";

/** Shows `chapter`, `local` seconds in. `cue` changes whenever a chapter (re)starts; t and dt drive breathing and the clock. */
export type DeskHandle = { paint: (chapter: number, cue: number, local: number, t: number, dt: number) => void };

const last = POSES.length - 1;
/** First paint (server, no JavaScript, reduced motion): the happy ending. */
const first = attrs(POSES[last], { clock: 0.12, flow: 0.1 }, 0);

/** The person at their desk. The drawing is static; lib/deskRig moves its parts through the ref. */
export function DeskScene({ ref }: { ref: Ref<DeskHandle> }) {
  const parts = useRef<Record<string, SVGElement | null>>({});
  const state = useRef<{ from: Pose; now: Pose; cue: number } & Drift>({ from: POSES[last], now: POSES[last], cue: 0, clock: 0.12, flow: 0.1 });

  useImperativeHandle(ref, () => ({
    paint(chapter, cue, local, t, dt) {
      const s = state.current;
      // Always leave from wherever the person is now, so jumping between steps is as smooth as playing through.
      if (cue !== s.cue) { s.cue = cue; s.from = s.now; }
      s.now = blend(s.from, POSES[chapter], local);
      drift(s, s.now, dt);
      const next = attrs(s.now, s, t);
      for (const k in next) { const el = parts.current[k]; if (el) for (const a in next[k]) el.setAttribute(a, next[k][a]); }
    },
  }), []);

  const part = (k: string) => ({ ref: (el: SVGElement | null) => { parts.current[k] = el; }, ...first[k] });

  return (
    <svg viewBox="0 0 360 280" className="ds">
      <ellipse className="ds-floor" cx="180" cy="272" rx="176" ry="9" />

      {/* The thread of work, from the laptop to the screen */}
      <g className="ds-threads">
        <path className="ds-thread" {...part("thread")} />
        <path className="ds-thread is-done" {...part("threadDone")} />
        {[0, 1, 2, 3].map((i) => <circle key={i} className="ds-bead" r="3.2" {...part(`bead${i}`)} />)}
      </g>

      <circle className="ds-clock" cx="52" cy="46" r="19" />
      <path className="ds-hand" d="M52 46V36" {...part("clockH")} />
      <path className="ds-hand" d="M52 46V32" {...part("clockM")} />

      <g {...part("leaves")}><path className="ds-leaf" d="M318 196c-14-10-16-28-6-40 4 14 10 22 6 40zM318 196c10-14 26-16 34-8-12 4-20 6-34 8zM318 196c-2-18 4-34 16-40 0 16-4 28-16 40z" /></g>
      <path className="ds-pot" d="M304 196h28l-4 32h-20z" />

      <g {...part("cloud")}>
        <path className="ds-cloud" d="M182 58c-8 0-12-10-5-15-3-9 8-15 15-10 4-8 18-7 20 2 9-2 15 8 9 14 5 7-2 15-10 13-4 7-16 7-19 0-4 2-8 0-10-4z" />
        <path className="ds-scrawl" d="M186 46c6-6 10 6 16 0s10 6 16 0M188 56c5-4 9 4 14 0s9 4 14 0" />
        <circle className="ds-cloud" cx="168" cy="72" r="3" /><circle className="ds-cloud" cx="160" cy="80" r="2" />
      </g>

      {/* Chair and body, cut off at the desk so a lean never shows below it */}
      <defs><clipPath id="ds-desk-clip"><rect x="-40" y="-40" width="440" height="269" /></clipPath></defs>
      <g clipPath="url(#ds-desk-clip)">
        <rect className="ds-chair" x="70" y="124" width="120" height="112" rx="22" />
        <path className="ds-arm-o" {...part("armsBackO")} />
        <path className="ds-arm" {...part("armsBack")} />
        <g {...part("body")}>
          <path className="ds-torso" d="M82 246V174q0-34 48-34t48 34v72z" />
          <g {...part("head")}>
            <rect className="ds-skin" x="121" y="116" width="18" height="28" rx="6" />
            <circle className="ds-skin" cx="100" cy="94" r="6" /><circle className="ds-skin" cx="160" cy="94" r="6" />
            <circle className="ds-skin" cx="130" cy="92" r="30" />
            <path className="ds-ink" d="M100 92q-3-36 30-36t30 34q-10-16-32-14-18 2-28 16z" />
            <g {...part("blush")}><circle className="ds-blush" cx="110" cy="105" r="4.5" /><circle className="ds-blush" cx="150" cy="105" r="4.5" /></g>
            <path className="ds-ln" {...part("brows")} />
            <ellipse className="ds-ink" {...part("eyeL")} /><ellipse className="ds-ink" {...part("eyeR")} />
            <path className="ds-ln" d="M114 97q5-6 10 0M136 97q5-6 10 0" {...part("joy")} />
            <path className="ds-mouth" {...part("mouth")} />
            <g {...part("sweat")}><path className="ds-sweat" d="M163 68q-5 8 0 11 5-3 0-11z" /></g>
          </g>
        </g>
      </g>

      <rect className="ds-desk" x="14" y="228" width="332" height="10" rx="3" />
      <path className="ds-leg" d="M34 238v34M326 238v34" />

      <g {...part("mug")}>
        <path className="ds-steam" d="M44 194q-4-6 0-12M54 194q-4-6 0-12" />
        <rect className="ds-cup" x="36" y="200" width="26" height="28" rx="5" />
        <path className="ds-handle" d="M62 207h4a6 6 0 010 12h-4" />
      </g>

      {[0, 1, 2, 3].map((i) => (
        <g key={i} {...part(`sheet${i}`)}>
          <rect className="ds-sheet" x="-26" y="-6" width="52" height="12" rx="2" />
          <path className="ds-sheet-ln" d="M-19 0h22" />
        </g>
      ))}

      {/* Laptop, seen from behind; its light turns green once the work runs itself */}
      <rect className="ds-laptop" x="198" y="158" width="86" height="64" rx="6" />
      <circle className="ds-glow" cx="241" cy="190" {...part("glow")} />
      <circle className="ds-logo" cx="241" cy="190" r="5" />
      <circle className="ds-logo is-lit" cx="241" cy="190" r="5" {...part("lit")} />
      <rect className="ds-ink" x="188" y="222" width="106" height="6" rx="3" />

      <g {...part("armsFront")}>
        <path className="ds-arm-o" {...part("armsO")} />
        <path className="ds-arm" {...part("arms")} />
      </g>
      <g {...part("phone")}>
        <rect className="ds-phone" {...part("phoneBox")} />
        <path className="ds-msg" d="M-8-10h12M-8-3h16M-8 4h9" {...part("msg")} />
        <path className="ds-waves" d="M17-16q7 8 0 16M25-22q12 14 0 28" {...part("waves")} />
      </g>
      {/* Hands sit over the phone they hold, and hide with the arms when those go behind the head */}
      <g {...part("hands")}><circle className="ds-skin" {...part("handL")} /><circle className="ds-skin" {...part("handR")} /></g>

      <g {...part("sparks")}>
        <path className="ds-spark" d="M206 66l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
        <path className="ds-spark" d="M66 88l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z" />
        <path className="ds-spark" d="M222 116l1.2 3.6 3.6 1.2-3.6 1.2-1.2 3.6-1.2-3.6-3.6-1.2 3.6-1.2z" />
      </g>
    </svg>
  );
}
