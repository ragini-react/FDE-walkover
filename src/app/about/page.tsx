import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { YearArt } from "@/components/Art";
import { Manifesto } from "@/components/Manifesto";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About MisterMake — Forward Deployed Engineering, Backed by Walkover",
  description: "MisterMake is the forward deployed engineering team of Walkover, a bootstrapped communication and AI company from Indore, India. Since 2010 it has built MSG91, viaSocket, Giddh and more, used by 30,000+ businesses.",
  path: "/about",
});

const years = new Date().getFullYear() - site.foundingYear;

const timeline = [
  ["2010", "Walkover starts in Indore, helping startups build what they had in mind. MSG91 launches."],
  ["2016", "Giddh and viaSocket launch."],
  ["2021", "Walkover University starts."],
  ["Today", "About 250 people, products used by 30,000+ businesses, and a new chapter in AI."],
];

const beliefs = [
  ["More capable, still yourself.", "We add capability. Your business stays who it is."],
  ["Not only for the biggest companies.", "What the largest firms have, every business should have."],
  ["Free to do what you do best.", "Your people spend their day on the work only they can do."],
];

const facts = [[`${years} years`, `building software, since ${site.foundingYear}`], ["About 250", "people across product and engineering"], ["30,000+", "businesses use Walkover products"], ["Bootstrapped", "no outside investment"]];

export default function AboutPage() {
  return (
    <>
      <PageHero variant="editorial" title={<>A new team, <em>with {years} years behind it.</em></>} lede={`MisterMake is the forward deployed engineering team of ${site.parentBrand} — a communication and AI company building from ${site.city} since ${site.foundingYear}, bootstrapped, without outside investment.`}
        crumbs={[{ name: "About", path: "/about" }]} art={<YearArt from={site.foundingYear} />} />

      <section className="section" aria-labelledby="belief-h">
        <div className="container">
          <h2 id="belief-h" className="eyebrow" style={{ marginBottom: "2rem" }}><span className="dot" />Why we exist</h2>
          <Manifesto text="Every business should be able to work like a technology company, without becoming one. We're not building another technology company. We're giving every business the capabilities of one." />
          <dl className="measures measures-3" data-stagger style={{ marginTop: "clamp(2.5rem, 2rem + 2vw, 4rem)" }}>
            {beliefs.map(([t, d], i) => <div key={t}><span className="measures-n">0{i + 1}</span><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="why-h">
        <div className="container">
          <div className="about-why" data-reveal>
            <span className="label">Why us</span>
            <h2 id="why-h" className="band-title">We build and run the same kind of systems <em>we&rsquo;ll build for you.</em></h2>
            <p className="lead">Running communication infrastructure, an integration platform and accounting software teaches what reliability really takes. Our engineers bring that to every customer project.</p>
          </div>
          <dl className="fact-strip" data-stagger>
            {facts.map(([v, l]) => <div key={l}><dt>{v}</dt><dd>{l}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="tl-h">
        <div className="container">
          <div className="section-head" data-reveal>
            <div><span className="eyebrow"><span className="dot" />Backed by {site.parentBrand}</span><h2 id="tl-h">{years} years, <em>one direction.</em></h2></div>
          </div>
          <ol className="htl" data-stagger>
            {timeline.map(([y, t]) => <li key={y}><span className="htl-dot" /><strong>{y}</strong><p>{t}</p></li>)}
          </ol>
          <p className="source">Source: walkover.in/about, December 2026.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="co-h">
        <div className="container co" data-reveal>
          <div className="co-head">
            <span className="eyebrow"><span className="dot" />Company</span>
            <h2 id="co-h">The people and place <em>behind MisterMake.</em></h2>
            <p className="lead">Building software from {site.city} since {site.foundingYear} — bootstrapped, without outside investment.</p>
          </div>
          <dl className="co-list">
            <div><dt className="label">Founders</dt><dd>Pushpendra Agrawal, Ankkita Agrawal and Shubhendra Agrawal</dd></div>
            <div><dt className="label">Office</dt><dd><address>{site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}</address></dd></div>
            <div><dt className="label">Parent company</dt><dd>{site.parentBrand} <a className="link" href={site.parentUrl} target="_blank" rel="noopener">walkover.in <span className="arrow" aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a></dd></div>
            <div><dt className="label">Talk to us</dt><dd><a className="link" href={site.bookingUrl} target="_blank" rel="noopener noreferrer" data-track="book_meeting" data-location="about">Book a call <span className="arrow" aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span></a> <span className="muted co-hours">{site.hours}</span></dd></div>
          </dl>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
