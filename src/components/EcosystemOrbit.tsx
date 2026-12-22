"use client";
import { useEffect, useRef, useState } from "react";
import { ProductMark } from "./ProductMark";
import { useAutoplay } from "@/lib/useAutoplay";
import type { Product } from "@/content/products";

export type OrbitProduct = Pick<Product, "id" | "name" | "mark" | "category" | "status" | "official">;

const STATS: { to: number; fmt: (v: number) => string; label: string }[] = [
  { to: 4, fmt: (v) => `${Math.round(v)}`, label: "core platforms" },
  { to: 2300, fmt: (v) => `${Math.round(v).toLocaleString("en-US")}+`, label: "apps connectable" },
  { to: 2.5, fmt: (v) => `${v.toFixed(1)}B+`, label: "API calls a month" },
];
const STEP_MS = 2800;
const COUNT_MS = 1600;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/** Counts 0 → 1 once, the first time `run` is true. Starts (and stays) at 1 on the server and without motion. */
function useOnce(run: boolean) {
  const [t, setT] = useState(1);
  const done = useRef(false);
  useEffect(() => {
    if (!run || done.current) return;
    done.current = true;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / COUNT_MS);
      setT(ease(k));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run]);
  return t;
}

/**
 * Technology hero: the Walkover ecosystem as an orbit. The four core platforms
 * circle close to the hub, the wider family further out, and a spotlight moves
 * from product to product with a pulse travelling out along its spoke. Hover or
 * focus a logo to hold the spotlight on it. Server, no-JS and reduced-motion views
 * are still: rings at rest, counters at their final values.
 */
export function EcosystemOrbit({ core, rest }: { core: OrbitProduct[]; rest: OrbitProduct[] }) {
  const all = [...core, ...rest];
  const n = all.length;
  const live = all.filter((p) => p.status === "Live").length;
  const ref = useRef<HTMLDivElement>(null);
  const { enabled, playing } = useAutoplay(ref);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const t = useOnce(enabled && playing);

  useEffect(() => {
    if (!enabled || !playing || held) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % n), STEP_MS);
    return () => clearTimeout(id);
  }, [enabled, playing, held, active, n]);

  const hold = (i: number) => { setActive(i); setHeld(true); };
  const release = () => setHeld(false);
  const p = all[active];

  const ring = (items: OrbitProduct[], offset: number, start: number, cls: string) => (
    <div className={`eco-ring ${cls}`}>
      {items.map((it, k) => {
        const i = offset + k;
        const a = start + (360 / items.length) * k;
        const on = i === active;
        return (
          <div key={it.id} className={`eco-item${on ? " is-on" : ""}`} style={{ ["--a" as string]: `${a}deg`, ["--i" as string]: i }}>
            <span className="eco-spoke" aria-hidden="true" />
            <div className="eco-pos">
              <div className="eco-up">
                <a href={`#${it.id}`} className="eco-tile" aria-label={`${it.name}: ${it.category}`}
                  onMouseEnter={() => hold(i)} onFocus={() => hold(i)} onMouseLeave={release} onBlur={release}>
                  <ProductMark p={it} size="md" />
                  <i className="eco-dot" data-s={it.status} aria-hidden="true" />
                  <span className="eco-name" aria-hidden="true">{it.name}</span>
                </a>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div ref={ref} className={`art eco${playing ? "" : " is-paused"}${held ? " is-held" : ""}`}>
      <div className="eco-head">
        <span className="label">Walkover ecosystem</span>
        <span className="eco-live"><i aria-hidden="true" />{live} live</span>
      </div>

      <div className="eco-stage">
        <span className="eco-orbit eco-orbit-1" aria-hidden="true"><i /></span>
        <span className="eco-orbit eco-orbit-2" aria-hidden="true"><i /></span>
        <span className="eco-glow" aria-hidden="true" />
        {ring(core, 0, -45, "eco-ring-core")}
        {ring(rest, core.length, -90, "eco-ring-rest")}
        <div className="eco-hub">
          <span className="eco-pulse" aria-hidden="true"><i /><i /></span>
          <b>{Math.round(n * t)}</b>
          <span>products</span>
        </div>
      </div>

      <div className="eco-card" aria-live="polite">
        <div key={p.id} className="eco-card-in">
          <ProductMark p={p} size="lg" />
          <div className="eco-card-copy">
            <div className="eco-card-top">
              <strong>{p.name}</strong>
              <span className="eco-status" data-s={p.status}>{p.status}</span>
            </div>
            <span className="eco-cat">{p.category}</span>
            <p>{p.official}</p>
          </div>
        </div>
        <ol className="eco-ticks" aria-hidden="true">
          {all.map((it, i) => <li key={it.id} className={i === active ? "is-on" : i < active ? "is-past" : ""} />)}
        </ol>
      </div>

      <dl className="eco-stats">
        {STATS.map((s) => (
          <div key={s.label}><dt>{s.label}</dt><dd>{s.fmt(s.to * t)}</dd></div>
        ))}
      </dl>
    </div>
  );
}
