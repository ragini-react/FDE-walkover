"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useAutoplay } from "@/lib/useAutoplay";
import { Icon, type IconName } from "./Icon";
import { Mark } from "./Logo";

/**
 * What we solve, shown rather than told. Each problem plays as a tiny scene:
 * the "before" (the busywork, live), then a line sweeps across and leaves the
 * "after" behind it. Six problems on a loop; the rail jumps to any of them.
 * Server, no-JS and reduced-motion views show the "after" of the chosen problem.
 */
type Scene = { title: string; detail: string; href: string; icon: IconName; was: string; now: string; Before: () => ReactNode; After: () => ReactNode };

const BEFORE = 3200;
const SWEEP = 900;
const TOTAL = 8600;

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

function Win({ title, children, className = "", style }: { title: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`sv-win ${className}`} style={style}>
      <div className="sv-bar"><i /><i /><i /><span>{title}</span></div>
      <div className="sv-body">{children}</div>
    </div>
  );
}

const tick = <svg viewBox="0 0 16 16" className="sv-tick" aria-hidden="true"><path d="M3.5 8.4l3 3 6-6.6" /></svg>;

/* 1. Repetitive manual work */
const orders = [["#1041", "Asha Traders", "₹12,000"], ["#1042", "Kiran Foods", "₹8,450"], ["#1043", "Metro Mart", "₹21,300"], ["#1044", "Patel & Sons", "₹5,900"], ["#1045", "Sunrise Co", "₹14,750"]];
const Table = ({ filled, mode }: { filled: number; mode: "slow" | "fast" | "src" }) => (
  <ul className={`sv-table is-${mode}`}>
    {orders.map((r, i) => (
      <li key={r[0]} style={mode === "slow" ? d(0.5 + i * 1.05) : mode === "fast" ? d(0.35 + i * 0.09) : d(0.5 + i * 1.05)} className={i < filled ? "is-filled" : ""}>
        <span>{r[0]}</span><span>{r[1]}</span><b>{r[2]}</b>{mode === "fast" && tick}
      </li>
    ))}
  </ul>
);
const ManualBefore = () => (
  <div className="sv-pair">
    <Win title="orders.xlsx"><Table filled={5} mode="src" /></Win>
    <div className="sv-keys"><kbd>Ctrl C</kbd><kbd>Ctrl V</kbd></div>
    <Win title="accounts"><Table filled={3} mode="slow" /></Win>
    <p className="sv-note is-warn">Row 3 of 312</p>
  </div>
);
const ManualAfter = () => (
  <div className="sv-pair">
    <Win title="orders.xlsx"><Table filled={5} mode="src" /></Win>
    <div className="sv-pipe"><i /><i /><i /></div>
    <Win title="accounts"><Table filled={5} mode="fast" /></Win>
    <p className="sv-note is-ok" style={d(1)}>{tick}312 of 312 · every day at 9:00</p>
  </div>
);

/* 2. Software that doesn't connect */
const apps: [string, string, string][] = [["CRM", "₹12,000", "Active"], ["Accounts", "₹10,500", "Overdue"], ["Support", "—", "Not found"]];
const ConnectBefore = () => (
  <div className="sv-trio is-messy">
    {apps.map(([a, v, s], i) => (
      <Win key={a} title={a} style={{ "--i": i } as CSSProperties}>
        <p className="sv-k">Asha Traders</p><p className="sv-v">{v}</p><p className="sv-s is-warn">{s}</p>
      </Win>
    ))}
    <span className="sv-neq" style={{ left: "33.3%" }}>≠</span><span className="sv-neq" style={{ left: "66.6%" }}>≠</span>
  </div>
);
const ConnectAfter = () => (
  <div className="sv-trio is-synced">
    {apps.map(([a], i) => (
      <Win key={a} title={a} style={{ "--i": i } as CSSProperties}>
        <p className="sv-k">Asha Traders</p><p className="sv-v">₹12,000</p><p className="sv-s is-ok" style={d(0.5 + i * 0.25)}>{tick}In sync</p>
      </Win>
    ))}
    <span className="sv-link" style={{ left: "33.3%" }}><i /><i /></span><span className="sv-link" style={{ left: "66.6%" }}><i /><i /></span>
  </div>
);

/* 3. Slow customer response */
function Waiting() {
  const [m, setM] = useState(372);
  useEffect(() => {
    setM(0);
    const id = setInterval(() => setM((v) => (v >= 372 ? v : v + 7)), 45);
    return () => clearInterval(id);
  }, []);
  return <>{Math.floor(m / 60)}h {String(m % 60).padStart(2, "0")}m</>;
}
const ChatBefore = () => (
  <Win title="WhatsApp · support" className="sv-chat">
    <p className="sv-msg is-in">Hi, is my order shipped?<small>10:02</small></p>
    <p className="sv-wait is-warn"><span className="sv-pulse" />No reply for <b><Waiting /></b></p>
    <span className="sv-badge">14 unread</span>
  </Win>
);
const ChatAfter = () => (
  <Win title="WhatsApp · support" className="sv-chat">
    <p className="sv-msg is-in">Hi, is my order shipped?<small>10:02</small></p>
    <p className="sv-msg is-out" style={d(0.6)}><span className="sv-dots"><i /><i /><i /></span><span className="sv-txt">Yes! Shipped today, arrives Thursday.</span><small>10:02 · 4s</small></p>
    <p className="sv-msg is-in" style={d(2.1)}>Can I change the address?<small>10:03</small></p>
    <p className="sv-hand is-ok" style={d(2.8)}>→ Handed to Priya, with the full chat</p>
  </Win>
);

/* 4. Documents and data entry */
const bill: [string, string][] = [["Vendor", "Sharma Supplies"], ["Invoice", "#4471"], ["Amount", "₹48,250"], ["Date", "12 Dec 2026"]];
const Paper = ({ scan }: { scan?: boolean }) => (
  <div className="sv-paper">
    <span className="sv-stack" /><span className="sv-stack" />
    <div className="sv-sheet">
      <b>INVOICE</b>
      {bill.map(([, v], i) => <span key={v} className="sv-hl" style={d(0.5 + i * 0.35)}>{v}</span>)}
      <i /><i /><i />
      {scan && <span className="sv-scan" />}
    </div>
  </div>
);
const DocBefore = () => (
  <div className="sv-pair">
    <Paper />
    <Win title="New bill" className="sv-form">
      {bill.map(([k], i) => <label key={k}><span>{k}</span><em>{i === 0 && <><span className="sv-typing">Sha</span><span className="sv-caret" /></>}</em></label>)}
    </Win>
    <p className="sv-note is-warn">119 more in the pile</p>
  </div>
);
const DocAfter = () => (
  <div className="sv-pair">
    <Paper scan />
    <Win title="New bill" className="sv-form">
      {bill.map(([k, v], i) => <label key={k}><span>{k}</span><em><span className="sv-fill" style={d(0.6 + i * 0.35)}>{v}</span></em></label>)}
    </Win>
    <p className="sv-note is-ok" style={d(2.3)}>{tick}Checked against the order · filed</p>
  </div>
);

/* 5. Tools that don't fit */
const tabs = ["Final", "Final v2", "USE THIS", "old", "Copy of old"];
const FitBefore = () => (
  <Win title="operations_FINAL_v7.xlsx" className="sv-sheetapp">
    <div className="sv-grid">{Array.from({ length: 30 }, (_, i) => <i key={i} className={[3, 8, 14, 17, 22, 27].includes(i) ? (i % 2 ? "is-y" : "is-r") : ""} />)}</div>
    <span className="sv-sticky">Don&rsquo;t touch column F!!</span>
    <div className="sv-tabs">{tabs.map((t, i) => <span key={t} className={i === 2 ? "is-on" : ""}>{t}</span>)}</div>
  </Win>
);
const cols: [string, string[]][] = [["New", ["Kiran Foods", "Metro Mart"]], ["In progress", ["Patel & Sons"]], ["Done", ["Sunrise Co", "Asha Traders"]]];
const FitAfter = () => (
  <Win title="Your operations app" className="sv-board">
    <div className="sv-cols">
      {cols.map(([c, cards], ci) => (
        <div key={c} className="sv-col"><span className="sv-col-h">{c}<b>{cards.length}</b></span>
          {cards.map((t, i) => <span key={t} className="sv-card" style={d(0.3 + (ci * 2 + i) * 0.08)}>{t}</span>)}
          {ci === 0 && <span className="sv-card sv-mover">Lakshmi Stores {tick}</span>}
        </div>
      ))}
    </div>
  </Win>
);

/* 6. AI you can't put to work */
const AiBefore = () => (
  <Win title="AI chat" className="sv-chat">
    <p className="sv-msg is-out">Reorder stock for SKU-204.</p>
    <p className="sv-msg is-in is-dim" style={d(0.9)}>Sorry, I can&rsquo;t access your systems. Here&rsquo;s how you could do it yourself&hellip;</p>
  </Win>
);
const AiAfter = () => (
  <Win title="AI agent" className="sv-chat">
    <p className="sv-msg is-out">Reorder stock for SKU-204.</p>
    <ul className="sv-steps">
      <li style={d(0.5)}>{tick}Checked stock in Tally: 12 left</li>
      <li style={d(1.1)}>{tick}Drafted an order for 200 units</li>
    </ul>
    <div className="sv-approve" style={d(1.7)}>
      <span>Send to supplier?</span>
      <span className="sv-btn"><b>Approve</b><b>{tick}Sent</b></span>
      <svg className="sv-cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 7.5-6.2 1.7L9.8 18z" /></svg>
    </div>
  </Win>
);

const scenes: Scene[] = [
  { title: "Repetitive manual work", detail: "Data entry, copy-paste and weekly reports, automated.", href: "/services/workflow-automation", icon: "repeat", was: "4 hours a week", now: "Runs on its own", Before: ManualBefore, After: ManualAfter },
  { title: "Software that doesn't connect", detail: "CRM, accounting and support tools sharing one set of data.", href: "/services/system-integration", icon: "link", was: "Three versions of the truth", now: "One set of data", Before: ConnectBefore, After: ConnectAfter },
  { title: "Slow customer response", detail: "Common questions answered instantly, the rest routed to a person.", href: "/services/customer-support-automation", icon: "bolt", was: "6 hours to reply", now: "4 seconds to reply", Before: ChatBefore, After: ChatAfter },
  { title: "Documents and data entry", detail: "Invoices, forms and PDFs read, checked and filed by AI.", href: "/services/data-document-automation", icon: "doc", was: "Typed in by hand", now: "Read and filed by AI", Before: DocBefore, After: DocAfter },
  { title: "Tools that don't fit", detail: "Custom applications built around how you actually work.", href: "/services/custom-software-development", icon: "grid", was: "A spreadsheet workaround", now: "An app built for your work", Before: FitBefore, After: FitAfter },
  { title: "AI you can't put to work", detail: "Agents connected to your systems, with people in control.", href: "/services/ai-agent-development", icon: "spark", was: "Talks, can't act", now: "Acts, with your approval", Before: AiBefore, After: AiAfter },
];

export function SolveFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const { enabled, playing } = useAutoplay(ref, 0.35);
  const [at, setAt] = useState(0);
  const [stage, setStage] = useState<"before" | "fix" | "after">("after");
  const [run, setRun] = useState(0);

  useEffect(() => { if (playing) setRun((r) => r + 1); }, [playing]);

  useEffect(() => {
    if (!enabled || !playing) return;
    setStage("before");
    const ids = [
      setTimeout(() => setStage("fix"), BEFORE),
      setTimeout(() => setStage("after"), BEFORE + SWEEP),
      setTimeout(() => setAt((a) => (a + 1) % scenes.length), TOTAL),
    ];
    return () => ids.forEach(clearTimeout);
  }, [enabled, playing, at, run]);

  const go = (i: number) => { setAt(i); setRun((r) => r + 1); if (!enabled) setStage("after"); };
  const s = scenes[at];
  const key = `${at}-${run}`;
  const on = stage !== "before";

  return (
    <div data-reveal>
      <div ref={ref} className={`sv${enabled ? " is-run" : ""}${enabled && !playing ? " is-paused" : ""}${on ? " is-on" : ""}`} data-stage={stage}>
        <div className="sv-stage">
          <div className="sv-head">
            <p className="sv-state" key={`${key}-${on}`}>
              <span className="sv-dot" />{on ? "After" : "Before"}<b>{on ? s.now : s.was}</b>
            </p>
            <Link href={s.href} className="sv-more"><span className="sv-more-t" aria-hidden="true">How we fix it</span><span className="arrow" aria-hidden="true">→</span><span className="sr-only">How we fix it: {s.title}</span></Link>
          </div>
          <div className="sv-scene" aria-hidden="true">
            <div className="sv-layer sv-before" key={`b-${key}`}><s.Before /></div>
            <div className="sv-layer sv-after" key={`a-${key}`}><s.After /></div>
            <span className="sv-sweep" key={`s-${key}`}><span className="sv-sweep-tag"><Mark size={11} />fixed</span></span>
          </div>
          <p className="sr-only" aria-live="polite">{s.title}. Before: {s.was}. After: {s.now}. {s.detail}</p>
        </div>

        <ol className="sv-rail">
          {scenes.map((x, i) => (
            <li key={x.title} className={i === at ? "is-at" : undefined}>
              <button type="button" onClick={() => go(i)} aria-current={i === at ? "step" : undefined}>
                <span className="sv-ico"><Icon name={x.icon} size={16} /></span>
                <span className="sv-name">{x.title}</span>
                <span className="sv-prog"><i key={i === at ? key : "idle"} style={{ animationDuration: `${TOTAL}ms` }} /></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
