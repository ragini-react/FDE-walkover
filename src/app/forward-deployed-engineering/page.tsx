import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleView } from "@/components/ArticleView";
import { getArticle } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";

/** Pillar guide: lives at a top-level URL so it can rank for "forward deployed engineering". */
const SLUG = "forward-deployed-engineering";
const PATH = "/forward-deployed-engineering";

export function generateMetadata(): Metadata {
  const a = getArticle(SLUG);
  return a ? pageMetadata({ title: a.title, description: a.description, path: PATH, type: "article", image: `${PATH}/opengraph-image` }) : {};
}

export default function FdeGuidePage() {
  const a = getArticle(SLUG);
  if (!a) notFound();
  return <ArticleView a={a} crumbs={[{ name: "Forward deployed engineering", path: PATH }]} />;
}
