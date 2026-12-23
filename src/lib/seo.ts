import type { Metadata } from "next";
import { absoluteUrl, site } from "@/config/site";

export function pageMetadata({ title, description, path, type = "website", image = "/opengraph-image", imageAlt, article }: {
  title: string; description: string; path: string; type?: "website" | "article";
  /** Share image path; defaults to the site-wide one. Services and insights pass their own. */
  image?: string;
  /** Describe the share image when it is a photo. */
  imageAlt?: string;
  /** Article details for Open Graph (use with type "article"). */
  article?: { publishedTime: string; modifiedTime: string; section: string; tags: string[]; authors: string[] };
}): Metadata {
  const url = absoluteUrl(path);
  // A page's own openGraph object replaces its parent's, so the share image is always
  // named explicitly (see the opengraph-image.tsx files).
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt ?? `${site.brand} — ${site.serviceName}` }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type, siteName: `${site.brand} — ${site.serviceName}`, locale: "en_IN", images, ...article },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const orgId = () => `${site.url}/#organization`;

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId(),
    name: site.brand,
    legalName: site.legalName,
    url: site.url,
    logo: absoluteUrl("/icon.svg"),
    parentOrganization: { "@type": "Organization", name: site.parentBrand, url: site.parentUrl },
    description: site.description,
    foundingDate: String(site.foundingYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    contactPoint: [{ "@type": "ContactPoint", url: absoluteUrl("/contact"), contactType: "sales", areaServed: "Worldwide", availableLanguage: ["en", "hi"] }],
    sameAs: [site.parentUrl, ...site.social.map((s) => s.href)],
    knowsAbout: ["AI agent development", "Business process automation", "Workflow automation", "System integration", "API development", "Custom software development", "Forward deployed engineering"],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}
