/**
 * Page-specific hero visuals. Pure SVG/CSS, decorative only (aria-hidden),
 * so each inner page has its own focal point instead of one shared canvas.
 */

/** Problems — an inbox of manual chores being taken off your plate. */
export function InboxArt({ items }: { items: string[] }) {
  return (
    <div className="art inbox" aria-hidden="true">
      <div className="inbox-bar"><i /><i /><i /><span>Your team&rsquo;s week</span></div>
      <ul>
        {items.map((t, i) => (
          <li key={t} style={{ ["--i" as string]: i }}>
            <span className="tick" />
            <span className="task">{t}</span>
            <span className="badge">Automated</span>
          </li>
        ))}
      </ul>
      <div className="inbox-foot"><span className="label">Hours back</span><span className="meter"><span /></span></div>
    </div>
  );
}

/** Industries — names drifting past in two directions. */
export function MarqueeArt({ rows }: { rows: string[][] }) {
  return (
    <div className="art marquee-art" aria-hidden="true">
      {rows.map((row, r) => (
        <div key={r} className={`mq${r % 2 ? " rev" : ""}`}>
          <div className="mq-track">{[...row, ...row].map((w, i) => <span key={i}>{w}</span>)}</div>
        </div>
      ))}
    </div>
  );
}

/** Results — a quiet rising chart. */
export function RiseArt() {
  const bars = [18, 26, 24, 38, 44, 52, 61, 70, 84, 100];
  return (
    <div className="art rise-art" aria-hidden="true">
      {bars.map((b, i) => <span key={i} style={{ ["--h" as string]: `${b}%`, ["--i" as string]: i }} />)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 86 L11 78 L22 79 L33 64 L44 58 L55 49 L66 40 L77 31 L88 17 L100 2" /></svg>
    </div>
  );
}

/** About — the founding year, set large. */
export function YearArt({ from }: { from: number }) {
  return (
    <div className="art year" aria-hidden="true">
      <span className="y1">{from}</span>
      <span className="y-line" />
      <span className="y2">Now</span>
    </div>
  );
}

/** Service detail — the delivery plan as a checklist being completed. */
export function SpecArt({ title, steps, tools }: { title: string; steps: string[]; tools: string[] }) {
  return (
    <div className="art spec" aria-hidden="true">
      <div className="spec-head"><span className="label">{title}</span><span className="live">In delivery</span></div>
      <ol>
        {steps.map((s, i) => (
          <li key={s} style={{ ["--i" as string]: i }}><span className="num">0{i + 1}</span><span>{s}</span><span className="ok">✓</span></li>
        ))}
      </ol>
      {tools.length > 0 && <div className="spec-foot">{tools.map((t) => <span key={t}>{t}</span>)}</div>}
    </div>
  );
}
