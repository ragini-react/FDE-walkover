import Link from "next/link";
import { EmailCapture } from "./EmailCapture";
import { site } from "@/config/site";
import { ClosingLines } from "./ClosingLines";

/** The closing ask: one headline, one line, the email field. */
export function FinalCta({ title = "Tell us what needs to work", accent = "better." }: { title?: string; accent?: string }) {
  return (
    <section className="closing" aria-labelledby="closing-h">
      <ClosingLines />
      <div className="container">
        <div className="closing-copy" data-stagger>
          <h2 id="closing-h">{title} <em>{accent}</em></h2>
          <p className="closing-sub">One conversation. No technical questionnaire.</p>
          <div className="closing-form"><EmailCapture location="final_cta" size="md" /></div>
          <p className="closing-meta">
            Prefer chat? <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer" data-track="whatsapp" data-location="final_cta">WhatsApp {site.whatsapp.display}</a> · or <Link href="/contact#brief">send a brief</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
