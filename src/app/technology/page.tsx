import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { SectionHead } from "@/components/Section";
import { ProductMark } from "@/components/ProductMark";
import { ToolStory } from "@/components/ToolStory";
import { EcosystemOrbit } from "@/components/EcosystemOrbit";
import { products, getProduct, type Product } from "@/content/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technology Ecosystem — viaSocket, GTWY, MSG91, Embarko and More",
  description: "The Walkover-built products behind MisterMake solutions: viaSocket for integrations, GTWY for AI agents, MSG91 for communication, Embarko for hosting, M91 for human approvals, and more.",
  path: "/technology",
});

const pick = (ids: string[]) => ids.map(getProduct).filter((p): p is Product => Boolean(p));

const layers: [string, string, string[]][] = [
  ["Customers", "Reach and answer customers", ["msg91"]],
  ["AI", "Run AI agents and memory", ["gtwy", "50agents", "ekamula", "liliphant"]],
  ["People", "Keep humans in the loop", ["m91"]],
  ["Connections", "Connect apps, APIs and docs", ["viasocket", "mushrooms", "docstar"]],
  ["Infrastructure", "Host apps and run the books", ["embarko", "giddh"]],
];

const coreIds = ["viasocket", "gtwy", "msg91", "embarko"];
const core = pick(coreIds);
const rest = products.filter((p) => !coreIds.includes(p.id));
const host = (url: string) => url.replace(/^https:\/\/|\/$/g, "");

/** Hero visual data: only what the orbit shows, so the client bundle stays small. */
const orbit = (list: Product[]) => list.map(({ id, name, mark, category, status, official }) => ({ id, name, mark, category, status, official }));

export default function TechnologyPage() {
  const live = products.filter((p) => p.status === "Live").length;
  return (
    <>
      <PageHero variant="product" kicker={`${products.length} products · ${live} live`} title={<>Built on <em>proven platforms.</em></>}
        lede="Walkover, the company behind MisterMake, builds and runs products for integration, AI, communication and hosting. When one fits, your solution ships faster and is easier to support."
        crumbs={[{ name: "Technology", path: "/technology" }]} art={<EcosystemOrbit core={orbit(core)} rest={orbit(rest)} />} />

      <section className="section" aria-labelledby="stack-h">
        <div className="container">
          <SectionHead id="stack-h" label="How it fits together" title={<>One stack, <em>five layers.</em></>}
            lede="Each product does one job. Together they cover the path from a customer message to a finished, recorded action." split />
          <div className="stack-flow">
            <p className="stack-end label" aria-hidden="true"><span>In</span>A customer message</p>
            <ol className="stack" data-stagger>
              {layers.map(([name, job, ids], i) => {
                const items = pick(ids);
                return (
                  <li key={name} className="stack-row" style={{ ["--i" as string]: i }}>
                    <div className="stack-label"><span className="stack-n">L{layers.length - i}</span><div><strong>{name}</strong><span>{job}</span></div></div>
                    <div className="stack-items">
                      {items.map((p) => {
                        const isCore = coreIds.includes(p.id);
                        return (
                          <a key={p.id} href={`#${p.id}`} className={`stack-chip${isCore ? " is-core" : ""}`}>
                            <ProductMark p={p} size="sm" />{p.name}
                            {isCore && <span className="stack-core">Core</span>}
                          </a>
                        );
                      })}
                    </div>
                    <span className="stack-count label">{items.length} {items.length === 1 ? "product" : "products"}</span>
                  </li>
                );
              })}
            </ol>
            <p className="stack-end label" aria-hidden="true"><span>Out</span>A finished, recorded action</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="core-h">
        <div className="container">
          <SectionHead id="core-h" label="Core platforms" title={<>The four we build on <em>most often.</em></>}
            lede="Integration, AI, communication and hosting: the backbone of most MisterMake solutions." split />
          <div className="core-list">
            {core.map((p) => (
              <article key={p.id} id={p.id} className="core" data-reveal>
                <div className="core-id">
                  <div className="core-top"><ProductMark p={p} size="lg" /><span className="status" data-s={p.status}>{p.status}</span></div>
                  <h3>{p.name}</h3>
                  <p className="core-cat">{p.category}</p>
                  <p className="core-official">{p.official}</p>
                  <a className="pcard-link" href={p.url} target="_blank" rel="noopener" data-track="product_link" data-location={p.id}>
                    {host(p.url)} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
                <div className="core-detail">
                  <div className="core-use"><span className="label">How we use it</span><p>{p.role}</p></div>
                  <div><span className="label">Capabilities</span><ul className="pcard-caps">{p.capabilities.map((c) => <li key={c}>{c}</li>)}</ul></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="more-h">
        <div className="container">
          <SectionHead id="more-h" label="The wider family" title={<>{rest.length} more products, <em>each for one job.</em></>}
            lede="Used where a project needs them, from human approvals to API documentation." split />
          <ul className="fam" data-stagger>
            {rest.map((p) => (
              <li key={p.id} id={p.id} className="fam-row">
                <ProductMark p={p} />
                <div className="fam-name"><h3>{p.name}</h3><span className="core-cat">{p.category}</span></div>
                <p className="fam-role">{p.role}</p>
                <span className="status" data-s={p.status}>{p.status}</span>
                <a className="fam-link" href={p.url} target="_blank" rel="noopener" data-track="product_link" data-location={p.id} aria-label={`${p.name} website (opens in a new tab)`}>↗</a>
              </li>
            ))}
          </ul>
          <p className="source">Logos and descriptions are taken from each product&rsquo;s official website, December 2026. Status reflects what each product publicly states.</p>
        </div>
      </section>

      <section className="section" id="tools" aria-labelledby="tools-h">
        <div className="container">
          <SectionHead id="tools-h" label="Your tools" title={<>The right tool for the problem, <em>not the easiest one to sell.</em></>}
            lede="No project uses every product, and some use none. Your existing software stays; we connect it." split />
          <ToolStory />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
