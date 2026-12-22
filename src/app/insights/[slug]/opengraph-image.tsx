import { getArticle, insightArticles } from "@/content/insights";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "MisterMake guide";
export const size = ogSize;
export const contentType = ogContentType;
export function generateStaticParams() { return insightArticles.map((a) => ({ slug: a.slug })); }

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  return ogImage({ title: a?.title ?? "Insights", kicker: a ? `Guide · ${a.category}` : "Guide" });
}
