import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { site } from "@/config/site";
import { blogPosts, getPost, postHref } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return blogPosts.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    ...pageMetadata({
      title: p.metaTitle, description: p.metaDescription, path: postHref(p), type: "article", image: p.ogImage, imageAlt: p.image.alt,
      article: { publishedTime: p.published, modifiedTime: p.updated ?? p.published, section: p.category, tags: p.keywords, authors: [site.url] },
    }),
    keywords: p.keywords,
  };
}

export default async function BlogPostPage({ params }: Params) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  return <BlogArticle post={p} />;
}
