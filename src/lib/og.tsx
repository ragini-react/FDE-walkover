import { ImageResponse } from "next/og";
import { site } from "@/config/site";

/** Shared Open Graph image (1200×630) in the site's monochrome style: tangled lines resolving into one. */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const INK = "#1b1c20";
const MUTED = "#6e7078";
const BG = "#fbfbfa";

/** Deterministic "tangled lines into one" motif, drawn on the right-hand side. */
function lines() {
  const out: string[] = [];
  for (let i = 0; i < 28; i++) {
    const y0 = 40 + ((i * 37) % 300);
    const c1 = 30 + ((i * 53) % 320);
    const c2 = 60 + ((i * 71) % 260);
    out.push(`M0 ${y0} C 140 ${c1}, 240 ${c2}, 360 190 L 520 190`);
  }
  return out;
}

export function ogImage({ title, kicker }: { title: string; kicker?: string }) {
  const size = title.length > 60 ? 54 : title.length > 36 ? 62 : 78;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: BG, color: INK, position: "relative" }}>
        <svg width="520" height="380" viewBox="0 0 520 380" style={{ position: "absolute", right: 0, top: 60, opacity: 0.6 }}>
          <defs>
            <linearGradient id="fade" x1="0" y1="0" x2="520" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor={INK} stopOpacity="0" />
              <stop offset="0.45" stopColor={INK} stopOpacity="0.4" />
              <stop offset="1" stopColor={INK} stopOpacity="0.8" />
            </linearGradient>
          </defs>
          {lines().map((d, i) => <path key={i} d={d} fill="none" stroke="url(#fade)" strokeWidth={1} />)}
          <circle cx="470" cy="190" r="5" fill={INK} />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 600, letterSpacing: -0.6 }}>
          <svg width="40" height="20" viewBox="0 0 40 20"><path d="M2 3 C 14 3, 18 10, 24 10 M2 17 C 14 17, 18 10, 24 10 M2 10 H 38" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" /></svg>
          {site.brand}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 680 }}>
          {kicker && <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, textTransform: "uppercase", color: MUTED }}>{kicker}</div>}
          <div style={{ display: "flex", fontSize: size, fontWeight: 600, lineHeight: 1.04, letterSpacing: -2.5 }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: MUTED, borderTop: "1px solid #e4e4e0", paddingTop: 22 }}>
          <span>Price agreed up front. You pay once it works.</span>
          <span>Backed by {site.parentBrand} · Since {site.foundingYear}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
