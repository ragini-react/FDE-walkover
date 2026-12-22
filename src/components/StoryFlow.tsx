"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { Icon } from "./Icon";
import { useAutoplay } from "@/lib/useAutoplay";

type ScreenId = "todo" | "search" | "chat" | "call" | "done" | "relief" | "map" | "proposal" | "build" | "test" | "run";
/** pose: which drawing of the person to show (see Person); who: optional owner label shown on the rail. */
type Scene = { title: string; line: string; ms: number; pose: number; screen: ScreenId; who?: string };

const stories: Record<"journey" | "process", Scene[]> = {
  // Home: how someone finds us and what changes for them.
  journey: [
    { title: "Stuck", line: "Weeks lost to the same manual work.", ms: 4600, pose: 0, screen: "todo" },
    { title: "Searches", line: "Looks on Google for a way out.", ms: 5600, pose: 1, screen: "search" },
    { title: "Finds us", line: `Spots ${site.brand} and says hi on WhatsApp.`, ms: 5600, pose: 2, screen: "chat" },
    { title: "One call", line: "Explains it in plain words. We get it.", ms: 6400, pose: 3, screen: "call" },
    { title: "Delivered", line: "We build exactly that, and run it.", ms: 5200, pose: 4, screen: "done" },
    { title: "Relieved", line: "The work that took days now takes care of itself.", ms: 6400, pose: 5, screen: "relief" },
  ],
  // How we work: the same person through our six steps. Their part is the first one.
  process: [
    { title: "Tell us", who: "You", line: "One conversation, in plain words.", ms: 6400, pose: 3, screen: "call" },
    { title: "Understand", who: "Us", line: "We map how the work happens today.", ms: 5600, pose: 6, screen: "map" },
    { title: "Design", who: "Us", line: "A clear plan and price. You approve it.", ms: 5600, pose: 1, screen: "proposal" },
    { title: "Build", who: "Us", line: "Built and connected, with demos as we go.", ms: 5600, pose: 2, screen: "build" },
    { title: "Deploy", who: "Us", line: "Tested on real data, then switched on.", ms: 5600, pose: 4, screen: "test" },
    { title: "Run", who: "Ongoing", line: "We monitor it, fix it and keep improving it.", ms: 6400, pose: 5, screen: "run" },
  ],
};

const chores = ["Type 120 supplier invoices into accounting", "Copy WhatsApp leads into the CRM", "Rebuild the monthly report by hand"];
const host = site.url.replace(/^https?:\/\//, "");

/**
 * How we work, told as a short story about one person at their desk.
 * "journey" (home): stuck on manual work, searches, finds MisterMake, messages on
 * WhatsApp, explains it on one call, gets exactly what they needed, leans back relieved.
 * "process" (/how-we-work): the same person through our six steps, from the first call
 * to a system we keep running. Loops while on screen.
 * Server, no-JS and reduced-motion views show the happy ending; every chapter
 * can be opened from the rail below the stage.
 */
export function StoryFlow({ story = "journey", reveal = true }: { story?: keyof typeof stories; reveal?: boolean }) {
  const scenes = stories[story];
  const ref = useRef<HTMLDivElement>(null);
  const { enabled, playing } = useAutoplay(ref, 0.35);
  const last = scenes.length - 1;
  const [at, setAt] = useState(last);
  // Bumped whenever playback (re)starts, so the scene and its progress bar restart together.
  const [run, setRun] = useState(0);

  useEffect(() => { if (enabled) setAt(0); }, [enabled]);
  useEffect(() => { if (playing) setRun((r) => r + 1); }, [playing]);

  useEffect(() => {
    if (!enabled || !playing) return;
    const id = setTimeout(() => setAt((a) => (a + 1) % scenes.length), scenes[at].ms);
    return () => clearTimeout(id);
  }, [enabled, playing, at, run, scenes]);

  const go = (i: number) => { setAt(i); setRun((r) => r + 1); };
  const key = `${at}-${run}`;

  return (
    // data-reveal sits on a wrapper whose className never changes: SiteEffects adds .in-view to it directly.
    <div data-reveal={reveal || undefined}>
      <div ref={ref} className={`story story-${story} p-${scenes[at].pose}${enabled ? " is-running" : ""}${enabled && !playing ? " is-paused" : ""}`}>
        <div className="story-stage" aria-hidden="true">
          <div className="story-art"><Person /></div>
          <div className="story-panel">
            <div key={key} className="story-screen"><Screen id={scenes[at].screen} animate={enabled} /></div>
          </div>
        </div>
        <ol className="story-rail">
          {scenes.map((s, i) => (
            <li key={s.title} className={i === at ? "is-on" : i < at ? "is-past" : undefined}>
              <button type="button" onClick={() => go(i)} aria-current={i === at ? "step" : undefined}>
                <span className="num">{String(i + 1).padStart(2, "0")}{s.who && <> · {s.who}</>}</span>
                <b>{s.title}</b>
                <span className="story-line">{s.line}</span>
                <span className="story-bar"><i key={i === at ? key : "idle"} style={{ animationDuration: `${s.ms}ms` }} /></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className="source">An illustrative story, not a specific customer project.</p>
    </div>
  );
}

/** Types `text` out a letter at a time once mounted (or shows it whole when motion is off). */
function Typed({ text, animate, delay = 300 }: { text: string; animate: boolean; delay?: number }) {
  const [n, setN] = useState(animate ? 0 : text.length);
  useEffect(() => {
    if (!animate) return;
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => { id = setInterval(() => setN((v) => Math.min(v + 1, text.length)), 48); }, delay);
    return () => { clearTimeout(start); clearInterval(id); };
  }, [animate, text, delay]);
  return <>{text.slice(0, n)}</>;
}

function CallTimer({ animate }: { animate: boolean }) {
  const [s, setS] = useState(animate ? 0 : 734);
  useEffect(() => {
    if (!animate) return;
    const id = setInterval(() => setS((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, [animate]);
  return <>{String(Math.floor(s / 60)).padStart(2, "0")}:{String(s % 60).padStart(2, "0")}</>;
}

/** Counts up to `to` over about 1.6s once mounted. */
function Count({ to, animate }: { to: number; animate: boolean }) {
  const [v, setV] = useState(animate ? 0 : to);
  useEffect(() => {
    if (!animate) return;
    const id = setInterval(() => setV((x) => Math.min(x + 1, to)), 1600 / to);
    return () => clearInterval(id);
  }, [animate, to]);
  return <>{v}</>;
}

/** What the right-hand panel shows in each chapter. */
function Screen({ id, animate }: { id: ScreenId; animate: boolean }) {
  switch (id) {
    case "todo":
      return (
        <div className="sp sp-todo">
          <div className="sp-head"><span className="label">To do · this week</span><span className="sp-tag sp-warn">3 overdue</span></div>
          <ul>
            {chores.map((c, i) => (
              <li key={c} style={{ ["--d" as string]: `${0.25 + i * 0.35}s` }}>
                <i className="sp-box" /><span>{c}</span><em>{["3 weeks late", "2 weeks late", "Due today"][i]}</em>
              </li>
            ))}
          </ul>
          <p className="sp-note">Same list as last month. And the month before.</p>
        </div>
      );
    case "search":
      return (
        <div className="sp sp-search">
          <div className="sp-bar"><Icon name="search" size={15} /><span><Typed text="automate invoice entry for my business" animate={animate} /></span><i className="sp-caret" /></div>
          <ul className="sp-results">
            <li><cite>blog</cite><b>12 tools that promise to automate invoices</b><span>Compare plans, set it up yourself…</span></li>
            <li className="sp-hit"><cite>{host}</cite><b>{site.brand}: engineers who build it, then run it for you</b><span>Tell us what&rsquo;s slow. Nothing up front.</span></li>
            <li><cite>forum</cite><b>Anyone found a fix for manual data entry?</b><span>14 replies · no answer accepted</span></li>
          </ul>
          <svg className="sp-pointer" viewBox="0 0 20 20"><path d="M4 2.5v13l3.6-3.3 2.6 5.6 2.2-1-2.6-5.5h4.9z" /></svg>
        </div>
      );
    case "chat":
      return (
        <div className="sp sp-chat">
          <div className="sp-chat-head"><span className="sp-av">M</span><span><b>{site.brand}</b><small><i className="sp-dot" />WhatsApp · online</small></span></div>
          <div className="sp-msgs">
            <p className="me" style={{ ["--d" as string]: "0.3s" }}>Hi! We type every invoice in by hand. It takes days. Can you help?</p>
            <p className="them sp-typing" style={{ ["--d" as string]: "1.3s" }}><i /><i /><i /></p>
            <p className="them" style={{ ["--d" as string]: "2.6s" }}>Yes, we fix exactly this. Free for a quick call?</p>
            <p className="me" style={{ ["--d" as string]: "3.8s" }}>Calling you now</p>
          </div>
        </div>
      );
    case "call":
      return (
        <div className="sp sp-call">
          <div className="sp-head"><span className="sp-callwho"><i className="sp-dot" />On a call with {site.brand}</span><span className="sp-timer"><CallTimer animate={animate} /></span></div>
          <div className="sp-wave">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ ["--i" as string]: i }} />)}</div>
          <ul className="sp-said">
            <li style={{ ["--d" as string]: "0.4s" }}><span className="label">You</span>Invoices arrive by email. Someone reads each one and types it into accounting.</li>
            <li className="us" style={{ ["--d" as string]: "2s" }}><span className="label">{site.brand}</span>Got it. We&rsquo;ll have them read, checked against the order and filed for you.</li>
          </ul>
          <div className="sp-notes">
            {["Invoices by email", "About 120 a week", "Into your accounting"].map((t, i) => (
              <span key={t} style={{ ["--d" as string]: `${3.4 + i * 0.4}s` }}><Icon name="check" size={12} />{t}</span>
            ))}
          </div>
        </div>
      );
    case "done":
      return (
        <div className="sp sp-done">
          <div className="sp-head"><span className="label">Invoice assistant</span><span className="sp-tag sp-live"><i className="sp-dot" />Live</span></div>
          <ul className="sp-rows">
            {["INV-2041", "INV-2042", "INV-2043", "INV-2044"].map((n, i) => (
              <li key={n} style={{ ["--d" as string]: `${0.3 + i * 0.55}s` }}>
                <b>{n}</b><span>Read</span><span>Checked</span><span>Filed</span><i className="sp-ok"><Icon name="check" size={12} /></i>
              </li>
            ))}
          </ul>
          <p className="sp-count"><b>248</b> invoices handled this week. Nobody typed a thing.</p>
        </div>
      );
    case "map":
      return (
        <div className="sp sp-map">
          <div className="sp-head"><span className="label">Your invoice process, mapped</span><span className="sp-tag">Day 2</span></div>
          <ol className="sp-path">
            {([["Invoice arrives by email", "About 120 a week", false], ["Read and typed in by hand", "9 hours a week", true], ["Checked against the order", "3 hours a week · errors creep in", true], ["Filed in accounting", "Where it needs to end up", false]] as const).map(([t, d, slow], i) => (
              <li key={t} className={slow ? "sp-slow" : undefined} style={{ ["--d" as string]: `${0.3 + i * 0.45}s` }}><b>{t}</b><span>{d}</span></li>
            ))}
          </ol>
          <p className="sp-note">Where the time goes: 12 hours a week, on two steps.</p>
        </div>
      );
    case "proposal":
      return (
        <div className="sp sp-prop">
          <div className="sp-head"><span className="label">Proposal</span><span className="sp-tag">For your approval</span></div>
          <div className="sp-prop-body">
            <b>Invoice assistant</b>
            <p>Reads each invoice from email, checks it against the order and files it in your accounting. Anything odd goes to a person.</p>
          </div>
          <dl className="sp-terms">
            {[["Timeline", "2 weeks"], ["Price", "Agreed now"], ["You pay", "When it works"]].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
          <span className="sp-approve"><span className="sp-approve-a">Approve</span><span className="sp-approve-b"><Icon name="check" size={13} />Approved</span></span>
          <svg className="sp-pointer" viewBox="0 0 20 20"><path d="M4 2.5v13l3.6-3.3 2.6 5.6 2.2-1-2.6-5.5h4.9z" /></svg>
        </div>
      );
    case "build":
      return (
        <div className="sp sp-build">
          <div className="sp-head"><span className="label">Building · week 1</span><span className="sp-tag">Demo on Friday</span></div>
          <ul className="sp-checks">
            {["Connect the invoice inbox", "Read invoices with AI", "Match them against orders", "Sync to your accounting"].map((t, i) => (
              <li key={t} style={{ ["--d" as string]: `${0.4 + i * 0.85}s` }}><i className="sp-box"><Icon name="check" size={11} /></i><span>{t}</span><em>Done</em></li>
            ))}
          </ul>
          <div className="sp-progress"><i /></div>
        </div>
      );
    case "test":
      return (
        <div className="sp sp-test">
          <div className="sp-head"><span className="label">Tested on last month&rsquo;s invoices</span><span className="sp-tag sp-live sp-golive"><i className="sp-dot" />Live</span></div>
          <p className="sp-big"><b><Count to={50} animate={animate} />/50</b> read and matched correctly</p>
          <div className="sp-progress sp-progress-test"><i /></div>
          <div className="sp-notes">
            {["Your team trained", "Monitoring switched on", "Edge cases go to a person"].map((t, i) => (
              <span key={t} style={{ ["--d" as string]: `${2.6 + i * 0.4}s` }}><Icon name="check" size={12} />{t}</span>
            ))}
          </div>
        </div>
      );
    case "run":
      return (
        <div className="sp sp-run">
          <div className="sp-head"><span className="label">Invoice assistant · this month</span><span className="sp-tag sp-live"><i className="sp-dot" />Running</span></div>
          <div className="sp-metrics">
            <div><b>1,032</b><span>invoices handled</span></div>
            <div><b>12 hrs</b><span>back every week</span></div>
          </div>
          <ul className="sp-log">
            <li style={{ ["--d" as string]: "0.9s" }}><time>Mon</time><span>A supplier changed their invoice layout. We updated it the same day.</span></li>
            <li style={{ ["--d" as string]: "1.5s" }}><time>Thu</time><span>Added two new suppliers, as you asked.</span></li>
          </ul>
          <p className="sp-sigh">&ldquo;Honestly, I forget it&rsquo;s even there.&rdquo;</p>
        </div>
      );
    default:
      return (
        <div className="sp sp-todo sp-relief">
          <div className="sp-head"><span className="label">To do · this week</span><span className="sp-tag sp-live"><i className="sp-dot" />All clear</span></div>
          <ul>
            {chores.map((c, i) => (
              <li key={c} style={{ ["--d" as string]: `${0.3 + i * 0.4}s` }}>
                <i className="sp-box"><Icon name="check" size={11} /></i><span>{c}</span><em>Handled</em>
              </li>
            ))}
          </ul>
          <div className="sp-gain"><b>12 hours</b><span>back every week, for the work only people can do.</span></div>
          <p className="sp-sigh">&ldquo;Finally. It just takes care of itself.&rdquo;</p>
        </div>
      );
  }
}

/**
 * The person at their desk, in seven poses: 0 stuck, 1 at the laptop, 2 on the phone,
 * 3 on a call, 4 delighted, 5 relieved, 6 sitting back while we work. Each face, arm
 * and prop carries v0–v6 classes naming the poses it appears in; the stage's p-N
 * class shows the matching ones.
 */
function Person() {
  return (
    <svg viewBox="0 0 360 280" className="story-svg">
      {/* Wall clock: races while they're stuck, calm once it's handled */}
      <g className="st-clock">
        <circle cx="52" cy="46" r="19" />
        <path className="st-clock-h" d="M52 46V35" />
        <path className="st-clock-m" d="M52 46h9" />
      </g>
      {/* Plant */}
      <g className="st-plant">
        <path d="M318 196c-14-10-16-28-6-40 4 14 10 22 6 40zM318 196c10-14 26-16 34-8-12 4-20 6-34 8zM318 196c-2-18 4-34 16-40 0 16-4 28-16 40z" />
        <path className="st-pot" d="M304 196h28l-4 32h-20z" />
      </g>

      {/* Thought scribble while stuck */}
      <g className="v v0 st-scribble">
        <path className="st-cloud" d="M182 58c-8 0-12-10-5-15-3-9 8-15 15-10 4-8 18-7 20 2 9-2 15 8 9 14 5 7-2 15-10 13-4 7-16 7-19 0-4 2-8 0-10-4z" />
        <path className="st-scrawl" d="M186 46c6-6 10 6 16 0s10 6 16 0M188 56c5-4 9 4 14 0s9 4 14 0" />
        <circle className="st-bub" cx="168" cy="72" r="3" />
        <circle className="st-bub" cx="160" cy="80" r="2" />
      </g>

      {/* Chair and body, cut off at the desk so a lean never shows below it */}
      <defs><clipPath id="story-desk-clip"><rect x="0" y="0" width="360" height="229" /></clipPath></defs>
      <g clipPath="url(#story-desk-clip)">
      <rect className="st-chair" x="70" y="124" width="120" height="112" rx="22" />
      <g className="st-body">
        {/* Arms behind the head (relieved) sit under the head */}
        <g className="v v5 st-arms">
          <path className="st-arm-o" d="M94 158Q46 120 104 74M166 158Q214 120 156 74" />
          <path className="st-arm" d="M94 158Q46 120 104 74M166 158Q214 120 156 74" />
        </g>
        <path className="st-torso" d="M82 240V174q0-34 48-34t48 34v66z" />
        <rect className="st-skin" x="121" y="116" width="18" height="28" rx="6" />
        <circle className="st-skin" cx="100" cy="94" r="6" />
        <circle className="st-skin" cx="160" cy="94" r="6" />
        <circle className="st-skin" cx="130" cy="92" r="30" />
        <path className="st-hair" d="M100 92q-3-36 30-36t30 34q-10-16-32-14-18 2-28 16z" />

        {/* Faces */}
        <g className="v v0 st-face">
          <path className="st-ln" d="M110 86l11-4M139 82l11 4" />
          <circle cx="119" cy="96" r="2.8" /><circle cx="141" cy="96" r="2.8" />
          <path className="st-ln" d="M122 113q8-7 16 0" />
          <path className="st-sweat" d="M163 68q-5 8 0 11 5-3 0-11z" />
        </g>
        <g className="v v1 st-face">
          <path className="st-ln" d="M111 85h11M138 85h11" />
          <circle cx="121" cy="96" r="2.8" /><circle cx="143" cy="96" r="2.8" />
          <path className="st-ln" d="M125 110h10" />
        </g>
        <g className="v v2 st-face">
          <path className="st-ln" d="M111 84q5-3 11-1M138 83q6-2 11 1" />
          <circle cx="120" cy="98" r="2.8" /><circle cx="140" cy="98" r="2.8" />
          <path className="st-ln" d="M123 109q7 5 14 0" />
        </g>
        <g className="v v3 st-face">
          <path className="st-ln" d="M111 85q5-2 11 0M138 85q6-2 11 0" />
          <circle cx="119" cy="96" r="2.8" /><circle cx="141" cy="96" r="2.8" />
          <ellipse className="st-talk" cx="130" cy="110" rx="5" ry="3.4" />
        </g>
        <g className="v v4 st-face">
          <path className="st-ln" d="M111 80q5-3 11-1M138 79q6-2 11 1" />
          <circle cx="121" cy="96" r="3.6" /><circle cx="143" cy="96" r="3.6" />
          <path className="st-fill" d="M123 106q8 12 16 0z" />
        </g>
        <g className="v v6 st-face">
          <path className="st-ln" d="M111 85q5-2 11 0M138 85q6-2 11 0" />
          <circle cx="119" cy="96" r="2.8" /><circle cx="141" cy="96" r="2.8" />
          <path className="st-ln" d="M122 108q8 6 16 0" />
        </g>
        <g className="v v5 st-face">
          <path className="st-ln" d="M111 84q5-3 11-1M138 83q6-2 11 1M114 97q5-6 10 0M136 97q5-6 10 0" />
          <path className="st-fill" d="M119 105q11 15 22 0z" />
          <circle className="st-blush" cx="110" cy="105" r="4.5" /><circle className="st-blush" cx="150" cy="105" r="4.5" />
        </g>
      </g>
      </g>

      {/* Desk */}
      <rect className="st-desk" x="14" y="228" width="332" height="10" rx="3" />
      <path className="st-leg" d="M34 238v42M326 238v42" />

      {/* Paper pile, there until the work is handled */}
      <g className="v v0 v1 v2 v3 st-papers">
        <rect x="24" y="214" width="54" height="12" rx="2" transform="rotate(-3 51 220)" />
        <rect x="28" y="203" width="52" height="12" rx="2" transform="rotate(4 54 209)" />
        <rect x="22" y="193" width="54" height="12" rx="2" transform="rotate(-5 49 199)" />
        <rect className="st-flap" x="30" y="181" width="50" height="12" rx="2" />
      </g>
      {/* Coffee, once there's time for it */}
      <g className="v v5 v6 st-mug">
        <path className="st-steam" d="M44 194q-4-6 0-12M54 194q-4-6 0-12" />
        <rect x="36" y="200" width="26" height="28" rx="5" />
        <path className="st-handle" d="M62 207h4a6 6 0 010 12h-4" />
      </g>

      {/* Laptop (seen from behind) */}
      <g className="st-laptop">
        <rect x="198" y="158" width="86" height="64" rx="6" />
        <circle cx="241" cy="190" r="5" />
        <rect className="st-base" x="188" y="222" width="106" height="6" rx="3" />
      </g>

      {/* Arms on the desk (stuck, searching, calling, delivered) */}
      <g className="v v0 v3 st-arms">
        <path className="st-arm-o" d="M94 160q-10 40 26 62" />
        <path className="st-arm" d="M94 160q-10 40 26 62" />
        <circle className="st-skin" cx="123" cy="223" r="8" />
      </g>
      <g className="v v1 v4 st-arms st-typing">
        <path className="st-arm-o" d="M94 160q-10 40 26 62M166 160q10 38 40 60" />
        <path className="st-arm" d="M94 160q-10 40 26 62M166 160q10 38 40 60" />
        <circle className="st-skin st-tap" cx="123" cy="223" r="8" />
        <circle className="st-skin st-tap st-tap-2" cx="208" cy="221" r="8" />
      </g>
      {/* Hand on forehead (stuck) */}
      <g className="v v0 st-arms">
        <path className="st-arm-o" d="M166 160q34-30 0-74" />
        <path className="st-arm" d="M166 160q34-30 0-74" />
        <circle className="st-skin" cx="160" cy="82" r="9" />
      </g>
      {/* Holding the phone (WhatsApp) */}
      <g className="v v2 st-arms">
        <path className="st-arm-o" d="M94 160q-4 36 26 36M166 160q4 36-26 36" />
        <path className="st-arm" d="M94 160q-4 36 26 36M166 160q4 36-26 36" />
        <rect className="st-phone" x="117" y="164" width="26" height="40" rx="5" />
        <path className="st-phone-msg" d="M122 174h12M122 181h16M122 188h9" />
        <circle className="st-skin" cx="118" cy="198" r="7" />
        <circle className="st-skin" cx="142" cy="198" r="7" />
      </g>
      {/* Phone to the ear (call) */}
      <g className="v v3 st-arms">
        <path className="st-arm-o" d="M166 160q36-24 6-60" />
        <path className="st-arm" d="M166 160q36-24 6-60" />
        <rect className="st-phone" x="160" y="78" width="13" height="28" rx="3.5" transform="rotate(14 166 92)" />
        <circle className="st-skin" cx="170" cy="100" r="8" />
        <path className="st-waves" d="M186 80q7 8 0 16M194 74q12 14 0 28" />
      </g>

      {/* Arms folded, sitting back (while we work) */}
      <g className="v v6 st-arms">
        <path className="st-arm-o" d="M94 160q-8 36 18 38l40-6M166 160q8 32-16 34l-40-8" />
        <path className="st-arm" d="M94 160q-8 36 18 38l40-6" />
        <path className="st-arm-o" d="M166 160q8 32-16 34l-40-8" />
        <path className="st-arm" d="M166 160q8 32-16 34l-40-8" />
        <circle className="st-skin" cx="154" cy="191" r="7" />
        <circle className="st-skin" cx="108" cy="186" r="7" />
      </g>

      {/* Sparkles: it works, and then relief */}
      <g className="v v4 v5 st-sparks">
        <path d="M196 66l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
        <path d="M76 58l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z" />
        <path d="M206 116l1.2 3.6 3.6 1.2-3.6 1.2-1.2 3.6-1.2-3.6-3.6-1.2 3.6-1.2z" />
      </g>
    </svg>
  );
}
