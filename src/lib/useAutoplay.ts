"use client";
import { useEffect, useState, type RefObject } from "react";

/**
 * For decorative looping animations. `enabled` turns true after mount unless the
 * visitor prefers reduced motion (so the server render, no-JS and reduced-motion
 * views all show the finished state). `playing` is true only while the element is
 * on screen and the tab is visible, so loops never run in the background.
 */
export function useAutoplay(ref: RefObject<Element | null>, threshold = 0.25) {
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    setEnabled(true);
    let inView = false;
    const sync = () => setPlaying(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, [ref, threshold]);

  return { enabled, playing };
}
