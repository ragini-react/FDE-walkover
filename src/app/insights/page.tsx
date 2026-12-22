import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { articleHref, articles } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights — Guides to Business Automation, AI and Integration",
  description: "Practical guides and comparisons: forward deployed engineering, build vs buy for AI agents, AI agents vs RPA, and how to automate tasks, connect applications and implement AI.",
  path: "/insights",
});

export default function InsightsPage() {
  const [lead, ...rest] = articles;
  return (
    <>
      <PageHero variant="editorial" kicker="The MisterMake field notes" title={<>Practical <em>guides.</em></>} lede="Plain answers to the questions we hear most — useful whether or not you ever work with us." crumbs={[{ name: "Insights", path: "/insights" }]} />
      <section className="section" aria-labelledby="latest-h">
        <div className="container">
          <h2 id="latest-h" className="sr-only">Latest</h2>
          <Link className="feature" href={articleHref(lead)} data-reveal>
            <div className="feature-art" aria-hidden="true"><span>01</span></div>
            <div className="feature-copy">
              <span className="label">Featured · {lead.category} · {lead.readMinutes} min read</span>
              <h3>{lead.title}</h3>
              <p>{lead.description}</p>
              <span className="link">Read the guide <span className="arrow" aria-hidden="true">→</span></span>
            </div>
          </Link>
          <ul className="article-rows" data-stagger>
            {rest.map((a, i) => (
              <li key={a.slug}>
                <Link href={articleHref(a)} className="arow">
                  <span className="arow-n">{String(i + 2).padStart(2, "0")}</span>
                  <div>
                    <span className="label">{a.category} · {a.readMinutes} min read</span>
                    <h3>{a.title}</h3>
                    <p>{a.description}</p>
                  </div>
                  <span className="arow-go" aria-hidden="true">→</span>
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
