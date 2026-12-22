import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { MarqueeArt } from "@/components/Art";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries — Automation and AI Solutions for Every Kind of Business",
  description: "Common operational problems in startups, SaaS, e-commerce, manufacturing, healthcare, logistics, financial services, education and enterprises — and how we approach them.",
  path: "/industries",
});

export default function IndustriesPage() {
  const names = industries.map((i) => i.name);
  const half = Math.ceil(names.length / 2);
  return (
    <>
      <PageHero variant="editorial" title={<>Any size. <em>Any industry.</em></>} lede="The systems differ. The friction is the same: manual hand-offs, disconnected tools, slow responses. We start from your problem, not a template."
        crumbs={[{ name: "Industries", path: "/industries" }]} art={<MarqueeArt rows={[names.slice(0, half), names.slice(half)]} />} />

      <section className="section" aria-labelledby="ind-h">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div><span className="eyebrow"><span className="dot" />Where we help</span><h2 id="ind-h">{industries.length} industries. <em>One way of working.</em></h2></div>
            <p className="lead">Typical friction in each sector, and the solutions we most often build for it.</p>
          </div>
          <div className="ix">
            <nav className="ix-nav" aria-label="Jump to industry">
              <span className="label">Jump to</span>
              <ol>{industries.map((ind, i) => <li key={ind.id}><a href={`#${ind.id}`}><span>{String(i + 1).padStart(2, "0")}</span>{ind.name}</a></li>)}</ol>
            </nav>
            <ol className="ix-list">
              {industries.map((ind, i) => (
                <li key={ind.id} id={ind.id} className="ix-row" data-reveal>
                  <div className="ix-title"><span className="ix-n">{String(i + 1).padStart(2, "0")}</span><h3>{ind.name}</h3><p>{ind.intro}</p></div>
                  <div className="ix-cols">
                    <div><span className="label">Common friction</span><ul className="dash">{ind.problems.map((x) => <li key={x}>{x}</li>)}</ul></div>
                    <div><span className="label">What we build</span><ul className="checks">{ind.ideas.map((x) => <li key={x}>{x}</li>)}</ul></div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="source">Typical solution patterns, not descriptions of specific customer projects.</p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
