/**
 * Analytics abstraction. Events go to window.dataLayer (GTM/GA4-compatible).
 * Nothing is sent anywhere unless NEXT_PUBLIC_GTM_ID is configured.
 * Events: book_meeting, how_we_work, product_link, nav_click, high_intent_view, send_brief.
 */
type Payload = Record<string, string>;
declare global { interface Window { dataLayer?: unknown[] } }

export function trackEvent(event: string, payload: Payload = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });
}
