/**
 * Central brand + contact configuration.
 * Brand: MisterMake (official name), a forward deployed engineering team backed by Walkover.
 * Every company fact here is either verified from an official Walkover source
 * (see docs/RESEARCH.md) or read from an environment variable.
 */
const env = (k: string, d = "") => (process.env[k] ?? "").trim() || d;

export const site = {
  brand: "MisterMake",
  /** The company behind MisterMake — used as backing/credibility, not as the brand. */
  parentBrand: "Walkover",
  /** Service descriptor — final naming not yet approved, so it is configurable. */
  serviceName: env("NEXT_PUBLIC_SERVICE_NAME", "Forward Deployed Engineering"),
  shortServiceName: "MisterMake",
  legalName: "Walkover Web Solutions Pvt Ltd",
  url: env("NEXT_PUBLIC_SITE_URL", "https://solutions.walkover.in").replace(/\/$/, ""),
  parentUrl: "https://walkover.in",
  tagline: "You run your business. We take care of the rest.",
  description:
    "MisterMake builds custom AI agents, automates business processes, connects your software and develops custom applications — then deploys and manages them. You tell us what needs to improve; we handle the technology end to end.",
  foundingYear: 2010,
  city: "Indore",
  address: {
    street: "5th Floor, Wing B, LIC Tower, 28-29-30, PU-03, Scheme No.\u00a054",
    locality: "Indore",
    region: "Madhya Pradesh",
    postalCode: "452011",
    country: "IN",
  },
  whatsapp: { display: "+91 87188 82318", href: "https://wa.me/918718882318" },
  hours: "Monday to Friday, 10am to 8pm IST",
  /**
   * The one calendar every "Book a call" button opens. Defaults to the cal.id team
   * calendar; set NEXT_PUBLIC_BOOKING_URL to replace it everywhere at once.
   */
  bookingUrl: env("NEXT_PUBLIC_BOOKING_URL", "https://cal.id/team/viasocket/workflow-setup-discussion?layout=month&duration=30"),
  /** Length of the first call, used in all copy ("a 30–45 minute call"). */
  callLength: "30\u201345 minute",
  gtmId: env("NEXT_PUBLIC_GTM_ID"),
  privacyUrl: "https://www.termsfeed.com/live/07a7776a-e57f-42ff-8a73-f775e5b92781",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/walkover/" },
    { label: "X", href: "https://twitter.com/walkoverltd" },
    { label: "Instagram", href: "https://www.instagram.com/walkover.inc/" },
    { label: "Facebook", href: "https://www.facebook.com/walkoverltd" },
  ],
  /** Verified on walkover.in (Dec 2026). */
  facts: {
    teamSize: "About 250 people",
    businesses: "30,000+ businesses",
    apiCalls: "2.5B+ API calls a month (MSG91)",
  },
} as const;

export const ctaLabels = { book: "Book a call" } as const;

/** Where every "Book a call" goes. */
export const bookingHref = () => site.bookingUrl;

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Technology", href: "/technology" },
  { label: "About", href: "/about" },
] as const;

export const navMore = [
  { label: "Problems we solve", href: "/problems" },
  { label: "Industries", href: "/industries" },
  { label: "Results", href: "/results" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;
