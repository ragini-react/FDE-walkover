"use client";
import { useEffect, useRef } from "react";
import { site } from "@/config/site";
import { ACCENTS, ambient } from "@/lib/ambient";
import { TAU, css } from "@/lib/film";

/**
 * Arcs rising from the bottom edge: centre and half-width as shares of the width, peak as a share of the height.
 * `at` lists where each of its dots starts along the arc.
 */
const ARCS = [
  { x: 0.42, half: 0.46, peak: 0.92, secs: 25, at: [0.62, 0.14], front: true },
  { x: 0.62, half: 0.5, peak: 0.82, secs: 28, at: [0.05], front: false },
  { x: 0.24, half: 0.38, peak: 0.68, secs: 21, at: [0.36], front: true },
  { x: 0.8, half: 0.4, peak: 0.66, secs: 22, at: [0.55, 0.08], front: true },
  { x: 0.5, half: 0.42, peak: 0.48, secs: 23, at: [0.52], front: false },
  { x: 0.12, half: 0.3, peak: 0.4, secs: 18, at: [0.7], front: true },
];

/** The brand name across the foot of the page, faint and slightly out of focus, with sharp dots gliding along thin arcs behind and in front of it. */
export function FooterWordmark() {
  const back = useRef<HTMLCanvasElement>(null), front = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!back.current || !front.current) return;
    return ambient([back.current, front.current], ([b, f], { w, h, t, ink }) => {
      const small = w < 700, floor = h + 12, r = small ? 4 : 6.5;
      b.lineWidth = 1;
      b.strokeStyle = css(ink, 0.12);
      ARCS.forEach((a, i) => {
        if (small && i > 3) return;
        const cx = w * (a.x + 0.018 * Math.sin(t * 0.16 + i * 1.9));
        const half = w * a.half * (small ? 1.35 : 1);
        const peak = h * a.peak * (1 + 0.04 * Math.sin(t * 0.21 + i));
        // The circle through both feet and the peak.
        const R = (half * half + peak * peak) / (2 * peak), cy = floor - peak + R;
        const reach = Math.atan2(half, R - peak);
        b.beginPath(); b.arc(cx, cy, R, -Math.PI / 2 - reach, -Math.PI / 2 + reach); b.stroke();
        const c = a.front ? f : b;
        a.at.forEach((from, n) => {
          const k = (from + t / a.secs) % 1;
          const at = -Math.PI / 2 + reach * (2 * k - 1) * (i % 2 ? -1 : 1);
          c.beginPath(); c.arc(cx + R * Math.cos(at), cy + R * Math.sin(at), n ? r * 0.6 : r, 0, TAU);
          const tone = (i + n * 2) % 4;
          c.fillStyle = tone === 3 ? css(ink, 0.45) : css(ACCENTS[tone]);
          c.fill();
        });
      });
    });
  }, []);

  return (
    <div className="fw" aria-hidden="true">
      <canvas ref={back} className="fw-dots" />
      {/* The box is cropped to the capitals, so the name sits exactly on the page grid. */}
      <svg className="container fw-name" viewBox="0 0 1000 125"><text x="-8.8" y="122.8">{site.brand.toUpperCase()}</text></svg>
      <canvas ref={front} className="fw-dots" />
    </div>
  );
}
