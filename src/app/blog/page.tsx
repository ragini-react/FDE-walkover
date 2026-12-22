import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { articleHref, articles } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog — Notes on Automation, AI Agents and Custom Software",
  description: "The MisterMake blog: plain-English posts on automating business tasks, AI agents, connecting your apps and building software that keeps running.",
  path: "/blog",
});

const date = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Every post, newest first. Posts open at their article pages, so nothing is published twice. */
const posts = articles
  .map((a, order) => ({ a, order }))
  .sort((x, y) => y.a.published.localeCompare(x.a.published) || x.order - y.order)
  .map(({ a }) => a);

export default function BlogPage() {
  return (
    <>
      <PageHero variant="editorial" kicker="The MisterMake blog" title={<>Notes from <em>the work.</em></>}
        lede="Short, plain-English posts on automation, AI agents and the software behind a business."
        crumbs={[{ name: "Blog", path: "/blog" }]} />
      <section className="section" aria-labelledby="posts-h">
        <div className="container">
          <h2 id="posts-h" className="sr-only">All posts</h2>
          <ul className="posts" data-stagger>
            {posts.map((a) => (
              <li key={a.slug}>
                <Link href={articleHref(a)} className="post spot">
                  <span className="post-meta">{a.category}</span>
                  <h3>{a.title}</h3>
                  <p>{a.description}</p>
                  <span className="post-foot"><span><time dateTime={a.published}>{date(a.published)}</time> · {a.readMinutes} min read</span><span className="post-go" aria-hidden="true">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
