import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { BlogCard } from "@/components/blog/BlogCard";
import "@/components/blog/blog.css";
import { blogPosts } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog — End-to-End Systems, Mini Apps and AI Agents",
  description: "The MisterMake blog: plain-English posts on complete end-to-end business systems, ready-to-use mini apps, AI agents and software that keeps running.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero variant="blog" kicker="The MisterMake blog" title={<>How to make work <em>run itself.</em></>}
        lede="See how complete end-to-end systems and ready-to-use mini apps take real business work from the first step to the last."
        crumbs={[{ name: "Blog", path: "/blog" }]} />
      <section className="section blist" aria-labelledby="latest-h">
        <div className="container">
          <h2 id="latest-h" className="blist-h">Latest articles</h2>
          <ul className="bcards" data-stagger>
            {blogPosts.map((p, i) => <li key={p.slug}><BlogCard post={p} priority={i < 2} /></li>)}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
