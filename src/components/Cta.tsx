import Link from "next/link";
import { bookingHref, ctaLabels } from "@/config/site";

type Props = { size?: "sm"; location: string; variant?: "primary" | "secondary"; href?: string };

export function BookButton({ size, location, variant = "primary", href = bookingHref() }: Props) {
  const external = href.startsWith("http");
  const cls = `btn btn-${variant}${size ? " btn-sm" : ""}`;
  const inner = <>{ctaLabels.book}<span className="arrow" aria-hidden="true">→</span></>;
  return external ? (
    <a className={cls} href={href} target="_blank" rel="noopener noreferrer" data-track="book_meeting" data-location={location}>
      {inner}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link className={cls} href={href} data-track="book_meeting" data-location={location}>{inner}</Link>
  );
}

/** Book a call, plus a quiet second step for people not ready to book. */
export function CtaPair({ location }: { location: string }) {
  return (
    <div className="cta-row">
      <BookButton location={location} />
      <Link className="btn btn-secondary" href="/how-we-work" data-track="how_we_work" data-location={location}>See how we work</Link>
    </div>
  );
}
