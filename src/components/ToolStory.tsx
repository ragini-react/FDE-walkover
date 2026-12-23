"use client";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { site } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import {
  draw,
  ICONS,
  IDEAS,
  LENGTH,
  ownIdea,
  stepAt,
  STILL,
} from "@/lib/toolWall";
import { useAutoplay } from "@/lib/useAutoplay";

/**
 * Your tools: use the ones you have, or have your own made. The film (lib/toolWall) shows a wall
 * of familiar tools with empty places in the middle, and fills each place with a tool made for you.
 * Below it, visitors pick which one to watch, or name their own and see that one made instead.
 *
 * Same six step lengths, easing and pausable clock as the films above. Plays only on screen;
 * reduced-motion visitors get the finished tool as a still.
 */
const says = [
  "Use the tools you have.",
  "Need one that doesn’t exist? Say so.",
  "We draw it around your work.",
  "Then we build it.",
  "It plugs into what you use.",
  "Your own tool, on the same wall.",
];
/** Seconds the wall takes to clear before the film starts over. */
const LEAVE = 1;

export function ToolStory() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const clock = useRef({ at: 0, t: STILL, since: 99 });
  const ideas = useRef(IDEAS);
  const { enabled, playing } = useAutoplay(root, 0.2);
  const [at, setAt] = useState(0);
  const [step, setStep] = useState(4);
  const [paused, setPaused] = useState(false);
  const [name, setName] = useState("");
  const [own, setOwn] = useState("");

  const paint = useCallback(() => {
    const el = canvas.current,
      ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const w = el.clientWidth,
      h = el.clientHeight,
      dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!w || !h) return;
    const pw = Math.round(w * dpr),
      ph = Math.round(h * dpr);
    if (el.width !== pw || el.height !== ph) {
      el.width = pw;
      el.height = ph;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const c = clock.current,
      style = getComputedStyle(el),
      lastOne = c.at === ideas.current.length - 1;
    draw(ctx, w, h, c.t, {
      ideas: ideas.current,
      at: c.at,
      since: c.since,
      leave: lastOne ? Math.max(0, c.t - LENGTH + LEAVE) : 0,
      font: style.fontFamily,
      serif: style.getPropertyValue("--serif") || "Georgia, serif",
    });
    bars.current.forEach((b, i) => {
      if (b) b.style.transform = `scaleX(${i === c.at ? c.t / LENGTH : 0})`;
    });
    setAt(c.at);
    setStep(stepAt(c.t));
  }, []);

  const show = useCallback(
    (i: number, still: boolean) => {
      clock.current = still
        ? { at: i, t: STILL, since: 99 }
        : { at: i, t: 0, since: 0 };
      paint();
    },
    [paint],
  );

  // Start from the beginning once motion is allowed.
  useEffect(() => {
    if (enabled) show(0, false);
  }, [enabled, show]);

  useEffect(() => {
    if (!enabled || !playing || paused) return;
    let id = 0,
      before = performance.now();
    const tick = (now: number) => {
      // A long gap (a stalled tab) must not skip part of the story.
      const dt = Math.min(0.05, Math.max(0, now - before) / 1000),
        c = clock.current;
      before = now;
      c.t += dt;
      c.since += dt;
      if (c.t >= LENGTH) {
        c.t -= LENGTH;
        c.at = (c.at + 1) % ideas.current.length;
        if (!c.at) c.since = c.t;
      }
      paint();
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [enabled, playing, paused, paint]);

  // Repaint stills when the stage changes size or the web font arrives.
  useEffect(() => {
    paint();
    document.fonts?.ready.then(paint);
    if (!canvas.current || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(paint);
    ro.observe(canvas.current);
    return () => ro.disconnect();
  }, [paint]);

  const make = (e: FormEvent) => {
    e.preventDefault();
    const wish = name.trim().replace(/\s+/g, " ");
    if (!wish) return;
    ideas.current = [...IDEAS, ownIdea(wish)];
    setOwn(wish);
    setPaused(false);
    show(IDEAS.length, !enabled);
    root.current?.scrollIntoView({
      block: "nearest",
      behavior: enabled ? "smooth" : "auto",
    });
    trackEvent("tool_custom", { tool: wish });
  };

  return (
    // data-reveal sits on a wrapper whose className never changes: SiteEffects adds .in-view to it directly.
    <div data-reveal>
      <noscript>
        <style>{".tw{display:none}"}</style>
      </noscript>
      <div className="tw">
        <div ref={root} className="film-stage tw-stage">
          <canvas ref={canvas} className="film-canvas" aria-hidden="true" />
          <p className="film-say" aria-hidden="true">
            <span key={step}>{says[step]}</span>
          </p>
          {enabled && (
            <button
              type="button"
              className="film-play"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play the animation" : "Pause the animation"}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                {paused ? (
                  <path className="fill" d="M5.5 3.5l7 4.5-7 4.5z" />
                ) : (
                  <path d="M5.5 4v8M10.5 4v8" />
                )}
              </svg>
            </button>
          )}
        </div>
        <p className="sr-only">
          Animation: a wall of tools you may already use, such as Gmail, Slack,
          WhatsApp and Google Sheets, with empty places in the middle. Someone
          describes a tool they need. It is drawn, built, connected to four of
          the tools on the wall, and takes its own place beside them.
        </p>
        <div className="tw-bar">
          <ul className="tw-ideas" aria-label="Watch a custom tool being made">
            {IDEAS.map((idea, i) => (
              <li key={idea.name}>
                <button
                  type="button"
                  onClick={() => show(i, !enabled || paused)}
                  aria-current={i === at ? "true" : undefined}
                >
                  <span className="tw-icon">
                    <svg
                      viewBox="0 0 20 20"
                      width="18"
                      height="18"
                      aria-hidden="true"
                    >
                      <path d={ICONS[idea.icon]} />
                    </svg>
                  </span>
                  <span>
                    {idea.name}
                    <span className="sr-only">
                      : {idea.lead} {idea.ask}
                    </span>
                  </span>
                  <span className="film-prog" aria-hidden="true">
                    <i
                      ref={(e) => {
                        bars.current[i] = e;
                      }}
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <form className="tw-form" onSubmit={make}>
            <label htmlFor="tw-name" className="sr-only">
              Name a tool you wish you had
            </label>
            <input
              id="tw-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name a tool you wish you had"
              autoComplete="off"
              maxLength={28}
            />
            <button type="submit">Make it</button>
            <span className="film-prog" aria-hidden="true">
              <i
                ref={(e) => {
                  bars.current[IDEAS.length] = e;
                }}
              />
            </span>
          </form>
        </div>
      </div>
      <div className="tw-foot">
        <a
          className="link"
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-track="book_meeting"
          data-location="tool_story"
        >
          <span aria-live="polite">
            {own ? (
              <>Make &ldquo;{own}&rdquo; for real</>
            ) : (
              "Make your own tool with us"
            )}
          </span>
          <span className="arrow" aria-hidden="true">
            →
          </span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
