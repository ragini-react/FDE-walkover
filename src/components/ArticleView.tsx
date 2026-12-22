import Link from "next/link";
import { PageHero } from "./PageHero";
import { FinalCta } from "./FinalCta";
import { JsonLd } from "./JsonLd";
import { FaqList } from "./Faq";
import { Rich } from "./Rich";
import { articleHref, type Article } from "@/content/insights";
import { getService } from "@/content/services";
import { absoluteUrl } from "@/config/site";
import { orgId } from "@/lib/seo";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** One article or guide: hero, sticky facts aside, prose with tables, optional FAQ, closing CTA. */
export function ArticleView({ a, crumbs }: { a: Article; crumbs: { name: string; path: string }[] }) {
  const href = articleHref(a);
  const modified = a.updated ?? a.published;
  return (
    <>
      <PageHero variant="article" kicker={`${a.category} · ${a.readMinutes} min read`} title={a.title} lede={a.description} crumbs={crumbs} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, datePublished: a.published, dateModified: modified, author: { "@id": orgId() }, publisher: { "@id": orgId() }, mainEntityOfPage: absoluteUrl(href), image: absoluteUrl(`${href}/opengraph-image`) }} />
      <section className="section">
        <div className="container section-grid article-grid">
          <aside className="article-aside">
            <div><span className="label">Published</span><p><time dateTime={a.published}>{fmt(a.published)}</time></p></div>
            {a.updated && a.updated !== a.published && <div><span className="label">Updated</span><p><time dateTime={a.updated}>{fmt(a.updated)}</time></p></div>}
            <div><span className="label">Reading time</span><p>{a.readMinutes} minutes</p></div>
            <div>
              <span className="label">Related services</span>
              <ul>{a.related.map((r) => <li key={r}><Link href={`/services/${r}`}>{getService(r)!.name} <span aria-hidden="true">→</span></Link></li>)}</ul>
            </div>
          </aside>
          <article className="prose">
            {a.disclosure && <p className="prose-note"><span className="label">Disclosure</span> {a.disclosure}</p>}
            {a.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.body.map((p) => <p key={p}><Rich text={p} /></p>)}
                {s.list && <ul>{s.list.map((l) => <li key={l}><Rich text={l} /></li>)}</ul>}
                {s.table && (
                  <div className="prose-table" role="region" aria-label={s.table.caption} tabIndex={0}>
                    <table style={{ minWidth: `${Math.max(34, s.table.head.length * 8.5)}rem` }}>
                      <caption>{s.table.caption}</caption>
                      <thead><tr>{s.table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
                      <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                )}
                {s.after?.map((p) => <p key={p}><Rich text={p} /></p>)}
              </section>
            ))}
            {a.faqs && a.faqs.length > 0 && (
              <section className="prose-faq">
                <h2>Questions</h2>
                <FaqList items={a.faqs} />
              </section>
            )}
          </article>
        </div>
      </section>
      <FinalCta title="Want help putting this" accent="into practice?" />
    </>
  );
}
