import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/FinalCta";
import { StoryFlow } from "@/components/StoryFlow";
import { StepNav } from "@/components/StepNav";
import { SectionHead } from "@/components/Section";
import { Icon } from "@/components/Icon";
import { processSteps } from "@/content/process";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How We Work — Forward Deployed Engineering, From Discovery to Managed Service",
  description: "MisterMake's delivery process: understand the business, design the right solution, build, test, deploy and manage it — with forward deployed engineers who own the outcome.",
  path: "/how-we-work",
});

const principles = [
  ["Problem first", "We start from what's slowing you down, not from a product we want to sell."],
  ["Simplest reliable solution", "If a workflow solves it, we don't build an agent. If a small tool solves it, we don't build a platform."],
  ["Right tool, not our tool", "Walkover products when they fit. Other tools when they're better for you."],
  ["People stay in control", "High-impact automated actions have human approval and clear escalation."],
];

/** How an engagement is structured commercially: one problem at a time, each with an agreed outcome and price. */
const stages = [
  ["Discover", "We find the problems worth solving first, including the ones you've accepted as normal.", "Ranked by impact, effort and risk"],
  ["Build", "We build one solution, with an agreed outcome and price, and put it into daily use.", "The first thing we deliver works"],
  ["Evolve", "If you want, we keep it running, keep improving it, and move to the next problem.", "Your choice, not a lock-in"],
];

const terms = [
  ["Priced for the outcome", "Not for hours. You know the price before work starts."],
  ["Nothing up front", "You pay once it works the way you asked."],
  ["Start small", "One problem, one solution. See it work first."],
  ["What we build is yours", "Stay for improvements because they help, not because you can't leave."],
];

/** What a customer can rely on: when payment is due, who owns the result, who stays in control. */
const assurances = [
  ["What \u201cworking\u201d means", "The proposal sets out what the solution must do. We test it with your real data, and you pay once you sign off that it does."],
  ["What we build is yours", "The solution and its documentation belong to you, with a handover to your team at launch."],
  ["People stay in control", "High-impact actions wait for a person to approve them, and every automated action is logged."],
  ["Run, if you want it", "Monitoring, fixes and improvements under an agreed scope and response time. Stay because it helps, not because you can't leave."],
];

/** How the usual alternatives typically compare. General patterns, not claims about any specific provider. */
const options = ["MisterMake", "Hiring a developer", "Freelancer or agency", "Off-the-shelf software"];
const comparison: [string, string[]][] = [
  ["How you pay", ["An agreed price for the outcome", "A monthly salary", "By the hour or by milestone", "A subscription"]],
  ["When you pay", ["Once it works the way you asked", "From the first day", "Usually up front or as work progresses", "From sign-up"]],
  ["Who works out what to build", ["We do, from the problem you describe", "You, or the person you hire", "Usually you, as a written spec", "You adapt your process to the tool"]],
  ["Connecting your other tools", ["Included", "If they have the skills", "Often a separate project", "Limited to built-in integrations"]],
  ["Running it after launch", ["Available, under an agreed scope", "While they stay with you", "Usually a separate contract", "The vendor runs the tool, not your process"]],
  ["Who owns what is built", ["You", "You", "Usually you", "The vendor"]],
];

const fit = [
  "You run an established business with real operations and little in-house engineering",
  "Manual steps, disconnected tools or slow replies are costing your team time",
  "You want something that works in daily use, not a report about what could work",
  "You'd rather agree a price for the result than pay for hours",
];
const notFit = [
  "You want a strategy document rather than a working system",
  "You want engineers billed by the hour to work through your own backlog",
  "You've already chosen the product and only need it sold to you",
];

const stepId = (i: number) => `step-${i + 1}`;

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero variant="stack" title={<>You explain the problem. <em>We own the rest.</em></>}
        crumbs={[{ name: "How we work", path: "/how-we-work" }]} art={<StoryFlow story="process" reveal={false} />} />

      <section className="section" aria-labelledby="proc-h">
        <div className="container">
          <SectionHead id="proc-h" label="Step by step" title={<>What happens, <em>and who does it.</em></>}
            lede="You make the decisions. We do the engineering, and stay to run what we build." split />
          <div className="steps-wrap">
            <StepNav steps={processSteps.map((s, i) => ({ id: stepId(i), name: s.name }))} />
            <ol className="step-cards">
              {processSteps.map((s, i) => (
                <li key={s.title} id={stepId(i)} className="step-card" data-reveal>
                  <div className="step-card-top">
                    <span className="step-card-ico"><Icon name={s.icon} /></span>
                    <span className="label">Step {String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p className="step-card-detail">{s.detail}</p>
                  <div className="step-card-split">
                    <div><span className="label">Your part</span><p>{s.you}</p></div>
                    <div><span className="label">Our part</span><ul>{s.we.map((w) => <li key={w}><Icon name="check" size={14} />{w}</li>)}</ul></div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="eng-h">
        <div className="container">
          <SectionHead id="eng-h" label="The engagement" title={<>One problem at a time. <em>Each with an agreed price.</em></>}
            lede="The first thing we deliver works. It isn't a presentation. Then you decide whether we keep going." split />
          <ol className="stages" data-stagger>
            {stages.map(([t, d, note], i) => (
              <li key={t}>
                <span className="num">0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <span className="stages-note"><Icon name="check" size={14} />{note}</span>
              </li>
            ))}
          </ol>
          <dl className="terms" data-stagger>
            {terms.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="as-h">
        <div className="container">
          <div className="incl" data-reveal>
            <div className="incl-head">
              <span className="eyebrow"><span className="dot" />What you can count on</span>
              <h2 id="as-h">Clear terms. <em>No lock-in.</em></h2>
            </div>
            <ul className="incl-list">
              {assurances.map(([t, d]) => (
                <li key={t}><span className="incl-ico"><Icon name="check" size={16} /></span><div><h3>{t}</h3><p>{d}</p></div></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="vs-h">
        <div className="container">
          <SectionHead id="vs-h" label="Compared with the alternatives" title={<>Other ways to get it built, <em>side by side.</em></>}
            lede="Each option suits someone. This is how they typically differ for a business without its own engineering team." split />
          <div className="vs" data-reveal role="region" aria-labelledby="vs-h" tabIndex={0}>
            <table>
              <thead>
                <tr><th scope="col"><span className="sr-only">Question</span></th>{options.map((o, i) => <th key={o} scope="col" className={i === 0 ? "vs-us" : undefined}>{o}</th>)}</tr>
              </thead>
              <tbody>
                {comparison.map(([row, cells]) => (
                  <tr key={row}><th scope="row">{row}</th>{cells.map((c, i) => <td key={i} className={i === 0 ? "vs-us" : undefined}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="source">Typical arrangements, not a description of any specific provider.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="pr-h">
        <div className="container">
          <SectionHead id="pr-h" label="Principles" title={<>Four rules <em>we don&rsquo;t bend.</em></>} />
          <dl className="rules" data-stagger>
            {principles.map(([t, d], i) => <div key={t}><span className="num">0{i + 1}</span><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="fit-h">
        <div className="container">
          <SectionHead id="fit-h" label="Is this for you?" title={<>A good fit for some. <em>Honest about the rest.</em></>}
            lede="We'd rather tell you early if we're not the right team." split />
          <div className="fit" data-reveal>
            <div className="fit-col fit-yes"><span className="label">A good fit if</span><ul className="checks">{fit.map((f) => <li key={f}>{f}</li>)}</ul></div>
            <div className="fit-col"><span className="label">Probably not a fit if</span><ul className="dash">{notFit.map((f) => <li key={f}>{f}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
