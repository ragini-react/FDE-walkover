import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { BookButton } from "@/components/Cta";
import { BriefForm } from "@/components/BriefForm";
import { FaqList } from "@/components/Faq";
import { engagementFaqs } from "@/content/faqs";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact — Book a Call With Our Team",
  description: `Talk to MisterMake about automating your business, building AI agents or custom software. Book a ${site.callLength} call with our team.`,
  path: "/contact",
});

const journey = ["We learn about your business.", "We identify the real problem.", "Our engineers evaluate the requirements.", "We propose a practical solution.", "We agree scope, cost and timeline.", "Once you approve, we start building."];

export default function ContactPage() {
  /** Read at build time: with a lead webhook configured, briefs are sent directly instead of via WhatsApp. */
  const leadsDirect = Boolean(process.env.LEAD_WEBHOOK_URL?.trim());
  return (
    <>
      <PageHero variant="center" title={<>Let&rsquo;s <em>talk.</em></>} lede="No technical questionnaire. Book a call, or describe the problem and an engineer replies with how we'd solve it, and what it would cost." crumbs={[{ name: "Contact", path: "/contact" }]}>
        <span className="pill"><span className="dot" />Talk to an engineer · {site.hours}</span>
      </PageHero>
      <section className="section contact-top">
        <div className="container">
          <div className="contact-cards">
            <div id="book" className="cc">
              <p className="label">Book a call</p>
              <p className="big">Pick a time that suits you.</p>
              <p>A {site.callLength} call with our team, {site.hours}.</p>
              <div><BookButton location="contact_card" /></div>
              <p className="note">Prefer chat? <a className="inline-link" href={`${site.whatsapp.href}?text=${encodeURIComponent("Hi MisterMake team, I'd like to book a call about a business problem.")}`} target="_blank" rel="noopener noreferrer" data-track="whatsapp" data-location="contact_card">Message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></p>
            </div>
            <div className="cc cc-soft">
              <p className="label">On the call</p>
              <p className="big">Bring the problem. <em>Not a spec.</em></p>
              <ul className="checks">
                <li>Explain what&rsquo;s slow, manual or broken, in your own words</li>
                <li>No technical knowledge needed</li>
                <li>You leave with agreed next steps</li>
              </ul>
            </div>
          </div>
          <div id="brief" className="brief">
            <div className="brief-intro">
              <p className="label">Or send a brief</p>
              <p className="big">Tell us what your business <em>shouldn&rsquo;t be doing by hand.</em></p>
              <p>Describe the problem in a sentence or two. An engineer replies with how we&rsquo;d solve it, and what it would cost. We agree the price before any work starts.</p>
            </div>
            <BriefForm direct={leadsDirect} />
          </div>
        </div>
      </section>
      <Section n="01" label="What happens next">
        <ol className="journey" data-stagger>{journey.map((j, i) => <li key={j}><span className="num">0{i + 1}</span><h3>{j}</h3></li>)}</ol>
      </Section>
      <Section n="02" label="Questions">
        <FaqList items={engagementFaqs} />
      </Section>
      <Section n="03" label="Office">
        <div className="office">
          <div><span className="label">Address</span><address>{site.legalName}<br />{site.address.street}<br />{site.address.locality}, {site.address.region} {site.address.postalCode}, India</address></div>
          <div><span className="label">Hours</span><p>{site.hours}</p></div>
          <div><span className="label">Parent company</span><p><a href={site.parentUrl} target="_blank" rel="noopener">{site.parentBrand} ↗<span className="sr-only"> (opens in a new tab)</span></a></p></div>
        </div>
      </Section>
    </>
  );
}
