import Link from "next/link";
import { Fragment } from "react";

/** Renders text with [label](href) links: internal paths become <Link>, others open in a new tab. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return <Fragment key={i}>{part}</Fragment>;
        const [, label, href] = m;
        return href.startsWith("/") ? (
          <Link key={i} className="inline-link" href={href}>{label}</Link>
        ) : (
          <a key={i} className="inline-link" href={href} target="_blank" rel="noopener noreferrer">{label}<span className="sr-only"> (opens in a new tab)</span></a>
        );
      })}
    </>
  );
}
