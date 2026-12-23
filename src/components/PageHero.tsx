import { JsonLd } from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo";

type Crumb = { name: string; path: string };
/**
 * split     — copy left, visual right (services, problems, results, service detail)
 * center    — centred copy, visual below (contact)
 * stack     — left-aligned headline, visual below (how we work)
 * editorial — oversized headline, lede beside it (about, industries, insights)
 * product   — split, for the technology ecosystem panel
 * blog      — simple and left-aligned, lede directly under a one-line headline (blog)
 * article   — narrow reading column (insight articles)
 */
type Variant = "split" | "center" | "stack" | "editorial" | "product" | "blog" | "article";

/**
 * Inner-page intro: one headline, one sentence, and an optional visual. Always light.
 * Crumbs are not shown on the page; they are emitted only as BreadcrumbList structured data.
 */
export function PageHero({ title, lede, crumbs, variant = "split", art, kicker, children }: {
  title: React.ReactNode; lede?: string; crumbs: Crumb[];
  variant?: Variant; art?: React.ReactNode; kicker?: string; children?: React.ReactNode;
}) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className={`intro intro-${variant}`}>
      <div className={`container intro-grid${art ? "" : " solo"}`}>
        <div className="intro-copy">
          <JsonLd data={breadcrumbLd(all)} />
          {kicker && <p className="eyebrow rise"><span className="dot" />{kicker}</p>}
          <h1 className="rise rise-1">{title}</h1>
          {lede && <p className="lead rise rise-2">{lede}</p>}
          {children && <div className="rise rise-3 intro-extra">{children}</div>}
        </div>
        {art && <div className="intro-art rise rise-2">{art}</div>}
      </div>
    </section>
  );
}
