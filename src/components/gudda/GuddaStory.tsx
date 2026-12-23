"use client";
import { useEffect, useRef, useState } from "react";
import { LazyMotion, MotionConfig } from "motion/react";
import { bookingHref } from "@/config/site";
import { steps } from "@/content/gudda";
import { Board } from "./Board";
import { OurPromise } from "./OurPromise";
import { Services } from "./Services";
import "./gudda.css";

const loadFeatures = () => import("./features").then((m) => m.default);

/**
 * Meet GUDDA AI: one scroll-told story in which a robot takes a made-up customer from first
 * search to finished system, then shows what we take on. GSAP ties the scenes to the scroll
 * position (lib/gudda/story), three.js draws the robot (lib/gudda/robot), and lib/gudda/stage
 * flies it between them. All three load after the page is ready.
 * All text is in the HTML. With reduced motion or no JavaScript the scenes become a plain list.
 */
export function GuddaStory() {
  const root = useRef<HTMLElement>(null);
  const [scene, setScene] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let gone = false;
    const undo: (() => void)[] = [];
    const start = async () => {
      const { createStory } = await import("@/lib/gudda/story");
      if (gone) return;
      const story = createStory(el, setScene);
      undo.push(story.destroy);
      const { startStage } = await import("@/lib/gudda/stage");
      if (gone) return;
      // Without WebGL the story still plays; GUDDA stays a picture in the opening.
      try { undo.push(startStage(el, story)); } catch { el.dataset.still = "true"; }
    };
    const run = () => { start().catch(() => { el.dataset.still = "true"; }); };
    // Safari has no requestIdleCallback.
    const canIdle = typeof window.requestIdleCallback === "function";
    const idle = canIdle ? requestIdleCallback(run, { timeout: 1200 }) : Number(setTimeout(run, 300));
    return () => {
      gone = true;
      if (canIdle) cancelIdleCallback(idle); else clearTimeout(idle);
      undo.reverse().forEach((f) => f());
    };
  }, []);

  const go = (i: number) => {
    const track = root.current?.querySelector<HTMLElement>(".gd-track");
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY, length = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (length * (i + 0.72)) / steps.length });
  };

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <section ref={root} className="gd" id="promise" aria-labelledby="gudda-h">
          <noscript><style>{".gd-track{height:auto!important}.gd-scene{position:static!important;height:auto!important;display:block!important}.gd-caps{display:grid;gap:2rem}.gd-cap{position:static!important;opacity:1!important}.gd-home,.gd-screen,.gd-rail{display:none!important}.gd [style*='opacity:0']{opacity:1!important;transform:none!important}"}</style></noscript>
          <div className="gd-sky" aria-hidden="true"><i /></div>
          <div className="gd-layer" aria-hidden="true"><canvas className="gd-fx" /><canvas className="gd-bot" /></div>

          <div className="gd-open container" data-stop="open">
            <div className="gd-open-copy" data-stagger>
              <span className="eyebrow"><span className="dot" />Meet GUDDA AI</span>
              <h2 id="gudda-h">Your Business Deserves to <em>Run on Autopilot.</em></h2>
              <p className="lead">We build intelligent AI-powered systems that take repetitive work off your hands, automate your business operations, and give you more time to focus on growth.</p>
              <p className="gd-hint label"><i aria-hidden="true" />Scroll to watch GUDDA work</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="gd-open-bot" data-perch><img src="/gudda.webp" width={720} height={720} alt="GUDDA AI, a small white and violet robot, waving hello" loading="lazy" decoding="async" /></div>
          </div>

          <div className="gd-track">
            <div className="gd-scene container">
              <div className="gd-side">
                <ol className="gd-caps">
                  {steps.map((s, i) => (
                    <li className="gd-cap" key={s.short}>
                      <span className="label">Step {i + 1} of {steps.length} · {s.short}</span>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ol>
                <div className="gd-home" aria-hidden="true" />
              </div>
              <div className="gd-screen"><Board /></div>
              <nav className="gd-rail" aria-label="Steps in GUDDA's story">
                {steps.map((s, i) => (
                  <button key={s.short} type="button" onClick={() => go(i)} aria-current={i === scene ? "step" : undefined} data-past={i < scene || undefined}>
                    <span>{s.short}</span><b aria-hidden="true"><i /></b>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          <OurPromise />
          <Services />

          <div className="gd-ask container" data-stop="ask">
            <div className="gd-ask-bot" data-perch aria-hidden="true" />
            <div data-stagger className="gd-ask-copy">
              <h2>Tell Us What&apos;s <em>Slowing You Down.</em></h2>
              <p className="lead">We don&apos;t just automate tasks. We automate the way businesses work.</p>
              <div className="gd-ask-cta" data-cheer>
                <a className="btn btn-primary" href={bookingHref()} target="_blank" rel="noopener noreferrer" data-track="book_meeting" data-location="gudda">
                  Automate My Business<span className="arrow" aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </MotionConfig>
    </LazyMotion>
  );
}
