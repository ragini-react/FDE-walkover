import type { Faq } from "@/content/faqs";
import { JsonLd } from "./JsonLd";

/**
 * Native <details> accordion: keyboard accessible and content stays in the HTML.
 * Emits FAQPage structured data for exactly the questions shown (use once per page).
 */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p className="answer">{f.a}</p>
        </details>
      ))}
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }} />
    </div>
  );
}
