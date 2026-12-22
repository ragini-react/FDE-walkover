import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { services } from "@/content/services";
import { articleHref, articles } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const core = ["/", "/problems", "/services", "/how-we-work", "/technology", "/industries", "/results", "/about", "/insights", "/blog", "/contact"];
  return [
    ...core.map((p) => ({ url: absoluteUrl(p), lastModified: now, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...articles.map((a) => ({ url: absoluteUrl(articleHref(a)), lastModified: new Date(a.updated ?? a.published), changeFrequency: "monthly" as const, priority: a.path ? 0.8 : 0.6 })),
  ];
}
