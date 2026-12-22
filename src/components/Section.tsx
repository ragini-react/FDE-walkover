/** Two-column section: a sticky numbered label on the left, content on the right. */
export function Section({ n, label, children, id }: { n?: string; label: string; children: React.ReactNode; id?: string }) {
  const hid = id ? `${id}-h` : undefined;
  return (
    <section className="section" id={id} aria-labelledby={hid}>
      <div className="container section-grid">
        <header className="section-label">{n && <span className="num">{n}</span>}<h2 id={hid}>{label}</h2></header>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}

/** Large section heading with optional lede. */
export function SectionHead({ id, n, label, title, lede, split }: { id?: string; n?: string; label: string; title: React.ReactNode; lede?: string; split?: boolean }) {
  return (
    <div className={`section-head${split ? " split" : ""}`} data-reveal>
      <div>
        <span className="eyebrow">{n ? <span className="num">{n}</span> : <span className="dot" />}{label}</span>
        <h2 id={id}>{title}</h2>
      </div>
      {lede && <p className="lead">{lede}</p>}
    </div>
  );
}
