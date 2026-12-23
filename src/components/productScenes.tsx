import type { ReactNode } from "react";
import { cue, type Cue } from "@/lib/cues";
import { Icon, type IconName } from "./Icon";

/**
 * The demo for each product in the Technology showcase. All of them read the same way: what goes
 * in on the left, the product in the middle, what comes out on the right. Several follow the same
 * order, #1042, from product to product. Times are seconds into the demo; its three steps start at
 * 0, STEP and 2 × STEP. The markup is the finished picture (see lib/cues).
 */
export const STEP = 4.8;
const S2 = STEP, S3 = STEP * 2;

export type Scene = {
  /** What the product is doing, under its logo. */
  work: string;
  /** Extra moments on the wires: into the product, out of it, and back again. */
  into?: number; out?: number; back?: number;
  /**
   * On phones the two panes are taller than the stage, so the view follows the action: when it
   * moves (seconds) and where to (0 = what goes in, 1 = what comes out). By default, down at step two.
   */
  view?: [number, 0 | 1][];
  left: ReactNode;
  right: ReactNode;
};

/* Shared pieces ----------------------------------------------------------- */
const Tick = ({ at }: { at: number }) => <span className="px-tick" {...cue(`pop@${at}`)}><Icon name="check" size={11} /></span>;

function Pane({ icon, title, sub, tag, children, out, className = "" }: { icon: IconName; title: string; sub: string; tag?: ReactNode; children: ReactNode; /** When it comes out of the product. Without it, the pane is there from the start. */ out?: number; className?: string }) {
  return (
    <div className={`px-pane ${className}`} {...cue(out ? `arrive@${out}` : "in@0.2")}>
      <div className="px-bar">
        <span className="px-ico"><Icon name={icon} size={16} /></span>
        <span className="px-title"><b>{title}</b><small>{sub}</small></span>
        {tag}
      </div>
      <div className="px-body">{children}</div>
    </div>
  );
}

function Row({ icon, title, sub, end, at, className = "", also = [] }: { icon?: IconName; title: ReactNode; sub?: ReactNode; end?: ReactNode; at: number; className?: string; also?: Cue[] }) {
  return (
    <li className={`px-row ${className}`} {...cue(`in@${at}`, ...also)}>
      {icon && <span className="px-ico is-soft"><Icon name={icon} size={15} /></span>}
      <span className="px-row-t"><b>{title}</b>{sub && <small>{sub}</small>}</span>
      {end}
    </li>
  );
}

/** One label that turns into another: "Sent" → "Read". */
const Turn = ({ from, to, at, tone = "ok" }: { from: string; to: string; at: number; tone?: "ok" | "accent" }) => (
  <span className="px-turn">
    <span className="px-tag px-ghost" {...cue(`until@${at}`)}>{from}</span>
    <span className={`px-tag is-${tone}`} {...cue(`pop@${at + 0.1}`)}>{to}</span>
  </span>
);

/** A label that passes through a busy state: "Ready" → "Running" → "Done". */
const Stages = ({ first, then, last, at, done, tone = "accent" }: { first: string; then: string; last: string; at: number; done: number; tone?: "accent" | "warn" }) => (
  <span className="px-turn">
    <span className="px-tag px-ghost" {...cue(`until@${at}`)}>{first}</span>
    <span className={`px-tag is-${tone} px-ghost`} {...cue(`during@${at + 0.1}/${(done - at - 0.1).toFixed(2) as `${number}`}`)}>{then}</span>
    <span className="px-tag is-ok" {...cue(`pop@${done}`)}>{last}</span>
  </span>
);

const Say = ({ who, me, at, children }: { who?: string; me?: boolean; at: number; children: ReactNode }) => (
  <p className={`px-say${me ? " is-me" : ""}`} {...cue(`in@${at}`)}>{who && <small>{who}</small>}{children}</p>
);
const Dots = ({ at, secs }: { at: number; secs: number }) => <span className="px-dots px-ghost" {...cue(`during@${at}/${secs}`)}><i /><i /><i /></span>;
const Button = ({ at, children }: { at: number; children: ReactNode }) => <span className="px-btn" {...cue(`press@${at}`)}>{children}</span>;
const Pointer = ({ at, gone, className = "" }: { at: number; gone: number; className?: string }) => (
  <span className={`px-pointer px-ghost ${className}`} {...cue(`until@${gone}`)}><svg viewBox="0 0 20 20" {...cue(`point@${at}`)}><path d="M4 2.5v13l3.6-3.3 2.6 5.6 2.2-1-2.6-5.5h4.9z" /></svg></span>
);

/* The demos --------------------------------------------------------------- */
export const scenes: Record<string, Scene> = {
  msg91: {
    work: "Picks the channel, fills the template", out: S2 + 0.1, back: S3 + 1.3,
    left: (
      <Pane icon="bolt" title="Your store" sub="One call to MSG91">
        <ul className="px-list"><Row icon="rocket" title="Order #1042 shipped" sub="Asha Traders" at={0.8} /></ul>
        <p className="px-code" {...cue("in@1.6")}>Hi <mark>Asha</mark>, your order <mark>#1042</mark> is on its way.</p>
        <Button at={3.1}>Send</Button>
        <Pointer at={2.1} gone={3.7} className="on-btn" />
      </Pane>
    ),
    right: (
      <Pane icon="phone" title="Asha’s phone" sub="Same news, where Asha looks" out={S2 + 0.1}>
        <ul className="px-list">
          <Row icon="chat" title="WhatsApp" sub="Your order is on its way" at={S2 + 0.7} end={<Turn from="Sent" to="Read" at={S3 + 0.2} />} />
          <Row icon="doc" title="SMS" sub="Track it with this link" at={S2 + 1.3} end={<Turn from="Sent" to="Delivered" at={S3 + 0.4} />} />
          <Row icon="mail" title="Email" sub="Invoice attached" at={S2 + 1.9} end={<Turn from="Sent" to="Opened" at={S3 + 0.6} />} />
        </ul>
        <Say who="Asha replies on WhatsApp" at={S3 + 1.1}>Can I get it by 5?</Say>
        <Say who="Your team, in Hello" me at={S3 + 2.5}>Yes, it’s out for delivery now.</Say>
      </Pane>
    ),
  },

  viasocket: {
    work: "Runs each step in order", out: S2 + 0.1,
    left: (
      <Pane icon="grid" title="Your store" sub="Trigger: new order">
        <ul className="px-list">
          <Row icon="users" title="Asha Traders" sub="Customer" at={0.9} />
          <Row icon="doc" title="Order #1042" sub="2 items" at={1.4} />
          <Row icon="coin" title="₹14,160" sub="Paid online" at={1.9} end={<span className="px-tag is-accent" {...cue("pop@2.7")}>New order</span>} />
        </ul>
      </Pane>
    ),
    right: (
      <Pane icon="repeat" title="Workflow run" sub="Order to delivery" out={S2 + 0.1} tag={<Stages first="Ready" then="Running" last="Done" at={S2 + 0.3} done={S3 + 2.5} />}>
        <ol className="px-list is-chain">
          <Row icon="grid" title="Google Sheets" sub="Row added" at={S2 + 0.6} end={<Tick at={S2 + 1.1} />} />
          <Row icon="users" title="Your CRM" sub="Contact created" at={S2 + 1.5} end={<Tick at={S2 + 2} />} />
          <Row icon="chat" title="WhatsApp" sub="Confirmation to customer" at={S2 + 2.4} end={
            <span className="px-turn">
              <span className="px-tag is-warn px-ghost" {...cue(`during@${S3 - 0.6}/1.3`)}>No answer</span>
              <span className="px-tag px-ghost" {...cue(`during@${S3 + 0.8}/1.1`)}>Trying again</span>
              <Tick at={S3 + 2} />
            </span>
          } />
        </ol>
        <p className="px-done" {...cue(`in@${S3 + 2.5}`)}><Icon name="check" size={14} />All steps passed. Nobody copied a thing.</p>
      </Pane>
    ),
  },

  giddh: {
    work: "Works out GST, writes both sides", out: S2 + 0.1,
    left: (
      <Pane icon="doc" title="Invoice #1042" sub="Asha Traders" tag={<Turn from="Unpaid" to="Paid" at={S3 + 2.3} />}>
        <dl className="px-sum">
          <div {...cue("in@0.8")}><dt>Office chairs × 4</dt><dd>₹10,000</dd></div>
          <div {...cue("in@1.2")}><dt>Desk lamps × 2</dt><dd>₹2,000</dd></div>
          <div className="is-auto" {...cue("in@1.9")}><dt>GST 18% <i>worked out for you</i></dt><dd>₹2,160</dd></div>
          <div className="is-total" {...cue("in@2.4")}><dt>Total</dt><dd>₹14,160</dd></div>
        </dl>
        <p className="px-done" {...cue("in@3.1")}><Icon name="check" size={14} />E-invoice created</p>
      </Pane>
    ),
    right: (
      <Pane icon="coin" title="Your books" sub="Ledger, updated live" out={S2 + 0.1}>
        <table className="px-ledger">
          <thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead>
          <tbody>
            <tr {...cue(`in@${S2 + 0.7}`)}><td>Asha Traders</td><td>14,160</td><td /></tr>
            <tr {...cue(`in@${S2 + 1.3}`)}><td>Sales</td><td /><td>12,000</td></tr>
            <tr {...cue(`in@${S2 + 1.9}`)}><td>GST to pay</td><td /><td>2,160</td></tr>
          </tbody>
          <tfoot><tr {...cue(`in@${S2 + 2.7}`)}><td>In balance</td><td>14,160</td><td>14,160</td></tr></tfoot>
        </table>
        <ul className="px-list"><Row className="is-lit" icon="arrow" title="₹14,160 received" sub="From your bank feed" at={S3 + 0.4} end={<Turn from="New" to="Matched" at={S3 + 1.6} />} /></ul>
      </Pane>
    ),
  },

  gtwy: {
    work: "Thinks, looks it up, then acts", out: S2 + 0.1, back: S3 + 1.5, view: [[S2 - 0.3, 1], [S3 + 1.6, 0]],
    left: (
      <Pane icon="chat" title="Customer chat" sub="On your website" tag={<span className="px-tag is-ok">Online</span>}>
        <div className="px-chat">
          <Say me at={0.9}>Can I move my delivery to Friday?</Say>
          <Dots at={2} secs={S3 + 0.2} />
          <Say who="Your agent" at={S3 + 2.3}>Done. Order #1042 now arrives on Friday. I’ve sent you a confirmation.</Say>
        </div>
      </Pane>
    ),
    right: (
      <Pane icon="spark" title="Delivery agent" sub="What it is doing" out={S2 + 0.1}>
        <ol className="px-list is-chain">
          <Row icon="spark" title="Picks an AI model" sub="Suited to a short request" at={S2 + 0.5} end={<Tick at={S2 + 1.1} />} />
          <Row icon="doc" title="Reads your delivery policy" sub="Changes allowed until dispatch" at={S2 + 1.6} end={<Tick at={S2 + 2.3} />} />
          <Row icon="pen" title="Updates order #1042" sub="Thursday → Friday" at={S3 + 0.1} end={<Tick at={S3 + 0.8} />} />
          <Row icon="chat" title="Sends the confirmation" sub="On WhatsApp" at={S3 + 1} end={<Tick at={S3 + 1.6} />} />
        </ol>
      </Pane>
    ),
  },

  embarko: {
    work: "Hosts it and keeps it running", out: S3 - 0.4, view: [[S3 - 0.4, 1]],
    left: (
      <Pane icon="spark" title="Your AI assistant" sub="Embarko connected">
        <Say me at={0.8}>Put our orders app online, team only.</Say>
        <ul className="px-list is-tight">
          <Row icon="users" title="Team sign-in" at={S2 + 0.3} end={<Tick at={S2 + 0.8} />} />
          <Row icon="grid" title="Saved data and files" at={S2 + 1.1} end={<Tick at={S2 + 1.6} />} />
          <Row icon="check" title="Secrets, kept out of the code" at={S2 + 1.9} end={<Tick at={S2 + 2.4} />} />
          <Row icon="repeat" title="Daily report at 9:00" at={S2 + 2.7} end={<Tick at={S2 + 3.2} />} />
        </ul>
      </Pane>
    ),
    right: (
      <div className="px-pane is-browser" {...cue(`arrive@${S3 - 0.3}`)}>
        <div className="px-bar"><span className="px-lights"><i /><i /><i /></span><span className="px-url"><span {...cue(`wipe@${S3 + 0.1}`)}>orders.yourcompany.com</span></span><Turn from="Offline" to="Live" at={S3 + 0.3} /></div>
        <div className="px-body">
          <p className="px-app-h" {...cue(`in@${S3 + 0.8}`)}><b>Orders today</b><span className="px-faces"><i>A</i><i>R</i><i>S</i></span></p>
          <ul className="px-list">
            <Row title="#1042 Asha Traders" sub="₹14,160" at={S3 + 1.1} end={<span className="px-tag is-ok">Shipped</span>} />
            <Row title="#1043 Mehta Stores" sub="₹8,400" at={S3 + 1.4} end={<span className="px-tag is-accent">Packing</span>} />
            <Row title="#1044 Rao & Sons" sub="₹21,900" at={S3 + 1.7} end={<span className="px-tag">New</span>} />
          </ul>
          <p className="px-done" {...cue(`in@${S3 + 2.5}`)}><Icon name="users" size={14} />Only your team can open it</p>
        </div>
      </div>
    ),
  },

  "50agents": {
    work: "Turns your words into a working crew", out: S2 + 0.1,
    left: (
      <Pane icon="pen" title="Tell it how you work" sub="In plain words">
        <p className="px-code is-tall"><span {...cue("wipe@0.7/0.8")}>When an order PDF arrives,</span> <span {...cue("wipe@1.5/0.8")}>enter it in our accounts.</span> <span {...cue("wipe@2.3/0.8")}>Then reorder low stock.</span></p>
        <Button at={3.4}>Build it</Button>
      </Pane>
    ),
    right: (
      <Pane icon="users" title="Your crew" sub="Built for this job" out={S2 + 0.1}>
        <ul className="px-list is-tight">
          <Row icon="bolt" title="Automation" sub="Watches the inbox" at={S2 + 0.6} end={<Tick at={S2 + 1.2} />} />
          <Row icon="spark" title="AI agent" sub="Reads the PDF, enters the order" at={S2 + 1.4} end={<Tick at={S2 + 2} />} />
          <Row icon="search" title="Browser agent" sub="Orders from the supplier’s site" at={S2 + 2.2} end={<Tick at={S3 + 3.1} />} />
        </ul>
        <div className="px-mini" {...cue(`in@${S3 - 0.4}`)}>
          <span className="px-url">supplier.example/cart</span>
          <p><b>Oat milk, case of 12</b><span className="px-qty" {...cue(`lift@${S3 + 0.9}`)}>3 cases</span></p>
          <span className="px-turn is-wide">
            <span className="px-btn" {...cue(`press@${S3 + 1.9}`)}>Place order</span>
            <span className="px-btn is-ok" {...cue(`in@${S3 + 2.2}/0.4`)}><Icon name="check" size={13} />Order placed</span>
          </span>
          <Pointer at={S3 + 0.6} gone={S3 + 2.4} className="on-btn" />
        </div>
      </Pane>
    ),
  },

  m91: {
    work: "Finds the right person", out: S2 - 0.1, back: S3 + 1.3, view: [[S2 - 0.3, 1], [S3 + 1.3, 0]],
    left: (
      <Pane icon="spark" title="Refund agent" sub="Working on its own" tag={<Turn from="Waiting" to="Resumed" at={S3 + 2} />}>
        <ul className="px-list">
          <Row title="Refund ₹1,200 to Mehta Stores" sub="Within its limit" at={0.8} end={<Tick at={1.3} />} />
          <Row className="is-warn" title="Refund ₹82,000 to Rao & Sons" sub="Above its ₹50,000 limit" at={1.8} end={<Turn from="Stopped" to="Refunded" at={S3 + 2.4} />} also={["lift@2.4"]} />
        </ul>
        <p className="px-done" {...cue(`in@${S3 + 3}`)}><Icon name="check" size={14} />Approved by Priya, 9:02 am</p>
      </Pane>
    ),
    right: (
      <div className="px-phone" {...cue("in@0.5", `shake@${S2 + 0.5}/3`, `shake@${S2 + 3.6}/1`)}>
        <p className="px-phone-h"><span>9:02</span><Stages first="Quiet" then="Ringing" last="Answered" at={S2 + 0.4} done={S3 + 1} tone="warn" /></p>
        <div className="px-alert" {...cue(`drop@${S2 + 0.4}`)}>
          <small>M91 · Needs a decision</small>
          <b>Approve a ₹82,000 refund?</b>
          <p>Above the agent’s ₹50,000 limit. The customer has waited two days.</p>
          <span className="px-pair"><span className="px-btn is-quiet">Reject</span><span className="px-btn is-ok" {...cue(`press@${S3 + 0.8}`)}>Approve</span></span>
          <Pointer at={S3 - 0.3} gone={S3 + 1.4} className="on-approve" />
        </div>
        <p className="px-phone-f" {...cue(`in@${S2 + 2.4}`)}><Icon name="phone" size={14} />No answer? It rings again, then calls.</p>
      </div>
    ),
  },

  mushrooms: {
    work: "Checks every action first", into: S3 + 0.7, out: S2 + 0.1, view: [[S2 - 0.3, 1], [S3 - 0.4, 0]],
    left: (
      <Pane icon="spark" title="Claude, ChatGPT or Cursor" sub="The AI you already use">
        <p className="px-code"><small>Your one link</small><span {...cue("wipe@0.9/1.3")}>mushrooms.viasocket.com/mcp/…</span></p>
        <p className="px-done" {...cue("in@2.7")}><Icon name="link" size={14} />Connected</p>
        <Say me at={S3 + 0.1}>Email today’s notes to the team.</Say>
        <Say at={S3 + 2.6}>Sent to 6 people from your Gmail.</Say>
      </Pane>
    ),
    right: (
      <Pane icon="grid" title="What AI may do" sub="You decide, action by action" out={S2 + 0.1}>
        <ul className="px-list is-tight">
          <Row title="Gmail" sub="Read email" at={S2 + 0.4} end={<Toggle at={S2 + 1} />} />
          <Row title="Gmail" sub="Send email" at={S2 + 0.9} end={<Toggle at={S2 + 1.5} />} also={[`lift@${S3 + 1.4}`]} />
          <Row title="Gmail" sub="Delete email" at={S2 + 1.4} end={<Toggle />} />
          <Row title="Slack" sub="Post a message" at={S2 + 1.9} end={<Toggle at={S2 + 2.5} />} />
        </ul>
        <p className="px-done" {...cue(`in@${S3 + 2.1}`)}><Icon name="check" size={14} />Logged: 1 email sent, 9:02 am</p>
      </Pane>
    ),
  },

  docstar: {
    work: "Turns code into clear docs", into: S3 + 1, out: S2 + 0.1, view: [[S2 - 0.3, 1], [S3 - 0.4, 0], [S3 + 1.1, 1]],
    left: (
      <Pane icon="code" title="orders.ts" sub="Your code" className="is-code">
        <ol className="px-lines">
          <li>get(<i>&quot;/orders/:id&quot;</i>)</li>
          <li>&nbsp;&nbsp;needs sign-in</li>
          <li className="is-new" {...cue(`open@${S3 + 0.4}`)}>&nbsp;&nbsp;query(<i>&quot;status&quot;</i>)</li>
          <li>post(<i>&quot;/orders&quot;</i>)</li>
          <li>&nbsp;&nbsp;needs sign-in</li>
          <li className="px-scan px-ghost" {...cue("sweep@0.9")} />
        </ol>
        <p className="px-done" {...cue("in@3.2")}><Icon name="search" size={14} />2 routes found</p>
      </Pane>
    ),
    right: (
      <Pane icon="doc" title="docs.yourcompany.com" sub="Your documentation" out={S2 + 0.1} tag={<Turn from="Draft" to="Live" at={S2 + 2.2} />}>
        <div className="px-doc">
          <p {...cue(`in@${S2 + 0.6}`)}><span className="px-tag is-ok">GET</span><b>Look up an order</b></p>
          <ul>
            <li {...cue(`in@${S2 + 1}`)}><code>id</code>The order number. Required.</li>
            <li className="is-new" {...cue(`open@${S3 + 2}`)}><code>status</code>Filter by status. Optional.</li>
          </ul>
          <p {...cue(`in@${S2 + 1.5}`)}><span className="px-tag is-accent">POST</span><b>Create an order</b></p>
        </div>
        <p className="px-chips">{["For people", "For AI (llms.txt)", "MCP server", "OpenAPI"].map((t, i) => <span key={t} className="px-tag" {...cue(`pop@${S2 + 2.4 + i * 0.25}`)}>{t}</span>)}</p>
        <p className="px-done" {...cue(`in@${S3 + 2.7}`)}><Icon name="check" size={14} />Change spotted, fix approved</p>
      </Pane>
    ),
  },

  ekamula: {
    work: "Files the note, checks who asks", out: S3 + 1.2, view: [[S3 - 0.5, 1]],
    left: (
      <Pane icon="chat" title="Kabir, in ChatGPT" sub="Tuesday">
        <Say me at={0.8}>The client wants their own domain before they sign.</Say>
        <Say at={S2 + 2.7}>Noted, and saved for the Sales team.</Say>
        <ul className="px-list"><Row className="is-lit" icon="doc" title="Sales › Client deal" sub="Client needs own domain" at={S2 + 0.5} end={<span className="px-tag is-accent" {...cue(`pop@${S2 + 1.5}`)}>Sales only</span>} /></ul>
      </Pane>
    ),
    right: (
      <Pane icon="chat" title="Priya, in Claude" sub="Friday" out={S3 - 0.6}>
        <Say me at={S3 - 0.1}>What does the client need before signing?</Say>
        <Say who="From shared memory" at={S3 + 2}>Their own domain. Kabir noted it on Tuesday.</Say>
        <ul className="px-list"><Row icon="users" title="Arjun, not in Sales" sub="Has to ask for access" at={S3 + 3} end={<span className="px-tag is-warn">Locked</span>} /></ul>
      </Pane>
    ),
  },

  liliphant: {
    work: "Listens and takes notes", out: S2 + 0.1,
    left: (
      <Pane icon="phone" title="Client call" sub="3 people and Liliphant" tag={<span className="px-tag is-ok">Live</span>}>
        <span className="px-wave">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ height: `${Math.round(22 + 74 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)))}%` }} {...cue(`in@${(0.6 + i * 0.09).toFixed(2) as `${number}`}` as Cue)} />)}</span>
        <Say who="Neha" at={1.1}>Let’s launch on the 12th.</Say>
        <Say who="Dev" at={2.1}>I’ll need the price list first.</Say>
        <Say who="You" me at={3.1}>I’ll send it tomorrow.</Say>
      </Pane>
    ),
    right: (
      <Pane icon="doc" title="Meeting notes" sub="Written for you" out={S2 + 0.1}>
        <ul className="px-list">
          <Row icon="check" title="Launch on the 12th" sub="Decision" at={S2 + 0.7} />
          <Row icon="doc" title="Dev needs the price list" sub="Note" at={S2 + 1.5} />
        </ul>
        <p className="px-app-h" {...cue(`in@${S3 + 0.1}`)}><b>Waiting on you</b></p>
        <ul className="px-list"><Row className="is-lit" icon="mail" title="Send the price list" sub="Promised to Dev, due tomorrow" at={S3 + 0.5} end={<Turn from="Due" to="Done" at={S3 + 2.6} />} also={[`lift@${S3 + 1.3}`]} /></ul>
      </Pane>
    ),
  },
};

/** A switch. Without a time it stays off. */
function Toggle({ at }: { at?: number }) {
  return <span className={`px-toggle${at === undefined ? "" : " is-on"}`}>{at !== undefined && <span {...cue(`pop@${at}`)} />}<i /></span>;
}
