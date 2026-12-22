import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { FinalCta } from "@/components/FinalCta";
import { SpecArt } from "@/components/Art";
import { JsonLd } from "@/components/JsonLd";
import { getService, services } from "@/content/services";
import { getProduct } from "@/content/products";
import { absoluteUrl } from "@/config/site";
import { orgId, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, image: `/services/${s.slug}/opengraph-image` }) : {};
}

export default async function ServicePage({ params }: Params) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const prods = s.products.map(getProduct).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const related = s.related.map(getService).filter((x): x is NonNullable<typeof x> => Boolean(x));
  let n = 0;
  const num = () => String(++n).padStart(2, "0");
  return (
    <>
      <PageHero kicker={`Service · ${s.group}`} title={s.name} lede={s.short} crumbs={[{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]}
        art={<SpecArt title="Delivery plan" steps={s.how.map((h) => h.title)} tools={prods.map((p) => p.name)} />} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.name, serviceType: s.name, description: s.metaDescription, url: absoluteUrl(`/services/${s.slug}`), provider: { "@id": orgId() }, areaServed: "Worldwide", audience: { "@type": "BusinessAudience", audienceType: s.who.join("; ") } }} />

      <Section n={num()} label="What it is">
        <div className="what-grid">
          <p className="what-lead">{s.what}</p>
          <div className="who"><span className="label">Who it&rsquo;s for</span><ul className="checks">{s.who.map((w) => <li key={w}>{w}</li>)}</ul></div>
        </div>
      </Section>

      {s.possible && (
        <Section n={num()} label="What becomes possible">
          <ol className="poss" data-stagger>
            {s.possible.map((p, i) => (
              <li key={p.title}>
                <span className="poss-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      <Section n={num()} label="How we do it">
        <ol className="how-grid" data-stagger>
          {s.how.map((h, i) => (
            <li key={h.title} className="how-card">
              <span className="how-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </li>
          ))}
        </ol>
        <div className="deliv">
          <p className="label">What you get</p>
          <ul className="chips">{s.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </Section>

      <Section n={num()} label="In practice">
        <p className="label">Illustrative example — not a customer case study</p>
        <p className="statement">{s.example.title}</p>
        <div className="ba">
          <div className="before"><span className="label">Before</span><p>{s.example.before}</p></div>
          <div className="after"><span className="label">After</span><p>{s.example.after}</p></div>
        </div>
        {s.ongoing && <p className="ongoing"><strong>After launch — </strong>{s.ongoing}</p>}
        {prods.length > 0 && (
          <p className="note" style={{ marginTop: "1rem" }}>Often built with {prods.map((p, i) => <span key={p.id}>{i ? ", " : ""}<Link className="inline-link" href={`/technology#${p.id}`}>{p.name}</Link></span>)}, or third-party tools when they fit better.</p>
        )}
      </Section>

      <Section n={num()} label="Often part of the same system">
        <ul className="rel-list">
          {related.map((r) => (
            <li key={r.slug}><Link href={`/services/${r.slug}`} className="rel"><span className="rel-name">{r.name}</span><span className="rel-short">{r.short}</span><span className="rel-go" aria-hidden="true">→</span></Link></li>
          ))}
        </ul>
      </Section>
      <FinalCta />
    </>
  );
}
