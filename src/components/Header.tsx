"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, navMore, site } from "@/config/site";
import { BookButton } from "./Cta";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined);

  return (
    <header className="header" data-scrolled={scrolled || open}>
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label={`${site.brand} home`}><Logo /></Link>
        <nav className="nav" aria-label="Main">
          {nav.map((n) => <Link key={n.href} href={n.href} aria-current={active(n.href)}>{n.label}</Link>)}
        </nav>
        <div className="header-actions">
          <BookButton size="sm" location="header" />
        </div>
        <button className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}<i aria-hidden="true" />
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          <div className="container">
            <ul>
              {[...nav, ...navMore].map((n) => <li key={n.href}><Link href={n.href} aria-current={active(n.href)}>{n.label}</Link></li>)}
            </ul>
            <div className="cta-row"><BookButton location="mobile_nav" /></div>
          </div>
        </nav>
      )}
    </header>
  );
}
