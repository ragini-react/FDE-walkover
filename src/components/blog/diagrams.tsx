import type { DiagramId, StaticDiagramId } from "@/content/blog";
import { Icon, type IconName } from "../Icon";
import { isProjectDiagram, ProjectDiagram } from "./projectDiagrams";

/**
 * Article diagrams, built as HTML so they reflow on small screens and follow the theme.
 * Names, times and figures in them are illustrative, and every caption says so.
 */

const steps: { icon: IconName; label: string; title: string; text: string }[] = [
  { icon: "bolt", label: "Trigger", title: "Something happens", text: "A message arrives, a date gets close, a file is added." },
  { icon: "search", label: "Check", title: "Rules are applied", text: "Is it complete? Is it on time? Does it match?" },
  { icon: "repeat", label: "Action", title: "The system acts", text: "It sends, updates, compares or prepares a draft." },
  { icon: "doc", label: "Record", title: "The result is saved", text: "What happened, when, and why." },
];

function Anatomy() {
  return (
    <div className="dg-anatomy">
      <ol>
        {steps.map((s) => (
          <li key={s.label}>
            <span className="dg-ico"><Icon name={s.icon} /></span>
            <span className="label">{s.label}</span>
            <strong>{s.title}</strong>
            <span>{s.text}</span>
          </li>
        ))}
      </ol>
      <p className="dg-except"><span className="dg-ico"><Icon name="users" /></span><span><strong>Anything unusual goes to a person</strong><span>They decide, and the process carries on.</span></span></p>
    </div>
  );
}

const invoices: [string, string, string, string, "ok" | "warn" | "err"][] = [
  ["INV-2041", "48,500", "48,500", "Match", "ok"],
  ["INV-2042", "12,000", "12,900", "Amount differs by 900", "warn"],
  ["INV-2043", "7,250", "None", "Missing from ledger B", "err"],
  ["INV-2044", "31,400", "31,400", "Match", "ok"],
];

function Ledger() {
  return (
    <div className="dg-scroll" role="region" aria-label="Ledger comparison example" tabIndex={0}>
      <table className="dg-ledger">
        <thead><tr><th scope="col">Invoice</th><th scope="col">Ledger A</th><th scope="col">Ledger B</th><th scope="col">Result</th></tr></thead>
        <tbody>
          {invoices.map(([id, a, b, r, s]) => (
            <tr key={id} data-s={s}><th scope="row">{id}</th><td>{a}</td><td>{b}</td><td><span className="dg-chip" data-s={s}>{r}</span></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Suitability() {
  return (
    <div className="dg-matrix">
      <span className="dg-axis dg-axis-y label" aria-hidden="true">Happens more often →</span>
      <ul>
        <li><strong>Write the rules first</strong><span>Happens often, but everyone does it differently. Agree one way, then automate.</span></li>
        <li className="best"><strong>Automate first</strong><span>Happens often and follows clear rules. Updates, reminders, reconciliations.</span></li>
        <li><strong>Leave with people</strong><span>Rare and different every time. Negotiations, sensitive conversations.</span></li>
        <li><strong>Automate if mistakes are costly</strong><span>Rare but rule-based. Annual filings, licence renewals.</span></li>
      </ul>
      <span className="dg-axis label" aria-hidden="true">Rules are clearer →</span>
    </div>
  );
}

const updates: { who: string; at?: number; time: string; result: string; s: "ok" | "warn" | "err" | "off" }[] = [
  { who: "Asha", at: 34, time: "9:40", result: "On time", s: "ok" },
  { who: "Dev", at: 51, time: "10:15", result: "On time", s: "ok" },
  { who: "Kiran", at: 78, time: "11:10", result: "Late", s: "warn" },
  { who: "Noor", time: "No update", result: "Missed", s: "err" },
  { who: "Sam", time: "Leave day", result: "On leave", s: "off" },
];

function Updates() {
  return (
    <div className="dg-updates">
      <div className="dg-up-head" aria-hidden="true"><span /><span className="dg-cut"><i>Cut-off 10:30</i></span><span /></div>
      <ul>
        {updates.map((u) => (
          <li key={u.who}>
            <span className="dg-who">{u.who}{u.at !== undefined && <small>{u.time}</small>}</span>
            <span className="dg-track" data-s={u.s}>
              {u.at !== undefined && <i style={{ left: `${u.at}%` }} aria-hidden="true" />}
              <span className={u.at !== undefined ? "dg-time" : undefined} style={u.at !== undefined ? { left: `calc(${u.at}% + 0.9rem)` } : { left: "0.75rem" }}>{u.time}</span>
            </span>
            <span className="dg-chip" data-s={u.s}>{u.result}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const roster: [string, string[]][] = [
  ["Asha", ["Day", "Day", "Day", "Away", "Day", "Off", "Off"]],
  ["Dev", ["Eve", "Eve", "Off", "Off", "Eve", "Eve", "Eve"]],
  ["Kiran", ["Night", "Night", "Night", "Night", "Off", "Off", "Night"]],
  ["Noor", ["Off", "Off", "Eve", "Cover", "Night", "Night", "Off"]],
];

function Roster() {
  return (
    <div className="dg-roster">
      <ol className="dg-stages">{["Rules", "Draft", "Admin edits", "Published"].map((s) => <li key={s}>{s}</li>)}</ol>
      <div className="dg-scroll" role="region" aria-label="Example weekly roster" tabIndex={0}>
        <table>
          <thead><tr><th scope="col"><span className="sr-only">Name</span></th>{days.map((d) => <th key={d} scope="col">{d}</th>)}</tr></thead>
          <tbody>{roster.map(([who, cells]) => <tr key={who}><th scope="row">{who}</th>{cells.map((c, i) => <td key={i}><span data-c={c}>{c}</span></td>)}</tr>)}</tbody>
        </table>
      </div>
      <ul className="dg-key"><li><span data-c="Away">Away</span> Asha is absent on Thursday.</li><li><span data-c="Cover">Cover</span> Noor was free, and is suggested.</li></ul>
    </div>
  );
}

const diagrams: Record<StaticDiagramId, () => React.JSX.Element> = { anatomy: Anatomy, ledger: Ledger, suitability: Suitability, updates: Updates, roster: Roster };

export function Diagram({ id, caption }: { id: DiagramId; caption: string }) {
  if (isProjectDiagram(id)) return <ProjectDiagram id={id} caption={caption} />;
  const D = diagrams[id];
  return <figure className="bp-fig dg"><div className="dg-body"><D /></div><figcaption>{caption}</figcaption></figure>;
}
