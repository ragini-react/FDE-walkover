import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { RiseArt } from "@/components/Art";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Results & Case Studies",
  description: "Verified product proof from Walkover, the company behind MisterMake, engineering experience and illustrative solution examples — clearly separated. Customer case studies are published only with permission.",
  path: "/results",
});

/** What we hold ourselves to on every project. */
const measures = [
  ["Time to the first useful result", "Days, not months."],
  ["Impact on your business", "Time saved, revenue kept, mistakes avoided."],
  ["Your team using it", "If nobody uses it, it isn't done."],
  ["You staying because it works", "Not because you can't leave."],
];

/** One illustrative business, function by function. */
const business = [
  ["Orders", "Come in by phone, WhatsApp and email, and get typed into Excel.", "Arrive from every channel into one system, in seconds."],
  ["Production", "Planned on a whiteboard from last week's orders.", "Planned from live demand and live stock."],
  ["Dealers", "Call to ask where their order is.", "Get an update on WhatsApp before they think to ask."],
  ["Payments", "Chased by two people at month end.", "Matched as they arrive, with reminders going out on their own."],
  ["The owner", "Finds problems at the month-end meeting.", "Sees the whole business live, and hears the moment something slips."],
  ["The team", "Spends the day moving information around.", "Spends the day on customers, quality and growth."],
];

const figures = [["30,000+", "Businesses using Walkover products"], ["2.5B+", "API calls a month on MSG91"], ["2,300+", "Apps connectable through viaSocket"], ["400+", "Businesses building agents on GTWY"]];

export default function ResultsPage() {
  return (
    <>
      <PageHero kicker="Verified facts · illustrative examples" title={<>Proof, <em>clearly labelled.</em></>}
        lede="We only publish what we can stand behind — verified product facts kept separate from examples of the work we do."
        crumbs={[{ name: "Results", path: "/results" }]} art={<RiseArt />} />

      <section className="section" aria-labelledby="proof-h">
        <div className="container">
          <div className="tag-row"><span className="tag ok">Verified</span><h2 id="proof-h" className="label">Product proof</h2></div>
          <div className="figs" data-stagger>
            {figures.map(([v, l], i) => <div className="figs-cell" key={l}><span className="figs-n">0{i + 1}</span><strong data-count={v}>{v}</strong><span className="figs-l">{l}</span></div>)}
          </div>
          <p className="source">As published on walkover.in, msg91.com, viasocket.com and gtwy.ai, December 2026. These describe product usage, not outcomes of individual service projects.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="ms-h">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div><span className="eyebrow"><span className="dot" />How we measure ourselves</span><h2 id="ms-h">We sell outcomes, <em>not effort.</em></h2></div>
            <p className="lead">Not hours. Not lines of code. Results. These are the four things we hold every project to.</p>
          </div>
          <dl className="measures" data-stagger>
            {measures.map(([t, d], i) => <div key={t}><span className="measures-n">0{i + 1}</span><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="biz-h">
        <div className="container">
          <div className="tag-row"><span className="tag">Illustrative</span><h2 id="biz-h" className="label">One business, before and after</h2></div>
          <p className="statement" style={{ marginTop: 0, marginBottom: "2.5rem" }}>Same people. Same business. <em>It now runs like a technology company.</em></p>
          <div className="compare" data-reveal>
            <div className="compare-head" aria-hidden="true"><span>Area</span><span>Before</span><span>After</span></div>
            <ul>
              {business.map(([area, before, after]) => (
                <li key={area}>
                  <strong>{area}</strong>
                  <p className="cmp-before"><span className="label">Before</span>{before}</p>
                  <p className="cmp-after"><span className="label">After</span>{after}</p>
                </li>
              ))}
            </ul>
          </div>
          <p className="source">An illustrative example of a mid-size manufacturer, not a specific customer project.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="ex-h">
        <div className="container">
          <div className="tag-row"><span className="tag">Illustrative</span><h2 id="ex-h" className="label">What the work looks like</h2></div>
          <ul className="ba-list" data-stagger>
            {services.slice(0, 5).map((s) => (
              <li key={s.slug} className="ba-card">
                <div className="ba-title"><span className="label">{s.name}</span><h3>{s.example.title}</h3></div>
                <div className="ba-pane before"><span className="label">Before</span><p>{s.example.before}</p></div>
                <span className="ba-arrow" aria-hidden="true">→</span>
                <div className="ba-pane after"><span className="label">After</span><p>{s.example.after}</p></div>
              </li>
            ))}
          </ul>
          <p className="source">Illustrative examples of typical solutions, not completed customer projects.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stage quote" data-reveal>
            <span className="label">Case studies</span>
            <p className="band-title">Customer stories, <em>published with permission.</em></p>
            <p className="lead">We publish case studies only when the customer agrees and the results are measured. Until then, we&rsquo;re glad to walk you through relevant work on a call.</p>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
