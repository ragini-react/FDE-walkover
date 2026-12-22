"use client";
import { useEffect, useRef } from "react";

/**
 * "Chaos → one line": many faint, tangled lines drift on the left and resolve
 * into a single bright line on the right. Scrolling untangles them further.
 * Pure canvas, no dependencies. Pauses off-screen; static for reduced motion.
 */
export function HeroLines({ className = "hero-lines" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true, t = Math.random() * 100;
    let ink = "255,255,255";

    // Resolve the CSS text colour (may be oklch) to r,g,b via a 1px canvas.
    const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const readInk = () => {
      if (!probe) return;
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = getComputedStyle(canvas).color;
      probe.fillRect(0, 0, 1, 1);
      const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
      ink = `${r},${g},${b}`;
    };

    // Per-line random phases, fixed for the session.
    const N_MAX = 110;
    const seeds = Array.from({ length: N_MAX }, () => [Math.random() * 6.28, Math.random() * 6.28, 0.6 + Math.random() * 0.8, Math.random() * 6.28]);

    const smooth = (a: number, b: number, x: number) => {
      const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return k * k * (3 - 2 * k);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // A collapsed canvas (hidden, mid-layout or mid-reload) has no size: every
      // position below would be NaN and createRadialGradient would throw.
      if (!(w > 0 && h > 0)) return;
      const n = w < 640 ? 60 : Math.min(N_MAX, Math.round(w / 9));
      const mid = h * 0.5;
      const spread = h * 0.42;
      const amp = h * 0.2;
      const scroll = Math.min(1, Math.max(0, window.scrollY / (h * 1.2)));
      const c0 = 0.3 - 0.22 * scroll, c1 = 0.74 - 0.3 * scroll; // where lines resolve
      const step = w < 640 ? 5 : 6;
      ctx.lineWidth = 1;

      for (let i = 0; i < n; i++) {
        const [p1, p2, sp, p3] = seeds[i];
        const off = (i / (n - 1) - 0.5) * 2 * spread;
        ctx.beginPath();
        for (let x = 0; x <= w + step; x += step) {
          const u = x / w;
          const k = 1 - smooth(c0, c1, u);
          const noise =
            Math.sin(u * 7.0 * sp + p1 + t * 0.9) * 0.55 +
            Math.sin(u * 13.0 + p2 - t * 0.6 * sp) * 0.3 +
            Math.sin(u * 3.1 + p3 + t * 0.35) * 0.45;
          const y = mid + k * (off * 0.55 + noise * amp);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${ink},${0.07 + (i % 5 === 0 ? 0.06 : 0)})`;
        ctx.stroke();
      }

      // The resolved line, crisp, plus a soft travelling pulse.
      const start = w * c1;
      ctx.beginPath(); ctx.moveTo(start, mid); ctx.lineTo(w, mid);
      ctx.strokeStyle = `rgba(${ink},0.85)`; ctx.lineWidth = 1.25; ctx.stroke();
      const px = start + ((t * 0.12) % 1) * (w - start);
      const g = ctx.createRadialGradient(px, mid, 0, px, mid, 30);
      g.addColorStop(0, `rgba(${ink},0.3)`); g.addColorStop(1, `rgba(${ink},0)`);
      ctx.fillStyle = g; ctx.fillRect(px - 30, mid - 30, 60, 60);
      ctx.beginPath(); ctx.arc(px, mid, 2.2, 0, Math.PI * 2); ctx.fillStyle = `rgba(${ink},1)`; ctx.fill();
    };

    const loop = () => {
      t += 0.004;
      draw();
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    readInk(); resize(); draw();
    if (!reduce) raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => { resize(); draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => { readInk(); draw(); };
    mq.addEventListener("change", onScheme);
    const onScroll = () => { if (reduce) draw(); };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      mq.removeEventListener("change", onScheme); window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
