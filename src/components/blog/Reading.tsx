"use client";
import { useEffect, useRef, useState } from "react";

export type TocItem = { id: string; text: string; children?: { id: string; text: string }[] };

/** A thin bar under the header showing how much of the article has been read. */
export function ReadingProgress({ target }: { target: string }) {
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = document.getElementById(target);
      if (!el || !bar.current) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const k = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
      bar.current.style.transform = `scaleX(${k})`;
    };
    const queue = () => { raf ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, [target]);
  return <div className="bp-progress" aria-hidden="true"><span ref={bar} /></div>;
}

function Links({ items, active, onPick }: { items: TocItem[]; active: string; onPick?: () => void }) {
  return (
    <ol>
      {items.map((it) => {
        const open = it.id === active || it.children?.some((c) => c.id === active);
        return (
          <li key={it.id} data-open={open || undefined}>
            <a href={`#${it.id}`} aria-current={it.id === active ? "true" : undefined} onClick={onPick}>{it.text}</a>
            {it.children && (
              <ol>{it.children.map((c) => <li key={c.id}><a href={`#${c.id}`} aria-current={c.id === active ? "true" : undefined} onClick={onPick}>{c.text}</a></li>)}</ol>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/** Contents list: a sticky sidebar on wide screens, a collapsed panel above the text on small ones. */
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState("");
  const panel = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const ids = items.flatMap((i) => [i.id, ...(i.children?.map((c) => c.id) ?? [])]);
    let raf = 0;
    const update = () => {
      raf = 0;
      // The current heading is the last one that has passed the upper third of the screen.
      const line = window.innerHeight * 0.3;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const queue = () => { raf ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
  }, [items]);

  return (
    <>
      <nav className="bp-toc" aria-labelledby="toc-h">
        <p id="toc-h" className="label">In this article</p>
        <Links items={items} active={active} />
      </nav>
      <details className="bp-toc-m" ref={panel}>
        <summary>In this article</summary>
        <nav aria-label="In this article">
          <Links items={items} active={active} onPick={() => { if (panel.current) panel.current.open = false; }} />
        </nav>
      </details>
    </>
  );
}
