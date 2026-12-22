"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { useAutoplay } from "@/lib/useAutoplay";
import { Icon, type IconName } from "./Icon";
import { ProductMark } from "./ProductMark";

/**
 * Technology, shown working. Each Walkover product plays as a short scene that
 * shows its one job: viaSocket wires apps into a workflow, MSG91 fans one message
 * out to every channel, Giddh posts an invoice to the ledger and matches the bank,
 * DocStar writes docs from code and keeps them in sync,
 * Embarko takes a build live, GTWY runs an agent that thinks, looks up and acts.
 * Plays on a loop while on screen and holds while the pointer is over the stage.
 * Scenes are drawn in a fixed 544×320 box and scaled to fit. Server, no-JS and
 * reduced-motion views show each scene's finished frame.
 */
export type ShowcaseProduct = { id: string; name: string; mark: string; category: string };

type Scene = { id: string; head: string; sub: string; facts: string[]; Art: () => ReactNode };

const DUR = 8000;
const d = (s: number): CSSProperties => ({ "--d": `${s}s` }) as CSSProperties;
const at = (x: number, y: number, s?: number): CSSProperties => ({ left: x, top: y, ...(s !== undefined ? d(s) : {}) });

const Tick = ({ s }: { s: number }) => <span className="pf-tick" style={d(s)}><Icon name="check" size={10} /></span>;

function Win({ title, className = "", style, children, lock }: { title: string; className?: string; style?: CSSProperties; children: ReactNode; lock?: boolean }) {
  return (
    <div className={`pf-win ${className}`} style={style}>
      <div className="pf-bar"><i /><i /><i />{lock ? <span className="pf-url"><Lock />{title}</span> : <span>{title}</span>}</div>
      {children}
    </div>
  );
}
const Lock = () => <svg viewBox="0 0 12 12" className="pf-lock" aria-hidden="true"><rect x="2.5" y="5.5" width="7" height="5" rx="1" /><path d="M4 5.5V4a2 2 0 014 0v1.5" /></svg>;
const Cursor = ({ className = "", style }: { className?: string; style?: CSSProperties }) => (
  <svg className={`pf-cursor ${className}`} style={style} viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 7.5-6.2 1.7L9.8 18z" /></svg>
);

/* viaSocket: a workflow assembles itself, then runs */
const flow: [string, string, IconName][] = [
  ["When a new order arrives", "Your shop", "bolt"],
  ["Add a row", "Sheets", "grid"],
  ["Create the contact", "CRM", "users"],
  ["Send a WhatsApp", "WhatsApp", "chat"],
];
const runlog: [string, string][] = [["Order #1042 received", "0.0s"], ["Row added", "0.2s"], ["Contact created", "0.4s"], ["WhatsApp sent", "0.7s"]];
const ViaSocket = () => (
  <div className="pf-box pf-via">
    <div className="pf-flow">
      {flow.map(([t, app, ic], i) => (
        <div key={t} className={`pf-step${i === 3 ? " is-drag" : ""}`} style={{ top: i * 72, ...d(0.2 + i * 0.55) }}>
          <span className="pf-step-ico"><Icon name={ic} size={15} /></span>
          <span className="pf-step-t"><small>{i === 0 ? "Trigger" : `Step ${i}`} · {app}</small>{t}</span>
          <Tick s={3.5 + i * 0.5} />
          {i < 3 && <span className="pf-link" style={d(0.5 + i * 0.55)} />}
        </div>
      ))}
      <span className="pf-token" />
      <Cursor className="pf-drag-cursor" />
    </div>
    <Win title="Run log" className="pf-log">
      <div className="pf-log-head"><span className="pf-run" style={d(3.1)}><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2.5 1.5l6 3.5-6 3.5z" /></svg>Run</span><b>Run #2,481</b></div>
      <ul>{runlog.map(([t, s], i) => <li key={t} style={d(3.5 + i * 0.5)}><Icon name="check" size={11} />{t}<em>{s}</em></li>)}</ul>
      <p className="pf-pass" style={d(5.4)}>All steps passed</p>
    </Win>
    <span className="pf-badge" style={at(372, 270, 5.9)}><b>2,300+</b> apps to connect</span>
  </div>
);

/* MSG91: one event, every channel */
const channels: [string, IconName][] = [["WhatsApp", "chat"], ["SMS", "doc"], ["Email", "mail"], ["Voice", "phone"]];
const MSG91 = () => (
  <div className="pf-box pf-msg">
    <div className="pf-event" style={d(0.2)}>
      <small>Your system</small>
      <b>Order #1042 shipped</b>
      <span className="pf-send" style={d(0.9)}>Send</span>
    </div>
    <svg className="pf-fan" viewBox="0 0 544 320" aria-hidden="true">
      {channels.map((c, i) => <path key={c[0]} d={`M178 160 C 205 160, 200 ${58 + i * 68}, 232 ${58 + i * 68}`} pathLength={1} style={d(1.1 + i * 0.08)} />)}
      {channels.map((c, i) => <path key={`o${c[0]}`} className="pf-fan-out" d={`M318 ${58 + i * 68} L 352 ${58 + i * 68}`} pathLength={1} style={d(1.6 + i * 0.6)} />)}
    </svg>
    {channels.map(([c, ic], i) => (
      <span key={c} className="pf-chan" style={at(232, 41 + i * 68, 1.6 + i * 0.6)}><Icon name={ic} size={14} />{c}</span>
    ))}
    <div className="pf-phone">
      <span className="pf-notch" />
      <p className="pf-clock">9:41</p>
      <div className="pf-notif" style={d(1.8)}><b>WhatsApp</b><span>Your order is on its way. Track it here.</span><em className="pf-read" style={d(4.4)}>✓✓</em></div>
      <div className="pf-notif" style={d(2.4)}><b>SMS</b><span>482913 is your delivery code.</span><em className="pf-read" style={d(4.6)}>✓✓</em></div>
      <div className="pf-notif" style={d(3)}><b>Email</b><span>Invoice #1042 is attached.</span><em className="pf-read" style={d(4.8)}>✓✓</em></div>
      <div className="pf-call" style={d(3.6)}><Icon name="phone" size={12} /><span>Delivery call</span><i /></div>
    </div>
    <span className="pf-badge" style={at(18, 270, 5.2)}><b>4/4</b> delivered</span>
  </div>
);

/* Giddh: an invoice posts itself to the ledger, then matches the bank */
const items: [string, string][] = [["Website build", "₹10,000"], ["Hosting, 12 months", "₹2,000"]];
const entries: [string, string, string][] = [["Asha Traders", "Dr", "14,160"], ["Sales", "Cr", "12,000"], ["GST output", "Cr", "2,160"]];
const Giddh = () => (
  <div className="pf-box pf-gd">
    <Win title="Invoice #1042" className="pf-inv">
      <div className="pf-inv-body">
        <p className="pf-inv-to" style={d(0.3)}><small>Bill to</small><b>Asha Traders</b></p>
        <ul className="pf-inv-items">{items.map(([t, v], i) => <li key={t} style={d(0.6 + i * 0.3)}><span>{t}</span><em>{v}</em></li>)}</ul>
        <dl className="pf-inv-sum">
          <div style={d(1.3)}><dt>Subtotal</dt><dd>₹12,000</dd></div>
          <div style={d(1.55)}><dt>GST 18%</dt><dd>₹2,160</dd></div>
          <div className="is-total" style={d(1.85)}><dt>Total</dt><dd>₹14,160</dd></div>
        </dl>
        <span className="pf-irn" style={d(2.4)}><Icon name="check" size={11} />e-Invoice generated</span>
      </div>
    </Win>
    <span className="pf-arrow" style={d(2.9)}><Icon name="arrow" size={14} /></span>
    <Win title="Ledger · Day book" className="pf-led">
      <ul className="pf-led-rows">
        {entries.map(([a, side, v], i) => (
          <li key={a} style={d(3.2 + i * 0.4)}><span>{a}</span><small className={side === "Dr" ? "is-dr" : undefined}>{side}</small><em>{v}</em><Tick s={3.5 + i * 0.4} /></li>
        ))}
      </ul>
      <div className="pf-bank" style={d(4.8)}>
        <span className="pf-bank-ico"><Icon name="coin" size={13} /></span>
        <span className="pf-bank-t"><small>Bank feed</small><b>₹14,160 received</b></span>
        <span className="pf-match" style={d(5.6)}>Matched</span>
      </div>
      <p className="pf-bal" style={d(6.1)}><span>Dr 14,160</span><span>Cr 14,160</span><b>Balanced</b></p>
    </Win>
    <span className="pf-badge" style={at(318, 286, 6.6)}><b>Reconciled</b> with the bank</span>
  </div>
);

/* DocStar: code in, docs out, kept in sync */
const DocStar = () => (
  <div className="pf-box pf-doc">
    <Win title="orders.ts" className="pf-code">
      <ol>
        <li><i>router</i>.get(<s>&quot;/orders/:id&quot;</s>,</li>
        <li className="pf-add">&nbsp;&nbsp;query(<s>&quot;status&quot;</s>),</li>
        <li>&nbsp;&nbsp;auth, getOrder)</li>
        <li><i>router</i>.post(<s>&quot;/orders&quot;</s>,</li>
        <li>&nbsp;&nbsp;auth, createOrder)</li>
      </ol>
      <span className="pf-scan" />
    </Win>
    <span className="pf-git" style={d(4.5)}><i style={d(4.5)} />Code changed, docs synced</span>
    <span className="pf-arrow" style={d(0.9)}><Icon name="spark" size={14} /></span>
    <Win title="docs.yourco.com" className="pf-docs" lock>
      <div className="pf-docs-body">
        <ul className="pf-side" style={d(1)}><li className="is-on">Orders</li><li>Customers</li><li>Invoices</li></ul>
        <div className="pf-eps">
          <div className="pf-ep" style={d(1.3)}>
            <p><b className="pf-m">GET</b><code>/orders/{"{id}"}</code><span className="pf-sync" style={d(5.6)}>Synced</span></p>
            <span className="pf-line" style={d(1.6)} />
            <span className="pf-param" style={d(1.9)}><code>id</code>string · required</span>
            <span className="pf-param is-new" style={d(5.8)}><code>status</code>string · optional</span>
          </div>
          <div className="pf-ep" style={d(2.4)}>
            <p><b className="pf-m is-post">POST</b><code>/orders</code></p>
            <span className="pf-line is-short" style={d(2.7)} />
          </div>
        </div>
      </div>
    </Win>
    <div className="pf-outs">
      {["llms.txt", "MCP server", "OpenAPI"].map((t, i) => <span key={t} style={d(3.3 + i * 0.25)}>{t}</span>)}
      <em style={d(4.2)}><Icon name="spark" size={12} />AI agents can read it</em>
    </div>
  </div>
);

/* Embarko: build → deploy → live on your domain */
const deploy = ["Upload", "Build", "Deploy"];
const Embarko = () => (
  <div className="pf-box pf-emb">
    <div className="pf-deploy" style={d(0.1)}>
      <p className="pf-deploy-h"><Icon name="rocket" size={14} /><b>orders-app</b><span>main</span></p>
      <ul>{deploy.map((s, i) => <li key={s} style={d(0.6 + i * 0.7)}><span className="pf-spin" style={d(0.6 + i * 0.7)} /><Icon name="check" size={11} />{s}</li>)}</ul>
      <span className="pf-meter"><i /></span>
      <span className="pf-mini">Rollback to any recent build</span>
    </div>
    <Win title="orders.yourco.com" className="pf-site" lock>
      <div className="pf-site-body">
        <div className="pf-site-nav"><b /><i /><i /><i /></div>
        <div className="pf-site-hero"><span /><span className="is-short" /></div>
        <div className="pf-site-rows">{[0, 1, 2].map((i) => <span key={i} style={d(3.4 + i * 0.12)}><i /><i /><b /></span>)}</div>
      </div>
      <Cursor className="pf-visitor v1" style={d(4.6)} />
      <Cursor className="pf-visitor v2" style={d(5.1)} />
    </Win>
    <span className="pf-live" style={d(3.7)}><i />Live</span>
    <span className="pf-badge" style={at(332, 286, 4.2)}><Lock />HTTPS on your domain</span>
  </div>
);

/* GTWY: an agent that thinks, looks things up and acts */
const trace: [string, string, IconName][] = [["Model", "Routed to the best fit", "spark"], ["Knowledge", "Delivery policy", "doc"], ["Tool", "Update the order", "bolt"], ["Tool", "Send a WhatsApp", "chat"]];
const GTWY = () => (
  <div className="pf-box pf-gt">
    <Win title="Customer chat" className="pf-chat">
      <p className="pf-b is-in" style={d(0.3)}>Can I move my delivery to Friday?</p>
      <p className="pf-typing"><i /><i /><i /></p>
      <p className="pf-b is-out" style={d(4.1)}>Done. It&rsquo;s now Friday, 12 Dec. A confirmation is on its way on WhatsApp.</p>
      <span className="pf-input">Type a message<i><Icon name="arrow" size={12} /></i></span>
    </Win>
    <div className="pf-agent">
      <div className="pf-orb"><span className="pf-orb-ring" /><span className="pf-orb-core"><Icon name="spark" size={18} /></span></div>
      <ol className="pf-trace">
        {trace.map(([k, t, ic], i) => (
          <li key={t} style={d(1.1 + i * 0.7)}>
            <span className="pf-trace-ico"><Icon name={ic} size={13} /></span>
            <span><small>{k}</small>{t}</span>
            <Tick s={1.5 + i * 0.7} />
          </li>
        ))}
      </ol>
    </div>
  </div>
);

/* Every scene the showcase can play; the page picks which ones and in what order. */
const allScenes: Scene[] = [
  { id: "viasocket", head: "Connects your apps.", sub: "When something happens in one app, the rest update on their own.", facts: ["2,300+ apps", "Webhooks", "Retries"], Art: ViaSocket },
  { id: "msg91", head: "Reaches every customer.", sub: "One message, on the channel each customer actually reads.", facts: ["WhatsApp", "SMS", "Email", "Voice", "OTP"], Art: MSG91 },
  { id: "giddh", head: "Keeps the books.", sub: "Invoices post to the ledger with GST worked out, then match the bank on their own.", facts: ["GST", "E-invoicing", "Bank reconciliation", "Inventory"], Art: Giddh },
  { id: "docstar", head: "Writes the docs.", sub: "API docs generated from code, readable by people and AI agents, kept in sync.", facts: ["llms.txt", "MCP", "OpenAPI"], Art: DocStar },
  { id: "embarko", head: "Puts it live.", sub: "From a finished build to a live web app on your own domain.", facts: ["Custom domains", "HTTPS", "Rollback"], Art: Embarko },
  { id: "gtwy", head: "Runs the AI agents.", sub: "Agents that know your business, use your tools and pick the right model.", facts: ["Model routing", "Knowledge", "Tools"], Art: GTWY },
];

export function ProductShowcase({ products }: { products: ShowcaseProduct[] }) {
  // Scenes play in the order the products are given.
  const scenes = products.map((p) => allScenes.find((x) => x.id === p.id)).filter((x): x is Scene => Boolean(x));
  const ref = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { enabled, playing } = useAutoplay(ref, 0.3);
  const [i, setI] = useState(0);
  const [run, setRun] = useState(0);
  const [hold, setHold] = useState(false);
  // Time already spent on the current scene, so holding and resuming carries on where it left off.
  const spent = useRef(0);

  useEffect(() => { if (playing) setRun((r) => r + 1); }, [playing]);
  useEffect(() => { spent.current = 0; }, [i, run]);

  const live = enabled && playing && !hold;
  useEffect(() => {
    if (!live) return;
    const start = performance.now();
    const id = setTimeout(() => setI((x) => (x + 1) % scenes.length), Math.max(0, DUR - spent.current));
    return () => { clearTimeout(id); spent.current += performance.now() - start; };
  }, [live, i, run]);

  // On narrow screens the tab bar scrolls sideways: keep the current tab in view without moving the page.
  useEffect(() => {
    const t = tabs.current[i], bar = t?.parentElement;
    if (t && bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: t.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2, behavior: "smooth" });
  }, [i]);

  const go = (n: number, focus = false) => {
    const next = (n + scenes.length) % scenes.length;
    setI(next); setRun((r) => r + 1);
    if (focus) tabs.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const k = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: scenes.length - 1 }[e.key];
    if (k === undefined) return;
    e.preventDefault(); go(k, true);
  };

  const s = scenes[i];
  const p = products.find((x) => x.id === s.id);
  const key = `${i}-${run}`;

  return (
    <div data-reveal>
      <div ref={ref} className={`pf${enabled ? " is-run" : ""}${enabled && !live ? " is-hold" : ""}`}>
        <div className="pf-tabs" role="tablist" aria-label="Walkover products" onKeyDown={onKey}>
          {scenes.map((x, n) => {
            const q = products.find((y) => y.id === x.id);
            if (!q) return null;
            return (
              <button key={x.id} ref={(el) => { tabs.current[n] = el; }} type="button" role="tab" id={`pf-tab-${x.id}`} aria-controls="pf-panel"
                aria-selected={n === i} tabIndex={n === i ? 0 : -1} onClick={() => go(n)} className={n === i ? "is-on" : undefined}>
                <ProductMark p={q} size="sm" />
                <span className="pf-tab-t"><b>{q.name}</b><small>{q.category}</small></span>
                <span className="pf-prog" aria-hidden="true"><i key={n === i ? key : "idle"} style={{ animationDuration: `${DUR}ms` }} /></span>
              </button>
            );
          })}
        </div>

        <div className="pf-stage" id="pf-panel" role="tabpanel" aria-labelledby={`pf-tab-${s.id}`}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)} onPointerLeave={() => setHold(false)}>
          <div className="pf-info" key={`i-${key}`}>
            {p && <ProductMark p={p} size="lg" />}
            <p className="pf-cat">{p?.category}</p>
            <h3 className="pf-head">{s.head}</h3>
            <p className="pf-sub">{s.sub}</p>
            <ul className="pf-facts">{s.facts.map((f) => <li key={f}>{f}</li>)}</ul>
            <Link className="link pf-more" href={`/technology#${s.id}`}>See how we use {p?.name} <span className="arrow" aria-hidden="true">→</span></Link>
          </div>
          <div className="pf-scene" aria-hidden="true">
            <div className="pf-fit" key={`a-${key}`}><s.Art /></div>
            <span className="pf-hold label">Paused</span>
          </div>
        </div>
      </div>
    </div>
  );
}
