import { NextResponse } from "next/server";

/**
 * Lead intake. Validates a submission from the site's forms and forwards it as JSON to
 * LEAD_WEBHOOK_URL (server-only; e.g. a viaSocket webhook that files it in the CRM and
 * notifies the team). Without that variable it answers 503, and the forms fall back to WhatsApp.
 *
 * Kinds:
 *   email — the email field next to "Book a call" (saved even if the visitor never books)
 *   brief — the "describe the problem" form on /contact
 */
export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { email: 254, problem: 4000, need: 120, timeline: 60, budget: 60, name: 120, company: 160, location: 60, page: 200 } as const;
type Field = keyof typeof LIMITS;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

export async function POST(req: Request) {
  const webhook = (process.env.LEAD_WEBHOOK_URL ?? "").trim();
  if (!webhook) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: a field people never see. Bots that fill it get a quiet success and nothing is sent.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const kind = body.kind === "brief" ? "brief" : body.kind === "email" ? "email" : null;
  const f = Object.fromEntries((Object.keys(LIMITS) as Field[]).map((k) => [k, clean(body[k], LIMITS[k])])) as Record<Field, string>;
  // Keep line breaks in the problem description.
  f.problem = typeof body.problem === "string" ? body.problem.trim().slice(0, LIMITS.problem) : "";
  f.email = f.email.toLowerCase();

  if (!kind || !EMAIL.test(f.email)) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  if (kind === "brief" && f.problem.length < 20) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const lead = {
    kind,
    submittedAt: new Date().toISOString(),
    ...Object.fromEntries(Object.entries(f).filter(([, v]) => v)),
    userAgent: clean(req.headers.get("user-agent"), 300),
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
  } catch (err) {
    console.error("[lead] forwarding failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "forward_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
