"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import * as m from "motion/react-m";
import { services, type ServiceId } from "@/content/gudda";
import { useAutoplay } from "@/lib/useAutoplay";

/**
 * What we automate. One card is always "being worked on": GUDDA sits on it (lib/gudda/stage
 * follows `data-on`) and its little picture comes alive. Pointing at a card calls GUDDA over.
 */
const art: Record<ServiceId, ReactNode> = {
  leads: <><path d="M10 12h44L38 32v14l-12 6V32z" /><g className="fall"><circle cx="24" cy="5" r="3" /><circle cx="33" cy="3" r="3" /><circle cx="42" cy="5" r="3" /></g></>,
  email: <><rect x="8" y="16" width="48" height="34" rx="6" /><path className="flap" d="M9 20l23 17 23-17" /><circle className="pop" cx="55" cy="16" r="6" /></>,
  support: <><path d="M8 16a6 6 0 016-6h26a6 6 0 016 6v14a6 6 0 01-6 6H24l-9 8v-8h-1a6 6 0 01-6-6z" /><g className="dots"><circle cx="19" cy="23" r="2.4" /><circle cx="27" cy="23" r="2.4" /><circle cx="35" cy="23" r="2.4" /></g><path className="draw" pathLength="1" d="M52 24h1a5 5 0 015 5v13a5 5 0 01-5 5v7l-8-7H31" /></>,
  social: <><path d="M12 26v12h8l20 12V14L20 26z" /><g className="waves"><path d="M46 25a10 10 0 010 14" /><path d="M51 19a18 18 0 010 26" /></g></>,
  data: <><path d="M10 52h44" /><g className="bars"><rect x="14" y="32" width="8" height="16" rx="2" /><rect x="28" y="22" width="8" height="26" rx="2" /><rect x="42" y="12" width="8" height="36" rx="2" /></g></>,
  ops: <><g className="turn"><circle cx="32" cy="32" r="9" /><circle cx="32" cy="32" r="17" strokeDasharray="6.7 6.65" strokeWidth="6" strokeLinecap="butt" /></g></>,
  booking: <><rect x="10" y="14" width="44" height="40" rx="6" /><path d="M10 25h44M21 9v9M43 9v9" /><path className="draw" pathLength="1" d="M23 39l7 7 12-13" /></>,
  docs: <><path d="M16 8h22l12 12v36H16z" /><path d="M38 8v12h12M24 30h18M24 38h18M24 46h11" /><path className="scan" d="M10 16h46" /></>,
  agents: <><path d="M32 8v7" /><rect x="12" y="15" width="40" height="32" rx="12" /><g className="eyes"><circle cx="25" cy="31" r="3.4" /><circle cx="39" cy="31" r="3.4" /></g><path d="M7 27v9M57 27v9M22 55h20" /></>,
  flows: <><rect x="6" y="10" width="16" height="14" rx="4" /><rect x="42" y="10" width="16" height="14" rx="4" /><rect x="24" y="42" width="16" height="14" rx="4" /><path className="flow" d="M22 17h20M50 24v13a4 4 0 01-4 4M14 24v21a4 4 0 004 4h6" /></>,
};

export function Services() {
  const grid = useRef<HTMLUListElement>(null);
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  const { playing } = useAutoplay(grid, 0.05);

  // GUDDA hops to another card that is on screen, unless the visitor has chosen one.
  useEffect(() => {
    if (!playing || held) return;
    const next = () => setOn((now) => {
      const cards = Array.from(grid.current?.children ?? []), vh = window.innerHeight;
      const seen = cards.map((c, i) => ({ i, r: c.getBoundingClientRect() })).filter(({ r }) => r.top > vh * 0.2 && r.top + r.height * 0.6 < vh * 0.94).map(({ i }) => i);
      if (!seen.length) return now;
      return seen.find((i) => i > now) ?? seen[0];
    });
    const id = setInterval(next, 2600);
    return () => clearInterval(id);
  }, [playing, held]);

  return (
    <div className="gd-services container" data-stop="services">
      <div className="gd-services-head" data-stagger>
        <h2>What We <em>Automate</em></h2>
        <p className="lead">Pick the one that eats your week. GUDDA will take it from there.</p>
      </div>
      <ul className="gd-grid" ref={grid} onPointerLeave={() => setHeld(false)}>
        {services.map((s, i) => (
          <m.li key={s.id} className="gd-svc spot" data-on={i === on} data-perch={i === 0 ? "" : undefined}
            initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 5) * 0.06 }}
            whileHover={{ y: -6, transition: { type: "spring", stiffness: 320, damping: 22 } }} whileTap={{ scale: 0.98 }}
            onPointerEnter={() => { setOn(i); setHeld(true); }}>
            <svg viewBox="0 0 64 64" aria-hidden="true">{art[s.id]}</svg>
            <h3>{s.name}</h3>
            <p>{s.text}</p>
          </m.li>
        ))}
      </ul>
    </div>
  );
}
