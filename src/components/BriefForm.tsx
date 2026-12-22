"use client";
import { useState } from "react";
import { site } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { submitLead } from "@/lib/lead";

/**
 * "Describe the problem" brief.
 * direct=true (LEAD_WEBHOOK_URL is set): the brief is sent to /api/lead and the visitor sees a confirmation.
 * If sending fails, they are offered WhatsApp instead.
 * direct=false: the brief is composed into a WhatsApp message to the verified business number.
 */
const needs = [
  "Custom application development",
  "AI agents and assistants",
  "Operations and workflows",
  "Browser agents",
  "Integrations and infrastructure",
  "Putting our product inside AI assistants (MCP)",
  "Support for a system I already have",
  "Not sure yet",
];
const timelines = ["As soon as possible", "Within one month", "Within three months", "Just exploring"];
const budgets = {
  INR: ["Below ₹50,000", "₹50,000 – ₹1 lakh", "₹1 lakh – ₹3 lakh", "₹3 lakh – ₹5 lakh", "₹5 lakh – ₹10 lakh", "₹10 lakh+", "Not sure yet"],
  USD: ["Below $1,000", "$1,000 – $3,000", "$3,000 – $5,000", "$5,000 – $10,000", "$10,000+", "Not sure yet"],
} as const;
type Currency = keyof typeof budgets;

const MIN = 20;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function BriefForm({ direct = false }: { direct?: boolean }) {
  const [problem, setProblem] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [need, setNeed] = useState("");
  const [timeline, setTimeline] = useState("");
  const [currency, setCurrency] = useState<Currency>("INR");
  const [budget, setBudget] = useState("");
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sent, setSent] = useState<false | "direct" | "whatsapp">(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  function whatsappUrl() {
    const details = [
      ["Problem", problem.trim()],
      ["Need", need],
      ["Timeline", timeline],
      ["Budget", budget],
      ["Name", name.trim()],
      ["Company", company.trim()],
      ["Email", email.trim()],
    ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    const text = ["Hi MisterMake team, here is a brief.", "", ...details].join("\n");
    return `${site.whatsapp.href}?text=${encodeURIComponent(text)}`;
  }

  function sendOnWhatsApp() {
    trackEvent("send_brief", { location: "contact_brief", channel: "whatsapp", need: need || "unspecified" });
    window.open(whatsappUrl(), "_blank", "noopener,noreferrer");
    setSent("whatsapp");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const okProblem = problem.trim().length >= MIN;
    const okEmail = EMAIL.test(email.trim());
    setError(okProblem ? "" : "Tell us a little more: a sentence or two is enough.");
    setEmailError(!direct || okEmail ? "" : "Enter an email address so the engineer can reply.");
    if (!okProblem) return document.getElementById("brief-problem")?.focus();
    if (direct && !okEmail) return document.getElementById("brief-email")?.focus();
    if (!direct) return sendOnWhatsApp();

    setSending(true);
    setFailed(false);
    const ok = await submitLead({
      kind: "brief", email: email.trim(), problem: problem.trim(), need, timeline, budget,
      name: name.trim(), company: company.trim(), location: "contact_brief", website,
    });
    setSending(false);
    if (!ok) return setFailed(true);
    trackEvent("send_brief", { location: "contact_brief", channel: "direct", need: need || "unspecified" });
    setSent("direct");
  }

  if (sent === "direct") {
    return (
      <div className="brief-done" role="status">
        <p className="big">Thanks. Your brief is with our engineers.</p>
        <p>An engineer reads it and replies to {email.trim()} with how we&rsquo;d solve it, and what it would cost. Nothing is built or charged until you agree.</p>
        <p className="note">Something urgent? Message us on WhatsApp at {site.whatsapp.display}.</p>
      </div>
    );
  }

  if (sent) {
    return (
      <div className="brief-done" role="status">
        <p className="big">Your brief is ready in WhatsApp.</p>
        <p>Press send there. An engineer reads it and replies with how we&rsquo;d solve it, and what it would cost. Nothing is built or charged until you agree.</p>
        <p className="note">WhatsApp didn&rsquo;t open? Message us on {site.whatsapp.display}.</p>
        <div className="cta-row">
          <button type="button" className="btn btn-secondary" onClick={() => setSent(false)}>Edit the brief</button>
        </div>
      </div>
    );
  }

  return (
    <form className="brief-form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="brief-problem">Describe the problem <span aria-hidden="true">*</span></label>
        <textarea id="brief-problem" rows={5} required value={problem} onChange={(e) => setProblem(e.target.value)}
          placeholder="e.g. Enquiries come in on WhatsApp and email, and half of them never get a follow-up. We lose track of who asked for what."
          aria-invalid={error ? true : undefined} aria-describedby={error ? "brief-err" : "brief-hint"} />
        {error ? <p className="field-error" id="brief-err">{error}</p> : <p className="field-hint" id="brief-hint">In your own words. No technical detail needed.</p>}
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="brief-need">What do you need help with?</label>
          <select id="brief-need" value={need} onChange={(e) => setNeed(e.target.value)}>
            <option value="">Select one…</option>
            {needs.map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="brief-timeline">Expected timeline</label>
          <select id="brief-timeline" value={timeline} onChange={(e) => setTimeline(e.target.value)}>
            <option value="">Select…</option>
            {timelines.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="brief-email">Email{direct && <> <span aria-hidden="true">*</span></>}</label>
        <input id="brief-email" type="email" inputMode="email" autoComplete="email" required={direct} value={email}
          onChange={(e) => { setEmail(e.target.value); if (emailError) setEmailError(""); }}
          aria-invalid={emailError ? true : undefined} aria-describedby={emailError ? "brief-email-err" : "brief-email-hint"} />
        {emailError ? <p className="field-error" id="brief-email-err">{emailError}</p> : <p className="field-hint" id="brief-email-hint">{direct ? "Where the engineer sends the reply." : "Optional. Added to your WhatsApp message."}</p>}
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="brief-website">Website</label>
        <input id="brief-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="brief-name">Your name</label>
          <input id="brief-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="brief-company">Company</label>
          <input id="brief-company" type="text" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
        </div>
      </div>
      <fieldset className="field">
        <legend>Approximate budget <span className="muted">(optional)</span></legend>
        <div className="budget">
          <div className="seg" role="radiogroup" aria-label="Currency">
            {(Object.keys(budgets) as Currency[]).map((c) => (
              <button key={c} type="button" role="radio" aria-checked={currency === c} className={currency === c ? "on" : undefined}
                onClick={() => { setCurrency(c); setBudget(""); }}>{c === "INR" ? "INR (₹)" : "USD ($)"}</button>
            ))}
          </div>
          <select aria-label="Budget range" value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">Select…</option>
            {budgets[currency].map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
      </fieldset>
      {failed && (
        <div className="brief-failed" role="alert">
          <p>We couldn&rsquo;t send your brief just now. Send it on WhatsApp instead; everything you wrote is included.</p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={sendOnWhatsApp}>Send on WhatsApp<span className="sr-only"> (opens in a new tab)</span></button>
        </div>
      )}
      <div className="brief-submit">
        {direct ? (
          <button type="submit" className="btn btn-primary" disabled={sending} aria-busy={sending}>{sending ? "Sending\u2026" : "Send the brief"}<span className="arrow" aria-hidden="true">→</span></button>
        ) : (
          <button type="submit" className="btn btn-primary">Send the brief on WhatsApp<span className="arrow" aria-hidden="true">→</span><span className="sr-only"> (opens WhatsApp in a new tab)</span></button>
        )}
        <ul className="brief-promise"><li>Nothing up front</li><li>Pay only once it works the way you asked</li></ul>
      </div>
    </form>
  );
}
