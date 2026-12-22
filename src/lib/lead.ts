/**
 * Sends a lead to /api/lead (which forwards it to LEAD_WEBHOOK_URL).
 * Resolves true only when the lead was delivered; callers fall back to WhatsApp otherwise.
 */
export type LeadInput = {
  kind: "email" | "brief";
  email: string;
  problem?: string; need?: string; timeline?: string; budget?: string;
  name?: string; company?: string; location?: string;
  /** Honeypot value from a hidden field; should always be empty. */
  website?: string;
};

export async function submitLead(lead: LeadInput): Promise<boolean> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, page: window.location.pathname }),
      keepalive: true,
    });
    return res.ok;
  } catch {
    return false;
  }
}
