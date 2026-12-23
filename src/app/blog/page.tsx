import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { BlogCard } from "@/components/blog/BlogCard";
import "@/components/blog/blog.css";
import { blogPosts } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog — Notes on Automation, AI Agents and Custom Software",
  description: "The MisterMake blog: plain-English posts on automating business tasks, AI agents, connecting your apps and building software that keeps running.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero variant="blog" kicker="The MisterMake blog" title={<>How to make work <em>run itself.</em></>}
        lede="Practical articles and guides on automation, AI agents and connecting the tools you already use."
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
