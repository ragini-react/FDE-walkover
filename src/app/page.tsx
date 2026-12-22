import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/config/site";
import { SectionHead } from "@/components/Section";
import { FinalCta } from "@/components/FinalCta";
import { HeroLines } from "@/components/HeroLines";
import { EmailCapture } from "@/components/EmailCapture";
import { StoryFlow } from "@/components/StoryFlow";
import { SolveFlow } from "@/components/SolveFlow";
import { Untangle } from "@/components/Untangle";
import { ToolStory } from "@/components/ToolStory";
import { ProductShowcase } from "@/components/ProductShowcase";
import { Icon } from "@/components/Icon";
import { getProduct, products, type Product } from "@/content/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `${site.brand} — Forward Deployed Engineering: AI Agents, Automation & Custom Software, Built and Run for You`,
  description:
    "MisterMake embeds engineers in your business to build, automate, integrate and run the technology behind it — AI agents, workflow automation, system integration and custom software. Backed by Walkover.",
  path: "/",
});

/** The products shown working in the Technology showcase; the rest are one click away on /technology. */
const showcase = ["msg91", "giddh", "viasocket", "gtwy", "embarko"]
  .map(getProduct)
  .filter((p): p is Product => Boolean(p))
  .map(({ id, name, mark, category }) => ({ id, name, mark, category }));
const moreProducts = products.length - showcase.length;

const years = new Date().getFullYear() - site.foundingYear;
const stats = [
  ["30,000+", "businesses on Walkover products"],
  ["2.5B+", "API calls a month on MSG91"],
  ["2,300+", "apps that connect through viaSocket"],
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-h">
        <div className="hero-main">
          <HeroLines />
          <div className="hero-copy">
            <h1 id="hero-h" className="hero-title">
              <span className="rise rise-1">Your operations,</span>
              <span className="rise rise-2">untangled.</span>
            </h1>
            <p className="hero-sub rise rise-3">
              Engineers who join your business, then build and run the AI,
              automation and software it depends on.{" "}
            </p>
            <div className="hero-form rise rise-4">
              <EmailCapture location="hero" />
            </div>
          </div>
        </div>
        <div className="container hero-foot rise rise-4">
          <Link
            className="label hero-foot-link"
            href="/forward-deployed-engineering"
          >
            Forward Deployed Engineering <span aria-hidden="true">→</span>
          </Link>
          <span className="label">
            Backed by {site.parentBrand} · Since {site.foundingYear}
          </span>
        </div>
      </section>

      <section className="section" id="promise" aria-label="Our promise">
        <div className="container">
          <p className="manifesto">You don&apos;t need to understand AI, APIs or automation. Tell us what&apos;s slowing your business down. We find the right solution, build it, run it — and keep making it better.</p>
        </div>
      </section>

      <section className="section" id="compare" aria-labelledby="compare-h">
        <div className="container">
          <SectionHead
            id="compare-h"
            label="Before and after"
            title={
              <>
                Same business. <em>Less friction.</em>
              </>
            }
            lede="Same tools, same team. We connect the pieces, so the work flows on its own and anyone can follow it."
            split
          />
          <Untangle />
          <p className="source">
            Illustrative examples of typical solutions, not specific customer
            projects.
          </p>
        </div>
      </section>

      <section className="section" id="solve" aria-labelledby="solve-h">
        <div className="container">
          <SectionHead
            id="solve-h"
            label="What we solve"
            title={
              <>
                The busywork, gone. <em>The systems, connected.</em>
              </>
            }
            lede="Watch the busywork go."
            split
          />
          <SolveFlow />
          <div className="section-cta">
            <Link className="link" href="/services">
              All services{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="how" aria-labelledby="how-h">
        <div className="container">
          <SectionHead
            id="how-h"
            label="How we work"
            title={
              <>
                One conversation. <em>A system that runs.</em>
              </>
            }
            lede="Your part is the first step. One accountable team does the rest, and stays to run it."
            split
          />
          <StoryFlow />
          <div className="section-cta">
            <Link className="link" href="/how-we-work">
              How we work, step by step{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="tools" aria-labelledby="tools-h">
        <div className="container">
          <SectionHead
            id="tools-h"
            label="Your tools"
            title={
              <>
                Name any tool. <em>We&rsquo;ll build on it.</em>
              </>
            }
            lede="Even the one you just thought of."
            split
          />
          <ToolStory />
        </div>
      </section>

      <section className="section" id="tech" aria-labelledby="tech-h">
        <div className="container">
          <SectionHead
            id="tech-h"
            label="Technology"
            title={
              <>
                Built on proven products.{" "}
                <em>All made by {site.parentBrand}.</em>
              </>
            }
            lede="Each one does one job. Watch it work. When one fits, your solution ships faster."
            split
          />
          <ProductShowcase products={showcase} />
          <ul className="logo-wall pf-extra" data-stagger>
            <li>
              <Link href="/technology" className="logo-cell logo-cell-yours">
                <span
                  className="pmark pmark-yours pmark-count"
                  aria-hidden="true"
                >
                  +{moreProducts}
                </span>
                <span>
                  <b>{moreProducts} more products</b>
                  <small>API docs, approvals, MCP, memory and more</small>
                </span>
              </Link>
            </li>
            <li>
              <Link href="/contact" className="logo-cell logo-cell-yours">
                <span className="pmark pmark-yours" aria-hidden="true">
                  <Icon name="plus" size={18} />
                </span>
                <span>
                  <b>Your tool</b>
                  <small>Built for your business</small>
                </span>
              </Link>
            </li>
          </ul>
          <div className="section-cta">
            <Link className="link" href="/technology">
              What each product does{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="backing" aria-labelledby="backing-h">
        <div className="container">
          <SectionHead
            id="backing-h"
            label={`Backed by ${site.parentBrand}`}
            title={
              <>
                A new team, <em>with {years} years behind it.</em>
              </>
            }
            lede={`${site.brand} is the forward deployed engineering team of ${site.parentBrand}, building software since ${site.foundingYear}.`}
            split
          />
          <div className="stats" data-stagger>
            {stats.map(([v, l]) => (
              <div key={l}>
                <strong data-count={v}>{v}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
          <p className="source">
            Source: walkover.in, msg91.com, viasocket.com · December 2026
          </p>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
