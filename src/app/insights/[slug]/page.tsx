import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleView } from "@/components/ArticleView";
import { getArticle, insightArticles } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return insightArticles.map((a) => ({ slug: a.slug })); }

const find = async (params: Params["params"]) => {
  const a = getArticle((await params).slug);
  return a && !a.path ? a : undefined;
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const a = await find(params);
  return a ? pageMetadata({ title: a.title, description: a.description, path: `/insights/${a.slug}`, type: "article", image: `/insights/${a.slug}/opengraph-image` }) : {};
}

export default async function ArticlePage({ params }: Params) {
  const a = await find(params);
  if (!a) notFound();
  return <ArticleView a={a} crumbs={[{ name: "Insights", path: "/insights" }, { name: a.category, path: `/insights/${a.slug}` }]} />;
}
