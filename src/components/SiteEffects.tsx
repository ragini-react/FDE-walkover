"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Progressive enhancement only: scroll reveals and analytics click tracking.
 * All content is visible without JavaScript.
 */
export function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in-view), [data-stagger]:not(.in-view)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in-view")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const section = pathname.startsWith("/services/") ? "service_page" : pathname === "/technology" ? "technology_page" : null;
    if (section) trackEvent("high_intent_view", { section, path: pathname });
  }, [pathname]);

  // Count figures up from zero when they enter the view ("30,000+", "2.5B+").
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = document.querySelectorAll<HTMLElement>("[data-count]");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        const el = en.target as HTMLElement;
        const m = (el.dataset.count || "").match(/^([^\d]*)([\d,.]+)(.*)$/);
        if (!m) return;
        const target = parseFloat(m[2].replace(/,/g, ""));
        const dec = (m[2].split(".")[1] || "").length;
        const comma = m[2].includes(",");
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / 1600);
          const v = target * (1 - Math.pow(1 - k, 3));
          const s = dec ? v.toFixed(dec) : Math.round(v).toLocaleString(comma ? "en-US" : undefined, { useGrouping: comma });
          el.textContent = m[1] + s + m[3];
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);

  // Mark when the dark footer is on screen, so the see-through bars above it can turn solid.
  useEffect(() => {
    const footer = document.querySelector(".footer"), root = document.documentElement;
    if (!footer || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => root.toggleAttribute("data-footer", e.isIntersecting));
    io.observe(footer);
    return () => { io.disconnect(); root.removeAttribute("data-footer"); };
  }, []);

  // Cursor spotlight on cards marked .spot.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest?.<HTMLElement>(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track]");
      if (el) trackEvent(el.dataset.track!, { location: el.dataset.location ?? "", path: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
