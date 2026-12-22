"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { BookButton } from "./Cta";

/**
 * Small-screen action bar: "Book a call" plus WhatsApp, pinned to the bottom once the
 * visitor has scrolled past the first screen. Hidden on /contact (which is all CTAs)
 * and on wide screens, where the header button is always visible (see .mcta in globals.css).
 */
export function MobileCta() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname.startsWith("/contact")) return null;

  return (
    <div className="mcta" data-show={show} aria-hidden={!show} inert={!show}>
      <BookButton location="mobile_bar" />
      <a className="btn btn-secondary" href={site.whatsapp.href} target="_blank" rel="noopener noreferrer" data-track="whatsapp" data-location="mobile_bar">
        WhatsApp<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
