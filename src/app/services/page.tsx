import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { AgentStack, type StackItem } from "@/components/AgentStack";
import { Icon, type IconName } from "@/components/Icon";
import { services, getService, type Service } from "@/content/services";
import { problems } from "@/content/problems";
import { serviceFaqs } from "@/content/faqs";
import { Section } from "@/components/Section";
import { FaqList } from "@/components/Faq";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services — AI Agents, Automation, Integration & Custom Software Development",
  description: "MisterMake services: AI agent development, business process and workflow automation, system and API integration, custom software, deployment and managed services.",
  path: "/services",
});

const groups: [Service["group"], string, string, IconName][] = [
  ["AI", "AI & strategy", "Agents and assistants that read, decide and act — with people in control.", "spark"],
  ["Automation", "Automation", "The repetitive work between your tools, done by software instead.", "repeat"],
  ["Integration", "Integration", "Every system working from one version of the truth.", "link"],
  ["Software", "Software", "Tools built around how your business actually works.", "grid"],
  ["Operations", "Customer & sales operations", "Faster replies, cleaner pipelines, fewer missed follow-ups.", "chat"],
  ["Run", "Deploy & manage", "Live, monitored and improved — long after launch.", "pulse"],
];

/** Hero animation, in build order (first item is the bottom layer). */
const stackItems: StackItem[] = [
  { label: "Integration", task: "Connecting your systems" },
  { label: "Automation", task: "Automating the busywork" },
  { label: "AI agents", task: "Putting AI agents to work" },
  { label: "Custom software", task: "Building the missing tools" },
  { label: "Customer ops", task: "Setting up replies and follow-ups" },
  { label: "Deploy & manage", task: "Testing and going live" },
];

const included = [
  ["One accountable team", "The engineers who design it build it, deploy it and run it."],
  ["Written scope first", "A proposal with scope, timeline and cost before any build starts."],
  ["Working demos early", "Short build cycles, so you can steer before anything is final."],
  ["Run after launch", "Monitoring, fixes and improvements under an agreed scope."],
];

export default function ServicesPage() {
  return (
    <>
      <PageHero kicker={`${services.length} services · ${groups.length} disciplines · one team`} title={<>One team for <em>the whole job.</em></>}
        lede="You don't need to pick the right service. Tell us the problem and we combine what it takes — here is everything behind it."
        crumbs={[{ name: "Services", path: "/services" }]} art={<AgentStack items={stackItems} />} />

      <section className="section" aria-labelledby="disc-h">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div><span className="eyebrow"><span className="dot" />Six disciplines</span><h2 id="disc-h">Everything it takes, <em>under one roof.</em></h2></div>
            <p className="lead">Most projects combine two or three of these. You talk to one team either way.</p>
          </div>
          <ul className="disc-grid" data-stagger>
            {groups.map(([g, label, blurb, ic], gi) => {
              const list = services.filter((s) => s.group === g);
              return (
                <li key={g} id={`g-${g.toLowerCase()}`} className={`disc${gi === 0 ? " disc-feature" : ""}`}>
                  <div className="disc-top">
                    <span className="disc-ico"><Icon name={ic} /></span>
                    <span className="disc-n">0{gi + 1}</span>
                  </div>
                  <h3>{label}</h3>
                  <p className="disc-blurb">{blurb}</p>
                  <ul className="disc-list">
                    {list.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`}><span>{s.name}</span><span className="disc-go" aria-hidden="true">→</span></Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="pick-h">
        <div className="container">
          <div className="section-head split" data-reveal>
            <div><span className="eyebrow"><span className="dot" />Not sure where to start?</span><h2 id="pick-h">Start from the problem. <em>We&rsquo;ll match the service.</em></h2></div>
            <p className="lead">Find the line that sounds like your week. These are the services we usually combine to fix it.</p>
          </div>
          <ol className="pick" data-reveal>
            {problems.map((p, i) => (
              <li key={p.id}>
                <span className="pick-n">{String(i + 1).padStart(2, "0")}</span>
                <div className="pick-main">
                  <Link href={`/problems#${p.id}`} className="pick-title">{p.title}</Link>
                  <p>{p.hook}</p>
                </div>
                <div className="pick-svcs">
                  {p.services.slice(0, 3).map((s) => {
                    const svc = getService(s);
                    return svc ? <Link key={s} href={`/services/${s}`} className="pick-chip">{svc.name}</Link> : null;
                  })}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="inc-h">
        <div className="container">
          <div className="incl" data-reveal>
            <div className="incl-head">
              <span className="eyebrow"><span className="dot" />With every service</span>
              <h2 id="inc-h">Same team. <em>Same standards.</em></h2>
            </div>
            <ul className="incl-list">
              {included.map(([t, d]) => (
                <li key={t}><span className="incl-ico"><Icon name="check" size={16} /></span><div><h3>{t}</h3><p>{d}</p></div></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Section label="Questions" id="faq">
        <FaqList items={serviceFaqs} />
      </Section>
      <FinalCta />
    </>
  );
}
