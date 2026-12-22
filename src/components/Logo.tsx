import { site } from "@/config/site";

/** MisterMake mark: three lines that resolve into one, the brand's idea in a glyph. */
export function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg className="mark" width={size * 1.5} height={size} viewBox="0 0 36 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M2 4.5C11 4.5 13 12 21 12" opacity="0.45" />
      <path d="M2 12h19" opacity="0.7" />
      <path d="M2 19.5C11 19.5 13 12 21 12" opacity="0.45" />
      <path d="M21 12h13" strokeWidth="2.6" />
    </svg>
  );
}

/** MisterMake wordmark. Inherits colour, so it follows the light/dark theme. */
export function Logo({ height }: { height?: string }) {
  return (
    <span className="brand" style={height ? { fontSize: height } : undefined}>
      <Mark />
      <span className="brand-word">{site.brand}</span>
    </span>
  );
}
