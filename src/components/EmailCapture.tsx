"use client";
import { useId, useState } from "react";
import { site } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { submitLead } from "@/lib/lead";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * One field: email, with the "Start building" button inside it. Any address is accepted
 * (many owner-run businesses use Gmail or similar). The button opens the booking
 * calendar with the email filled in, and the address is saved as a lead (see /api/lead) so it isn't
 * lost if the visitor never books. The address itself is never sent to analytics, only its domain.
 */
export function EmailCapture({ location, size = "lg" }: { location: string; size?: "lg" | "md" }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const bookingUrl = (e: string) => `${site.bookingUrl}${site.bookingUrl.includes("?") ? "&" : "?"}email=${encodeURIComponent(e)}`;

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = email.trim().toLowerCase();
    if (!EMAIL.test(e)) return setError("Enter a valid email address.");
    const domain = e.split("@")[1];
    setError("");
    trackEvent("email_capture", { location, domain });
    // Open the calendar first, inside the click, so pop-up blockers allow it.
    window.open(bookingUrl(e), "_blank", "noopener,noreferrer");
    void submitLead({ kind: "email", email: e, location });
  }

  return (
    <form className={`ecap ecap-${size}`} onSubmit={submit} noValidate>
      <label className="sr-only" htmlFor={id}>Your email</label>
      <div className="ecap-field" data-invalid={error ? true : undefined}>
        <input id={id} type="email" inputMode="email" autoComplete="email" placeholder="Your email" value={email}
          onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }}
          aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-msg` : undefined} />
        <button type="submit" className="ecap-btn" data-track="book_meeting" data-location={location}>
          Start building<span className="arrow" aria-hidden="true">→</span>
        </button>
      </div>
      {error && <p id={`${id}-msg`} className="ecap-error" role="alert">{error}</p>}
    </form>
  );
}
