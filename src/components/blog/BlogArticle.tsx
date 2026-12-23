import Image from "next/image";
import Link from "next/link";
import { absoluteUrl, site } from "@/config/site";
import { blogPosts, displayTitle, getPost, postHref, type Block, type BlogPost } from "@/content/blog";
import { articleHref, getArticle } from "@/content/insights";
import { longDate } from "@/lib/dates";
import { breadcrumbLd, orgId } from "@/lib/seo";
import { FaqList } from "../Faq";
import { JsonLd } from "../JsonLd";
import { Rich } from "../Rich";
import { Diagram } from "./diagrams";
import { PostVisual } from "./heroes";
import { ReadingProgress, Toc, type TocItem } from "./Reading";
import { MotionToggle } from "./Scene";
import "./blog.css";

const Credit = ({ name, href }: { name: string; href: string }) => (
  <>Photo: <a href={href} target="_blank" rel="noopener noreferrer">{name} / Unsplash<span className="sr-only"> (opens in a new tab)</span></a></>
);

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p": return <p><Rich text={b.text} /></p>;
    case "h3": return <h3 id={b.id}>{b.n && <span className="bp-n" aria-hidden="true">{b.n}</span>}{b.text}</h3>;
    case "list": {
      const items = b.items.map((it) => typeof it === "string"
        ? <li key={it}><Rich text={it} /></li>
        : <li key={it[0]}><strong>{it[0]}</strong> <Rich text={it[1]} /></li>);
      return b.ordered ? <ol className="bp-list">{items}</ol> : <ul className="bp-list">{items}</ul>;
    }
    case "insight": return <p className="bp-insight"><span className="label">Key insight</span>{b.text}</p>;
    case "general": return <p className="bp-general"><span className="label">General example</span>{b.text}</p>;
    case "project": return (
      <div className="bp-project">
        <div className="bp-project-head">
          <span className="label">From our work</span>
          {b.status && <span className="bp-status" data-live={b.status.live}>{b.status.label}</span>}
        </div>
        <p className="bp-project-name">{b.name}</p>
        <ul className="checks">{b.does.map((d) => <li key={d}>{d}</li>)}</ul>
        {b.status && <p className="bp-project-note">{b.status.text}</p>}
      </div>
    );
    case "diagram": return <Diagram id={b.id} caption={b.caption} />;
    case "photo": return (
      <figure className="bp-fig">
        <Image src={b.image.src} width={b.image.width} height={b.image.height} alt={b.image.alt} sizes="(min-width: 1264px) 820px, (min-width: 1000px) 68vw, 92vw" />
        <figcaption><Credit {...b.image.credit} /></figcaption>
      </figure>
    );
    case "table": return (
      <div className="prose-table bp-table" role="region" aria-label={b.caption} tabIndex={0}>
        <table>
          <caption>{b.caption}</caption>
          <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
}

/** The long-form reading page for /blog/<slug>. */
export function BlogArticle({ post }: { post: BlogPost }) {
  const url = absoluteUrl(postHref(post));
  const modified = post.updated ?? post.published;
  const i = blogPosts.indexOf(post);
  const neighbours = [{ label: "Previous article", p: blogPosts[i - 1] }, { label: "Next article", p: blogPosts[i + 1] }].filter((n) => n.p);
  const related = [
    ...(post.relatedPosts ?? []).map((s) => getPost(s)!).map((p) => ({ ...p, href: postHref(p) })),
    ...post.relatedGuides.map((s) => getArticle(s)!).map((a) => ({ ...a, href: articleHref(a) })),
  ];
  const toc: TocItem[] = [
    ...post.sections.map((s) => {
      const children = s.blocks.flatMap((b) => (b.t === "h3" ? [{ id: b.id, text: b.text }] : []));
      return { id: s.id, text: s.heading, children: children.length ? children : undefined };
    }),
    { id: "faq", text: "Frequently asked questions" },
  ];

  return (
    <>
      <ReadingProgress target="article" />
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: postHref(post) }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${url}#article`,
        headline: post.title, description: post.metaDescription, url, mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image: [absoluteUrl(post.image.src), absoluteUrl(post.ogImage)],
        datePublished: post.published, dateModified: modified,
        author: { "@type": "Organization", "@id": orgId(), name: site.brand, url: site.url },
        publisher: { "@type": "Organization", "@id": orgId(), name: site.brand, logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") } },
        articleSection: post.category, keywords: post.keywords.join(", "), wordCount: post.words, timeRequired: `PT${post.readMinutes}M`, inLanguage: "en",
      }} />

      <article id="article" className="bp">
        <header className="bp-head container">
          <nav className="bp-crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li aria-current="page">{post.category}</li>
            </ol>
          </nav>
          <span className="tag rise">{post.category}</span>
          <h1 className="rise rise-1">{displayTitle(post)}</h1>
          <p className="lead rise rise-2">{post.description}</p>
          <p className="bp-by rise rise-3">
            <span>By the <Link href="/about">{site.brand} team</Link></span>
            <span><time dateTime={post.published}>{longDate(post.published)}</time></span>
            {post.updated && post.updated !== post.published && <span>Updated <time dateTime={post.updated}>{longDate(post.updated)}</time></span>}
            <span>{post.readMinutes} min read</span>
          </p>
        </header>

        <figure className="bp-hero container">
          {post.visual
            ? <div className="bp-stage"><PostVisual post={post} sizes="" /></div>
            : <Image src={post.image.src} width={post.image.width} height={post.image.height} alt={post.image.alt} priority sizes="(min-width: 1264px) 1184px, 94vw" />}
          {post.visual ? <figcaption className="sc-cap">{post.visual.caption}<MotionToggle /></figcaption> : post.image.credit && <figcaption><Credit {...post.image.credit} /></figcaption>}
        </figure>

        <div className="container bp-grid">
          <Toc items={toc} />
          <div className="bp-body">
            {post.sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.heading}</h2>
                {s.blocks.map((b, k) => <BlockView key={k} b={b} />)}
              </section>
            ))}
            <section aria-labelledby="faq">
              <h2 id="faq">Frequently asked questions</h2>
              <FaqList items={post.faqs} />
            </section>
          </div>
        </div>
      </article>

      <section className="bp-cta-wrap container" aria-labelledby="cta-h">
        <div className="bp-cta">
          <h2 id="cta-h">Looking to Automate Your Business Operations?</h2>
          <p>{post.cta ?? "Every business has repetitive processes that can be simplified through the right automation strategy. Explore how custom workflow automation and AI-powered solutions can help your team work more efficiently."}</p>
          <Link className="btn" href="/contact" data-track="blog_cta" data-location={post.slug}>Let&rsquo;s Discuss Your Automation Requirements<span className="arrow" aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="section bp-more" aria-labelledby="more-h">
        <div className="container">
          <div className="bp-more-head">
            <h2 id="more-h">Keep reading</h2>
            <Link className="link" href="/blog"><span aria-hidden="true">←</span> Back to all blogs</Link>
          </div>
          {neighbours.length > 0 && (
            <nav className="bp-next" aria-label="Previous and next article">
              {neighbours.map(({ label, p }) => (
                <Link key={p.slug} href={postHref(p)}>
                  <span className="bp-next-img"><PostVisual post={p} sizes="(min-width: 760px) 420px, 92vw" decorative /></span>
                  <span className="bp-next-copy"><span className="label">{label}</span><strong>{displayTitle(p)}</strong><span className="muted">{p.category} · {p.readMinutes} min read</span></span>
                </Link>
              ))}
            </nav>
          )}
          <h3 className="label bp-rel-h">Related articles</h3>
          <ul className="posts" data-stagger>
            {related.map((a) => (
              <li key={a.slug}>
                <Link href={a.href} className="post spot">
                  <span className="post-meta">{a.category}</span>
                  <h4>{a.title}</h4>
                  <p>{a.description}</p>
                  <span className="post-foot"><span>{a.readMinutes} min read</span><span className="post-go" aria-hidden="true">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
