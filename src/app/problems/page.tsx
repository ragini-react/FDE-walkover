import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { InboxArt } from "@/components/Art";
import { problems } from "@/content/problems";
import { getService } from "@/content/services";
import { getProduct } from "@/content/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Business Problems We Solve — Reduce Manual Work & Connect Your Systems",
  description: "How to reduce manual work, connect business applications, speed up customer operations and put AI to work. The problems MisterMake solves and how.",
  path: "/problems",
});

export default function ProblemsPage() {
  return (
    <>
      <PageHero kicker={`${problems.length} common problems, one team to fix them`} title={<>Tell us the problem. <em>We handle the fix.</em></>}
        lede="Most businesses don't need more software. They need the software they have to work together — and the busywork around it to disappear."
        crumbs={[{ name: "Problems we solve", path: "/problems" }]} art={<InboxArt items={problems.slice(0, 5).map((p) => p.examples[0])} />} />

      <section className="section" aria-labelledby="pr-h">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div><span className="eyebrow"><span className="dot" />Sound familiar?</span><h2 id="pr-h">Every problem has many fixes. <em>We build the best one.</em></h2></div>
            <p className="lead">Each problem below shows what it looks like day to day, what businesses usually try, and what we build instead: the simplest thing that works, at the lowest cost.</p>
          </div>
          <ul className="pb-points" data-reveal aria-label="What we aim for">
            {["Same result", "Lowest cost", "Nothing extra"].map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="pb-grid">
            {problems.map((p, i) => (
              <article key={p.id} id={p.id} className="pb" data-reveal>
                <header className="pb-head">
                  <span className="pb-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{p.title}</h3>
                  <p>{p.hook}</p>
                </header>
                <div className="pb-split">
                  <div className="pb-today"><span className="label">Today</span><ul>{p.examples.slice(0, 3).map((e) => <li key={e}>{e}</li>)}</ul></div>
                  <div className="pb-after"><span className="label">What we build</span><ul className="checks">{p.solutions.slice(0, 3).map((x) => <li key={x}>{x}</li>)}</ul></div>
                </div>
                <div className="pb-usual">
                  <span className="label">The usual fixes, and what they cost</span>
                  <ul>{p.usual.map((u) => <li key={u.name}><span>{u.name}</span><span className="pb-cost">{u.cost}</span></li>)}</ul>
                </div>
                <p className="pb-built"><span className="label">Usually built with</span> {p.builtWith.map(getProduct).filter(Boolean).map((x, j) => <span key={x!.id}>{j ? " · " : ""}<Link href={`/technology#${x!.id}`}>{x!.name}</Link></span>)}</p>
                <footer className="pb-foot">{p.services.slice(0, 2).map((x) => <Link key={x} href={`/services/${x}`}>{getService(x)!.name} <span aria-hidden="true">→</span></Link>)}</footer>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FinalCta title="Don't see yours?" accent="Ask us." />
    </>
  );
}
