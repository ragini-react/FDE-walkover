"use client";
import { useEffect, useRef } from "react";
import { ACCENTS, ambient } from "@/lib/ambient";
import { TAU, both, css } from "@/lib/film";

const PER_SIDE = 9, SECS = 6;

/** Lines from both edges of the page run into the email field, with dots carrying things in along them. */
export function ClosingLines() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current, field = canvas?.parentElement?.querySelector(".ecap-field");
    if (!canvas || !field) return;
    return ambient([canvas], ([c], { w, h, t, ink }) => {
      const at = canvas.getBoundingClientRect(), to = field.getBoundingClientRect();
      const y = to.top - at.top + to.height / 2, run = to.left - at.left;
      if (run < 120) return; // No room beside the field on small screens.
      c.lineWidth = 1;
      for (const side of [-1, 1]) {
        const edge = side < 0 ? 0 : w, end = side < 0 ? run : to.right - at.left, d = end - edge;
        for (let i = 0; i < PER_SIDE; i++) {
          const n = i / (PER_SIDE - 1) - 0.5;
          const y0 = h * (0.5 + n * 0.84) + 7 * Math.sin(t * 0.35 + i * 1.3 + side);
          const x1 = edge + d * 0.5, x2 = edge + d * 0.42;
          const g = c.createLinearGradient(edge, 0, end, 0);
          g.addColorStop(0, css(ink, 0.04)); g.addColorStop(1, css(ink, 0.24));
          c.strokeStyle = g;
          c.beginPath(); c.moveTo(edge, y0); c.bezierCurveTo(x1, y0, x2, y, end, y); c.stroke();
          if (i % 2 === (side < 0 ? 0 : 1)) continue;
          const k = (t / SECS + i * 0.37 + (side < 0 ? 0 : 0.21)) % 1, p = both(k), q = 1 - p;
          const x = q * q * q * edge + 3 * q * q * p * x1 + 3 * q * p * p * x2 + p * p * p * end;
          const yy = q * q * q * y0 + 3 * q * q * p * y0 + 3 * q * p * p * y + p * p * p * y;
          c.beginPath(); c.arc(x, yy, 3.5, 0, TAU);
          c.fillStyle = css(i % 4 === 3 ? ink : ACCENTS[i % 4], Math.min(1, k * 8, (1 - k) * 8)); c.fill();
        }
      }
    });
  }, []);

  return <canvas ref={ref} className="closing-lines" aria-hidden="true" />;
}
