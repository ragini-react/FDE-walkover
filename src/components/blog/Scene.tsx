"use client";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { useAutoplay } from "@/lib/useAutoplay";
import { keyframes } from "./motion";

/* One pause switch for the whole page: pausing any scene pauses them all. */
let paused = false;
const listeners = new Set<() => void>();
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
const usePaused = () => useSyncExternalStore(subscribe, () => paused, () => false);
const toggle = () => { paused = !paused; listeners.forEach((f) => f()); };

/** Pause / play button, icon only. */
export function MotionToggle() {
  const off = usePaused();
  const label = off ? "Play animations" : "Pause animations";
  return (
    <button type="button" className="sc-toggle" onClick={toggle} aria-label={label}>
      <svg viewBox="0 0 16 16" aria-hidden="true">{off ? <path className="fill" d="M5.5 3.5l7 4.5-7 4.5z" /> : <path d="M5.5 4v8M10.5 4v8" />}</svg>
    </button>
  );
}

/**
 * Plays the timelines (see motion.ts) of everything inside it, as one loop of `dur` seconds.
 * Runs only while on screen, and resumes where it stopped.
 */
export function Scene({ dur, className = "", children }: { dur: number; className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const running = useRef<Animation[]>([]);
  const { enabled, playing } = useAutoplay(root, 0.2);
  const off = usePaused();

  useEffect(() => {
    if (!enabled || !root.current) return;
    running.current = [...root.current.querySelectorAll<HTMLElement>("[data-m]")].map((el) => {
      const a = el.animate(keyframes(el.dataset.m!, dur), { duration: dur * 1000, iterations: Infinity });
      a.pause();
      // Open on the finished picture, which the visitor already sees, then loop from there.
      a.currentTime = (dur - 2.6) * 1000;
      return a;
    });
    return () => { running.current.forEach((a) => a.cancel()); running.current = []; };
  }, [enabled, dur]);

  useEffect(() => { running.current.forEach((a) => (playing && !off ? a.play() : a.pause())); }, [enabled, playing, off, dur]);

  return <div ref={root} className={`sc ${className}`}>{children}</div>;
}
