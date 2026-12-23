import type { ProjectDiagramId } from "@/content/blog";
import { Icon, type IconName } from "../Icon";
import { Chip } from "./Chip";
import { draw, grow, m, pop, rise } from "./motion";
import { MotionToggle, Scene } from "./Scene";
import { BaBoard, BaLogin, BaSlack } from "./scenes/agents";
import { CtBoard, CtLog, CtUpdate } from "./scenes/continuum";
import { FqAnswer, FqFlow, FqSearch } from "./scenes/faq";
import { LnChannels, LnReply, LnSheet, LnTimeline } from "./scenes/outreach";
import { PtApprove, PtClaim, PtDirectory } from "./scenes/partners";
import { VxFlow, VxSheet, VxTime } from "./scenes/voice";
// Order matters: the scene styles refine rules in blog.css, so they must come after it.
import "./blog.css";
import "./visuals.css";
import "./scenes/scenes.css";

/**
 * Animated diagrams for the project articles. Real HTML text, so they reflow on phones and
 * are read normally by screen readers; the motion only sets the order in which parts appear.
 * Names, times and figures are illustrative, and every caption says so.
 */

/* HR ---------------------------------------------------------------------- */
const hrSteps: { icon: IconName; title: string; text: string }[] = [
  { icon: "chat", title: "Post in Slack", text: "An employee writes the day’s update." },
  { icon: "users", title: "Match", text: "It is linked to a person and a day." },
  { icon: "search", title: "Check the calendar", text: "Leave and holidays are considered." },
  { icon: "check", title: "Set the status", text: "On time, late or missed." },
  { icon: "doc", title: "Report", text: "Daily and monthly views update." },
];
function HrFlow() {
  return (
    <ol className="pd-flow">
      {hrSteps.map((s, i) => (
        <li key={s.title}>
          {i < hrSteps.length - 1 && <i className="pd-link" aria-hidden="true" {...m({ s: 0 }, [1.6 + i * 2.2, { s: 1 }, 1.2, "io"])} />}
          <span className="dg-ico" {...pop(0.4 + i * 2.2)}><Icon name={s.icon} /></span>
          <div {...rise(0.7 + i * 2.2, 10)}><strong>{s.title}</strong><span>{s.text}</span></div>
        </li>
      ))}
    </ol>
  );
}

const lanes: { who: string; at?: number; time: string; result: string; s: "ok" | "warn" | "err" | "off" }[] = [
  { who: "Asha", at: 30, time: "9:40", result: "On time", s: "ok" }, { who: "Dev", at: 48, time: "10:15", result: "On time", s: "ok" },
  { who: "Kiran", at: 77, time: "11:10", result: "Late", s: "warn" }, { who: "Noor", time: "No update", result: "Missed", s: "err" },
  { who: "Sam", time: "Leave day", result: "On leave", s: "off" },
];
function HrStatus() {
  return (
    <div className="dg-updates">
      <div className="dg-up-head" aria-hidden="true"><span /><span className="dg-cut"><i>Cut-off 10:30</i></span><span /></div>
      <ul>
        {lanes.map((u, i) => {
          const go = 0.6 + i * 1.7;
          return (
            <li key={u.who}>
              <span className="dg-who">{u.who}{u.at !== undefined && <small>{u.time}</small>}</span>
              <span className="dg-track" data-s={u.s}>
                {u.at !== undefined && <b className="pd-run" aria-hidden="true" {...m({ x: `-${u.at}%`, o: 0 }, [go, { o: 1 }, 0.3], [go + 0.3, { x: "0%" }, 1.5, "io"])}><i style={{ left: `${u.at}%` }} /></b>}
                <span className={u.at !== undefined ? "dg-time" : undefined} style={{ left: u.at !== undefined ? `calc(${u.at}% + 0.9rem)` : "0.75rem" }}><span {...m({ o: 0 }, [go + (u.at !== undefined ? 1.5 : 0.3), { o: 1 }])}>{u.time}</span></span>
              </span>
              <Chip s={u.s} {...rise(go + (u.at !== undefined ? 1.8 : 0.9), 8)}>{u.result}</Chip>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const context: [string, string, string, "off" | "err"][] = [
  ["Public holiday", "Nobody is expected to post", "Not counted", "off"],
  ["Approved leave", "This person is away", "Not counted", "off"],
  ["Normal working day", "An update was expected", "Missed", "err"],
];
function HrContext() {
  return (
    <div className="pd-context">
      <p className="pd-ask"><span className="dg-ico"><Icon name="chat" /></span><strong>No update found. What kind of day was it?</strong></p>
      <ul>
        {context.map(([day, why, result, s], i) => (
          <li key={day}>
            <i className="pd-stem" aria-hidden="true" {...m({ s: 0 }, [0.8 + i * 3, { s: 1 }, 0.8, "io"])} />
            <div {...rise(1.4 + i * 3)}><strong>{day}</strong><span>{why}</span></div>
            <Chip s={s} {...rise(2.6 + i * 3, 8)}>{result}</Chip>
          </li>
        ))}
      </ul>
    </div>
  );
}

const month = "ooooo..ooloo..oohho..omooo..".split("");
function HrReports() {
  return (
    <div className="pd-reports">
      <div className="pd-card">
        <span className="label">Daily view</span><strong>Who posted today</strong>
        <ul>{([["Asha", "On time", "ok"], ["Kiran", "Late", "warn"], ["Noor", "Missed", "err"]] as const).map(([who, r, s], i) => <li key={who} {...rise(0.5 + i * 0.9, 10)}><span>{who}</span><Chip s={s}>{r}</Chip></li>)}</ul>
      </div>
      <i className="pd-arrow" aria-hidden="true" {...m({ o: 0, s: 0.4 }, [3.7, { o: 1, s: 1 }])}><Icon name="arrow" /></i>
      <div className="pd-card">
        <span className="label">Monthly view</span><strong>How the month went</strong>
        <div className="pd-month" aria-hidden="true">{month.map((d, i) => <i key={i} data-d={d} {...pop(4.4 + i * 0.14)} />)}</div>
        <span className="pd-down" {...rise(9.2, 10)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v7M5 7.5l3 3 3-3M3.5 13h9" /></svg>Download report</span>
      </div>
    </div>
  );
}

/* ClickUp ----------------------------------------------------------------- */
const checks = ["10:00", "10:05", "10:10", "10:15"];
function CuCycle() {
  return (
    <div className="pd-cycle">
      <div className="pd-rail" aria-hidden="true">
        <b className="pd-fill" {...m({ sx: 0 }, ...checks.slice(1).map((_, i) => [2.6 + i * 3.4, { sx: (i + 1) / 3 }, 1.4, "io"] as [number, { sx: number }, number, "io"]))} />
        <b className="pd-runner" {...m({ x: "0%" }, ...checks.slice(1).map((_, i) => [2.6 + i * 3.4, { x: `${((i + 1) * 100) / 3}%` }, 1.4, "io"] as [number, { x: string }, number, "io"]))}><i /></b>
      </div>
      <ol>
        {checks.map((c, i) => (
          <li key={c}><time>{c}</time><span {...rise(1 + i * 3.4, 10)}>{["Nothing to report", "One task is overdue", "Owner missing on a new task", "Nothing new"][i]}</span></li>
        ))}
      </ol>
    </div>
  );
}

const fields = ["Due", "Owner", "Priority"] as const;
const cards: { name: string; bad: (typeof fields)[number]; flag: string; v: Record<(typeof fields)[number], string> }[] = [
  { name: "Launch page copy", bad: "Due", flag: "Overdue", v: { Due: "Yesterday", Owner: "Asha", Priority: "High" } },
  { name: "Invoice export", bad: "Owner", flag: "No assigned owner", v: { Due: "Friday", Owner: "Empty", Priority: "Normal" } },
  { name: "Update help docs", bad: "Due", flag: "No due date", v: { Due: "Empty", Owner: "Dev", Priority: "Low" } },
  { name: "Partner contract", bad: "Priority", flag: "No priority", v: { Due: "Monday", Owner: "Noor", Priority: "Empty" } },
];
function CuChecks() {
  return (
    <ul className="pd-checks">
      {cards.map((c, i) => (
        <li key={c.name}>
          <strong>{c.name}</strong>
          <dl>{fields.map((f) => <div key={f} data-bad={f === c.bad || undefined}>{f === c.bad && <i aria-hidden="true" {...m({ o: 0, s: 1.12 }, [0.9 + i * 2.4, { o: 1, s: 1 }])} />}<dt>{f}</dt><dd>{c.v[f]}</dd></div>)}</dl>
          <Chip s={i ? "warn" : "err"} {...rise(1.8 + i * 2.4, 8)}>{c.flag}</Chip>
        </li>
      ))}
    </ul>
  );
}

const notices: { icon: IconName; where: string; text: string }[] = [
  { icon: "chat", where: "Slack message", text: "“Launch page copy” is overdue." },
  { icon: "pen", where: "ClickUp comment", text: "This task has passed its due date." },
  { icon: "mail", where: "Email through Gmail", text: "Task needs attention: Launch page copy" },
];
function CuNotify() {
  return (
    <div className="pd-notify">
      <p className="pd-src" {...rise(0.3)}><Chip s="err">Overdue</Chip><strong>Launch page copy</strong></p>
      <ol>
        {notices.map((n, i) => (
          <li key={n.where}>
            <i className="pd-drop" aria-hidden="true" {...m({ s: 0 }, [1.5 + i * 3, { s: 1 }, 1, "io"])} />
            <div {...m({ o: 0, x: 24 }, [2.3 + i * 3, { o: 1, x: 0 }])}>
              <span className="dg-ico"><Icon name={n.icon} /></span>
              <span><span className="label">{i + 1}. {n.where}</span><span>{n.text}</span></span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

const sheet: [string, string, "err" | "warn" | "off"][] = [["Launch page copy", "High", "err"], ["Invoice export", "Normal", "warn"], ["Update help docs", "Low", "off"]];
function CuSheet() {
  return (
    <div className="pd-sheet">
      <div className="pd-links">
        <span className="label">ClickUp</span>
        {sheet.map(([t], i) => <span key={t} className="pd-url" {...rise(0.4 + i * 2.8, 10)}><Icon name="link" size={16} />Task link {i + 1}</span>)}
      </div>
      <i className="pd-arrow" aria-hidden="true"><Icon name="arrow" /></i>
      <div className="pd-grid">
        <span className="label">Priority tracking sheet</span>
        <table>
          <thead><tr><th scope="col">Task</th><th scope="col">Priority</th></tr></thead>
          <tbody>{sheet.map(([t, p, s], i) => (
            <tr key={t}><th scope="row"><span {...m({ o: 0, x: -28 }, [1.4 + i * 2.8, { o: 1, x: 0 }])}>{t}</span></th><td><Chip s={s} {...m({ o: 0, x: -16 }, [1.9 + i * 2.8, { o: 1, x: 0 }])}>{p}</Chip></td></tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

/* Ledger ------------------------------------------------------------------ */
const files = ["Excel", "CSV", "PDF", "Google Sheets"];
const ldSteps = [["Compare", "Entries from both ledgers are set side by side."], ["Explain", "Each difference is traced to an invoice."], ["Review", "A person checks the result and decides."]];
function LdFlow() {
  return (
    <div className="pd-ld">
      <ul className="pd-files" aria-label="Supported formats">{files.map((f, i) => <li key={f} {...m({ o: 0, x: -30 }, [0.4 + i * 0.7, { o: 1, x: 0 }])}><Icon name="doc" size={17} />{f}</li>)}</ul>
      <svg className="pd-funnel" viewBox="0 0 60 200" preserveAspectRatio="none" aria-hidden="true">{[25, 75, 125, 175].map((y, i) => <path key={y} className="sc-draw" pathLength={1} d={`M0 ${y}C36 ${y} 24 100 60 100`} {...draw(1 + i * 0.7, 1.2)} />)}</svg>
      <ol className="pd-steps">{ldSteps.map(([t, d], i) => <li key={t} {...rise(4.4 + i * 2.6)}><span className="num">{i + 1}</span><span><strong>{t}</strong><span>{d}</span></span></li>)}</ol>
    </div>
  );
}

const books: [string, number, number][] = [["INV-3101", 10000, 10000], ["INV-3102", 20000, 18000], ["INV-3103", 8000, 8000], ["INV-3104", 24500, 24500], ["INV-3105", 15000, 13500]];
const fmt = (n: number) => n.toLocaleString("en-US");
function LdMatch() {
  return (
    <div className="pd-match">
      <dl className="pd-totals">
        <div><dt>Our ledger</dt><dd>77,500</dd></div><div><dt>Customer ledger</dt><dd>74,000</dd></div><div data-gap><dt>Difference</dt><dd>3,500</dd></div>
      </dl>
      <ul>
        {books.map(([id, a, b], i) => {
          const at = 0.8 + i * 1.9;
          return (
            <li key={id} data-gap={a !== b || undefined}>
              <span className="pd-inv">{id}</span>
              <span className="pd-bars" aria-hidden="true">
                <i style={{ width: `${a / 245}%` }} {...grow(at)} /><i style={{ width: `${b / 245}%` }} {...grow(at + 0.25)} />
              </span>
              <span className="pd-res" {...rise(at + 1.1, 8)}>{a === b ? <Chip s="ok">Match</Chip> : <Chip s="warn">{fmt(a - b)} less</Chip>}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const cases: { title: string; id: string; gap?: { n: string; label: string; kind: "tds" | "short" }; text: string }[] = [
  { title: "Paid in full", id: "INV-3101", text: "10,000 billed, 10,000 received. Nothing to do." },
  { title: "Reduced by TDS", id: "INV-3102", gap: { n: "2,000", label: "TDS", kind: "tds" }, text: "20,000 billed, 18,000 received. The customer withheld 2,000 as tax." },
  { title: "Short payment", id: "INV-3105", gap: { n: "1,500", label: "Unpaid", kind: "short" }, text: "15,000 billed, 13,500 received. The remaining 1,500 needs a follow-up." },
];
function LdReasons() {
  return (
    <ul className="pd-reasons">
      {cases.map((c, i) => {
        const at = 0.5 + i * 3.6;
        return (
          <li key={c.id}>
            <p><strong>{c.title}</strong><span className="pd-inv">{c.id}</span></p>
            <div className="pd-split" aria-hidden="true">
              <b style={{ width: `${c.gap ? 74 : 100}%` }}><i {...grow(at, 1.3)} /><span>Received</span></b>
              {c.gap && <b className={`is-${c.gap.kind}`} style={{ width: "26%" }} {...m({ o: 0, x: -18 }, [at + 1.4, { o: 1, x: 0 }])}><span>{c.gap.label} {c.gap.n}</span></b>}
            </div>
            <p className="pd-why" {...rise(at + 2, 8)}>{c.text}</p>
          </li>
        );
      })}
    </ul>
  );
}

const all: Record<ProjectDiagramId, { dur: number; D: () => React.JSX.Element }> = {
  "hr-flow": { dur: 14, D: HrFlow }, "hr-status": { dur: 14, D: HrStatus }, "hr-context": { dur: 13, D: HrContext }, "hr-reports": { dur: 14, D: HrReports },
  "cu-cycle": { dur: 16, D: CuCycle }, "cu-checks": { dur: 14, D: CuChecks }, "cu-notify": { dur: 14, D: CuNotify }, "cu-sheet": { dur: 13, D: CuSheet },
  "ld-flow": { dur: 14, D: LdFlow }, "ld-match": { dur: 14, D: LdMatch }, "ld-reasons": { dur: 15, D: LdReasons },
  "fq-search": { dur: 12, D: FqSearch }, "fq-flow": { dur: 14, D: FqFlow }, "fq-answer": { dur: 14, D: FqAnswer },
  "pt-directory": { dur: 15, D: PtDirectory }, "pt-claim": { dur: 14, D: PtClaim }, "pt-approve": { dur: 14, D: PtApprove },
  "ln-timeline": { dur: 14, D: LnTimeline }, "ln-channels": { dur: 13, D: LnChannels }, "ln-reply": { dur: 14, D: LnReply }, "ln-sheet": { dur: 14, D: LnSheet },
  "ba-board": { dur: 14, D: BaBoard }, "ba-slack": { dur: 14, D: BaSlack }, "ba-login": { dur: 14, D: BaLogin },
  "vx-flow": { dur: 14, D: VxFlow }, "vx-sheet": { dur: 11, D: VxSheet }, "vx-time": { dur: 14, D: VxTime },
  "ct-board": { dur: 14, D: CtBoard }, "ct-log": { dur: 14, D: CtLog }, "ct-update": { dur: 14, D: CtUpdate },
};

export const isProjectDiagram = (id: string): id is ProjectDiagramId => id in all;

export function ProjectDiagram({ id, caption }: { id: ProjectDiagramId; caption: string }) {
  const { dur, D } = all[id];
  return <figure className="bp-fig dg" data-reveal><Scene dur={dur} className={`dg-body pd sc-${id.split("-")[0]}`}><D /></Scene><figcaption className="sc-cap">{caption}<MotionToggle /></figcaption></figure>;
}
