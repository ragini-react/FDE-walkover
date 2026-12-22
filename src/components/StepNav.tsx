"use client";
import { useEffect, useState } from "react";

/** Sticky step index for the How we work page: highlights the step in view. Plain anchor links without JS. */
export function StepNav({ steps }: { steps: { id: string; name: string }[] }) {
  const [active, setActive] = useState(steps[0]?.id);

  useEffect(() => {
    const els = steps.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver((entries) => {
      const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (hit) setActive(hit.target.id);
    }, { rootMargin: "-35% 0px -55% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [steps]);

  const idx = Math.max(0, steps.findIndex((s) => s.id === active));
  return (
    <nav className="stepnav" aria-label="Steps">
      <div className="stepnav-bar" aria-hidden="true"><span style={{ transform: `scaleY(${(idx + 1) / steps.length})` }} /></div>
      <ol>
        {steps.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={s.id === active ? "step" : undefined}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>{s.name}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
