"use client";
import { Fragment, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { site } from "@/config/site";
import { useAutoplay } from "@/lib/useAutoplay";
import { DeskScene, type DeskHandle } from "./DeskScene";
import { Icon, type IconName } from "./Icon";

/**
 * How we work, on the home page: a short story about one person at their desk. Stuck on manual
 * work, they search, find MisterMake, explain it on one call, get exactly that, and lean back.
 * The person (DeskScene) moves from pose to pose, the thread beside them untangles as help
 * arrives, and the card on the right shows what is on their screen.
 *
 * Same pace as the films above it: six steps in 31.5 seconds (see DUR in lib/workEngine), the
 * same easing, and one clock that pauses and resumes in place. Reduced-motion, no-JavaScript and
 * server views show finished stills; every step can be opened from the rail.
 */
type Chapter = { name: string; icon: IconName; say: [string, string]; secs: number };
const chapters: Chapter[] = [
  { name: "Stuck", icon: "repeat", say: ["Weeks lost to", "the same manual work."], secs: 4.4 },
  { name: "Searches", icon: "search", say: ["Looks on Google", "for a way out."], secs: 5.3 },
  { name: "Finds us", icon: "chat", say: [`Spots ${site.brand} and`, "says hi on WhatsApp."], secs: 5.3 },
  { name: "One call", icon: "phone", say: ["Explains it in plain words.", "We get it."], secs: 5.9 },
  { name: "Delivered", icon: "rocket", say: ["We build exactly that,", "and run it."], secs: 4.9 },
  { name: "Relieved", icon: "cup", say: ["The work that took days", "now takes care of itself."], secs: 5.7 },
];
const last = chapters.length - 1;
/** Far enough into a chapter that everything has settled. */
const SETTLED = 99;

/** One showing of a chapter's card. `still` shows it finished instead of playing it. */
type Card = { cue: number; at: number; still: boolean };

export function HowStory() {
  const root = useRef<HTMLDivElement>(null);
  const desk = useRef<DeskHandle>(null);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const { enabled, playing } = useAutoplay(root, 0.2);
  const [paused, setPaused] = useState(false);
  // The current card, and the one leaving behind it.
  const [cards, setCards] = useState<Card[]>([{ cue: 0, at: last, still: true }]);
  const clock = useRef({ cue: 0, at: last, local: SETTLED, total: 0 });
  const { at, still } = cards[cards.length - 1];
  const running = enabled && playing && !paused;

  const paint = useCallback((dt: number) => {
    const c = clock.current;
    desk.current?.paint(c.at, c.cue, c.local, c.total, dt);
    bars.current.forEach((b, i) => { if (b) b.style.transform = `scaleX(${i === c.at ? Math.min(1, c.local / chapters[i].secs) : 0})`; });
  }, []);

  const show = useCallback((i: number, asStill: boolean) => {
    const c = clock.current;
    c.cue += 1; c.at = i; c.local = asStill ? SETTLED : 0;
    const next = { cue: c.cue, at: i, still: asStill };
    setCards((all) => (asStill ? [next] : [all[all.length - 1], next]));
    paint(0);
  }, [paint]);

  // Start from the beginning once motion is allowed.
  useEffect(() => { if (enabled) show(0, false); }, [enabled, show]);

  useEffect(() => {
    if (!running) return;
    let id = 0, before = performance.now();
    const tick = (now: number) => {
      // A long gap (a stalled tab) must not skip part of the story.
      const dt = Math.min(0.05, Math.max(0, now - before) / 1000), c = clock.current;
      before = now;
      c.local += dt; c.total += dt;
      if (c.local >= chapters[c.at].secs) show((c.at + 1) % chapters.length, false);
      paint(dt);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [running, paint, show]);

  const toggle = () => {
    // A step opened while paused is a still: play it from its start.
    if (paused && still) show(at, false);
    setPaused(!paused);
  };

  const words = chapters[at].say.map((s) => s.split(" "));
  return (
    // data-reveal sits on a wrapper whose className never changes: SiteEffects adds .in-view to it directly.
    <div data-reveal>
      <div ref={root} className={`film hs${enabled && !running ? " is-paused" : ""}`}>
        <div className={`hs-stage hs-at-${at}`}>
          <div className="hs-room" aria-hidden="true">
            <p key={at} className={`hs-say${still ? "" : " is-new"}`}>
              {words.map((part, p) => {
                const Tag = p ? "em" : "span";
                return <Fragment key={p}>{p > 0 && " "}<Tag>{part.map((w, i) => <Fragment key={i}>{i > 0 && " "}<span style={delay((p * words[0].length + i) * 0.045)}>{w}</span></Fragment>)}</Tag></Fragment>;
              })}
            </p>
            <DeskScene ref={desk} />
          </div>
          <div className="hs-screens" aria-hidden="true">
            {cards.map((c, i) => (
              <div key={c.cue} className={`hs-card${c.still ? "" : " is-new"}${i < cards.length - 1 ? " is-leaving" : ""}`}>
                <Screen at={c.at} on={running} still={c.still} />
              </div>
            ))}
          </div>
          {enabled && (
            <button type="button" className="film-play" onClick={toggle} aria-label={paused ? "Play the animation" : "Pause the animation"}>
              <svg viewBox="0 0 16 16" aria-hidden="true">{paused ? <path className="fill" d="M5.5 3.5l7 4.5-7 4.5z" /> : <path d="M5.5 4v8M10.5 4v8" />}</svg>
            </button>
          )}
        </div>
        <ol className="film-rail">
          {chapters.map((c, i) => (
            <li key={c.name}>
              <button type="button" onClick={() => show(i, !enabled || paused)} aria-current={i === at ? "step" : undefined}>
                <Icon name={c.icon} size={18} />
                <span>{c.name}<span className="sr-only">: {c.say.join(" ")}</span></span>
                <span className="film-prog" aria-hidden="true"><i ref={(e) => { bars.current[i] = e; }} /></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const delay = (s: number) => ({ "--d": `${s.toFixed(2)}s` }) as CSSProperties;

/** Counts from 0 to `max`, one step per `every` ms, only while `on`. Stills start finished. */
function useTicks(on: boolean, every: number, max: number, start = 0) {
  const [n, setN] = useState(start);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setN((v) => Math.min(v + 1, max)), every);
    return () => clearInterval(id);
  }, [on, every, max]);
  return n;
}

type Live = { on: boolean; still: boolean };

/** Types `text` a letter at a time, after a short wait. */
function Typed({ text, on, still }: Live & { text: string }) {
  const wait = 8, n = useTicks(on, 45, text.length + wait, still ? text.length + wait : 0);
  return <>{text.slice(0, Math.max(0, n - wait))}</>;
}
function CallTimer({ on, still }: Live) {
  const s = useTicks(on, 1000, 5999, still ? 734 : 0);
  return <>{String(Math.floor(s / 60)).padStart(2, "0")}:{String(s % 60).padStart(2, "0")}</>;
}
/** Eases up to `to` in about 1.5 seconds. */
function Count({ to, on, still }: Live & { to: number }) {
  const k = useTicks(on, 30, 50, still ? 50 : 0) / 50;
  return <>{Math.round(to * (1 - Math.pow(1 - k, 3)))}</>;
}

/** The frame every card shares: an icon, what it is, and its state. */
function Win({ icon, title, sub, tag, children }: { icon: ReactNode; title: string; sub: string; tag: ReactNode; children: ReactNode }) {
  return (
    <div className="hs-win">
      <div className="hs-bar"><span className="hs-tile">{icon}</span><span className="hs-title"><b>{title}</b><small>{sub}</small></span>{tag}</div>
      <div className="hs-body">{children}</div>
    </div>
  );
}

const chores = [["Type 120 supplier invoices into accounting", "3 weeks late"], ["Copy WhatsApp leads into the CRM", "2 weeks late"], ["Rebuild the monthly report by hand", "Due today"]];
const host = site.url.replace(/^https?:\/\//, "");
const tick = <Icon name="check" size={12} />;
const live = (label: string) => <span className="hs-tag is-live"><i />{label}</span>;

/** What is on their screen in each chapter. */
function Screen({ at, on, still }: Live & { at: number }) {
  switch (at) {
    case 0:
      return (
        <Win icon={<Icon name="doc" size={17} />} title="To do" sub="This week" tag={<span className="hs-tag is-late">3 overdue</span>}>
          <ul className="hs-list">
            {chores.map(([c, late], i) => <li key={c} className="hs-in" style={delay(0.35 + i * 0.3)}><i className="hs-box" /><span>{c}</span><em>{late}</em></li>)}
          </ul>
          <p className="hs-note hs-in" style={delay(1.5)}>Same list as last month. And the month before.</p>
        </Win>
      );
    case 1:
      return (
        <Win icon={<Icon name="search" size={17} />} title="Search" sub="After hours" tag={<span className="hs-tag">11:48 pm</span>}>
          <div className="hs-search"><Icon name="search" size={16} /><span><Typed text="automate our invoice entry" on={on} still={still} /><i /></span></div>
          <ul className="hs-results">
            <li className="hs-in" style={delay(2.2)}><cite>blog</cite><b>12 tools that promise to automate invoices</b><span>Compare plans, set it up yourself…</span></li>
            <li className="hs-in is-hit" style={delay(2.35)}><cite>{host}</cite><b>{site.brand}: engineers who build it, then run it for you</b><span>Tell us what&rsquo;s slow. Nothing up front.</span>
              <svg className="hs-pointer" viewBox="0 0 20 20"><path d="M4 2.5v13l3.6-3.3 2.6 5.6 2.2-1-2.6-5.5h4.9z" /></svg>
            </li>
            <li className="hs-in" style={delay(2.5)}><cite>forum</cite><b>Anyone found a fix for manual data entry?</b><span>14 replies · no answer accepted</span></li>
          </ul>
        </Win>
      );
    case 2:
      return (
        <Win icon="M" title={site.brand} sub="WhatsApp" tag={live("Online")}>
          <div className="hs-chat">
            <p className="me hs-in" style={delay(0.35)}>Hi! We type every invoice in by hand. It takes days. Can you help?<small>✓✓</small></p>
            <div className="hs-reply">
              <span className="hs-typing"><i /><i /><i /></span>
              <p className="hs-in" style={delay(2.4)}>Yes, we fix exactly this. Free for a quick call?</p>
            </div>
            <p className="me hs-in" style={delay(3.6)}>Calling you now<small>✓✓</small></p>
          </div>
        </Win>
      );
    case 3:
      return (
        <Win icon={<Icon name="phone" size={17} />} title={`On a call with ${site.brand}`} sub="In plain words" tag={<span className="hs-tag is-live"><i /><CallTimer on={on} still={still} /></span>}>
          <div className="hs-wave">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ "--h": (0.25 + 0.75 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21))).toFixed(2), "--d": `${((i % 9) * -0.17).toFixed(2)}s` } as CSSProperties} />)}</div>
          <div className="hs-said">
            <p className="hs-in" style={delay(0.45)}><small>You</small>Invoices arrive by email. Someone reads each one and types it into accounting.</p>
            <p className="us hs-in" style={delay(2)}><small>{site.brand}</small>Got it. We&rsquo;ll have them read, checked against the order and filed for you.</p>
          </div>
          <div className="hs-notes">{["Invoices by email", "About 120 a week", "Into your accounting"].map((t, i) => <span key={t} className="hs-in" style={delay(3.4 + i * 0.3)}>{tick}{t}</span>)}</div>
        </Win>
      );
    case 4:
      return (
        <Win icon={<Icon name="bolt" size={17} />} title="Invoice assistant" sub="Built and run for you" tag={live("Live")}>
          <ul className="hs-rows">
            {["INV-2041", "INV-2042", "INV-2043", "INV-2044"].map((id, i) => (
              <li key={id} className="hs-in" style={delay(0.35 + i * 0.35)}>
                <b>{id}</b>
                {["Read", "Checked", "Filed"].map((s, j) => <span key={s} style={delay(0.75 + i * 0.35 + j * 0.28)}>{s}</span>)}
                <i style={delay(1.6 + i * 0.35)}>{tick}</i>
              </li>
            ))}
          </ul>
          <p className="hs-figure hs-in" style={delay(1.2)}><b><Count to={248} on={on} still={still} /></b><span>invoices handled this week. Nobody typed a thing.</span></p>
        </Win>
      );
    default:
      return (
        <Win icon={<Icon name="doc" size={17} />} title="To do" sub="This week" tag={live("All clear")}>
          <ul className="hs-list is-clear">
            {chores.map(([c], i) => <li key={c} style={delay(0.45 + i * 0.35)}><i className="hs-box">{tick}</i><span><span>{c}</span></span><em>Handled</em></li>)}
          </ul>
          <p className="hs-figure is-dark hs-in" style={delay(1.7)}><b><Count to={12} on={on} still={still} /> hours</b><span>back every week, for the work only people can do.</span></p>
          <p className="hs-quote hs-in" style={delay(2.4)}>&ldquo;Finally. It just takes care of itself.&rdquo;</p>
        </Win>
      );
  }
}
