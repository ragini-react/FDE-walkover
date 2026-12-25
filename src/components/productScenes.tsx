import type { ReactNode } from "react";
import { cue, type Cue } from "@/lib/cues";
import { Icon, type IconName } from "./Icon";

/**
 * The demo for each product in the Technology showcase. All of them read the same way: what goes
 * in on the left, the product in the middle, what comes out on the right. Several follow the same
 * order, #1042, from product to product. Times are seconds into the demo; its three steps start at
 * 0, STEP and 2 × STEP. The markup is the finished picture (see lib/cues).
 *
 * Keep them sparse: a pane has a title and two or three short lines, and nothing the caption or
 * the steps below already say.
 */
export const STEP = 4.8;
const S2 = STEP, S3 = STEP * 2;

export type Scene = {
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

function Pane({ icon, title, tag, children, out, className = "" }: { icon: IconName; title: string; tag?: ReactNode; children: ReactNode; /** When it comes out of the product. Without it, the pane is there from the start. */ out?: number; className?: string }) {
  return (
    <div className={`px-pane ${className}`} {...cue(out ? `arrive@${out}` : "in@0.2")}>
      <div className="px-bar">
        <span className="px-ico"><Icon name={icon} size={16} /></span>
        <b className="px-title">{title}</b>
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

const Say = ({ me, at, children }: { me?: boolean; at: number; children: ReactNode }) => (
  <p className={`px-say${me ? " is-me" : ""}`} {...cue(`in@${at}`)}>{children}</p>
);
const Dots = ({ at, secs }: { at: number; secs: number }) => <span className="px-dots px-ghost" {...cue(`during@${at}/${secs}`)}><i /><i /><i /></span>;
const Button = ({ at, children }: { at: number; children: ReactNode }) => <span className="px-btn" {...cue(`press@${at}`)}>{children}</span>;
const Pointer = ({ at, gone, className = "" }: { at: number; gone: number; className?: string }) => (
  <span className={`px-pointer px-ghost ${className}`} {...cue(`until@${gone}`)}><svg viewBox="0 0 20 20" {...cue(`point@${at}`)}><path d="M4 2.5v13l3.6-3.3 2.6 5.6 2.2-1-2.6-5.5h4.9z" /></svg></span>
);

/* The demos --------------------------------------------------------------- */
export const scenes: Record<string, Scene> = {
  msg91: {
    out: S2 + 0.1, back: S3 + 1.3,
    left: (
      <Pane icon="bolt" title="Your store">
        <ul className="px-list"><Row icon="rocket" title="Order #1042 shipped" at={0.8} /></ul>
        <Button at={3.1}>Send</Button>
        <Pointer at={2.1} gone={3.7} className="on-btn" />
      </Pane>
    ),
    right: (
      <Pane icon="phone" title="Asha’s phone" out={S2 + 0.1}>
        <ul className="px-list">
          <Row icon="chat" title="WhatsApp" at={S2 + 0.7} end={<Turn from="Sent" to="Read" at={S3 + 0.2} />} />
          <Row icon="doc" title="SMS" at={S2 + 1.3} end={<Turn from="Sent" to="Delivered" at={S3 + 0.4} />} />
          <Row icon="mail" title="Email" at={S2 + 1.9} end={<Turn from="Sent" to="Opened" at={S3 + 0.6} />} />
        </ul>
        <Say me at={S3 + 1.1}>Can I get it by 5?</Say>
      </Pane>
    ),
  },

  viasocket: {
    out: S2 + 0.1,
    left: (
      <Pane icon="grid" title="Your store">
        <ul className="px-list">
          <Row icon="doc" title="Order #1042" at={0.9} end={<span className="px-tag is-accent" {...cue("pop@2.7")}>New</span>} />
          <Row icon="coin" title="₹14,160 paid" at={1.7} />
        </ul>
      </Pane>
    ),
    right: (
      <Pane icon="repeat" title="Workflow" out={S2 + 0.1} tag={<Stages first="Ready" then="Running" last="Done" at={S2 + 0.3} done={S3 + 2.5} />}>
        <ol className="px-list is-chain">
          <Row icon="grid" title="Google Sheets" at={S2 + 0.6} end={<Tick at={S2 + 1.1} />} />
          <Row icon="users" title="Your CRM" at={S2 + 1.5} end={<Tick at={S2 + 2} />} />
          <Row icon="chat" title="WhatsApp" at={S2 + 2.4} end={
            <span className="px-turn">
              <span className="px-tag is-warn px-ghost" {...cue(`during@${S3 - 0.6}/1.3`)}>No answer</span>
              <span className="px-tag px-ghost" {...cue(`during@${S3 + 0.8}/1.1`)}>Trying again</span>
              <Tick at={S3 + 2} />
            </span>
          } />
        </ol>
      </Pane>
    ),
  },

  giddh: {
    out: S2 + 0.1,
    left: (
      <Pane icon="doc" title="Invoice #1042" tag={<Turn from="Unpaid" to="Paid" at={S3 + 2.3} />}>
        <dl className="px-sum">
          <div {...cue("in@0.8")}><dt>Office chairs × 4</dt><dd>₹12,000</dd></div>
          <div {...cue("in@1.6")}><dt>GST 18%</dt><dd>₹2,160</dd></div>
          <div className="is-total" {...cue("in@2.4")}><dt>Total</dt><dd>₹14,160</dd></div>
        </dl>
      </Pane>
    ),
    right: (
      <Pane icon="coin" title="Your books" out={S2 + 0.1}>
        <table className="px-ledger">
          <thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead>
          <tbody>
            <tr {...cue(`in@${S2 + 0.7}`)}><td>Asha Traders</td><td>14,160</td><td /></tr>
            <tr {...cue(`in@${S2 + 1.3}`)}><td>Sales</td><td /><td>12,000</td></tr>
            <tr {...cue(`in@${S2 + 1.9}`)}><td>GST to pay</td><td /><td>2,160</td></tr>
          </tbody>
        </table>
        <ul className="px-list"><Row className="is-lit" title="₹14,160 received" at={S3 + 0.4} end={<Turn from="New" to="Matched" at={S3 + 1.6} />} /></ul>
      </Pane>
    ),
  },

  gtwy: {
    out: S2 + 0.1, back: S3 + 1.5, view: [[S2 - 0.3, 1], [S3 + 1.6, 0]],
    left: (
      <Pane icon="chat" title="Customer chat">
        <div className="px-chat">
          <Say me at={0.9}>Can I move my delivery to Friday?</Say>
          <Dots at={2} secs={S3 + 0.2} />
          <Say at={S3 + 2.3}>Done. It now arrives on Friday.</Say>
        </div>
      </Pane>
    ),
    right: (
      <Pane icon="spark" title="Your agent" out={S2 + 0.1}>
        <ol className="px-list is-chain">
          <Row icon="spark" title="Picks an AI model" at={S2 + 0.6} end={<Tick at={S2 + 1.3} />} />
          <Row icon="doc" title="Reads your policy" at={S2 + 1.9} end={<Tick at={S2 + 2.8} />} />
          <Row icon="pen" title="Updates the order" at={S3 + 0.2} end={<Tick at={S3 + 1.2} />} />
        </ol>
      </Pane>
    ),
  },

  embarko: {
    out: S3 - 0.4, view: [[S3 - 0.4, 1]],
    left: (
      <Pane icon="spark" title="Your AI assistant">
        <Say me at={0.8}>Put our app online, team only.</Say>
        <ul className="px-list">
          <Row icon="users" title="Team sign-in" at={S2 + 0.3} end={<Tick at={S2 + 0.9} />} />
          <Row icon="grid" title="Saved data" at={S2 + 1.3} end={<Tick at={S2 + 1.9} />} />
          <Row icon="check" title="Secrets kept safe" at={S2 + 2.3} end={<Tick at={S2 + 2.9} />} />
        </ul>
      </Pane>
    ),
    right: (
      <div className="px-pane is-browser" {...cue(`arrive@${S3 - 0.3}`)}>
        <div className="px-bar"><span className="px-lights"><i /><i /><i /></span><span className="px-url"><span {...cue(`wipe@${S3 + 0.1}`)}>yourcompany.com</span></span><Turn from="Offline" to="Live" at={S3 + 0.3} /></div>
        <div className="px-body">
          <p className="px-app-h" {...cue(`in@${S3 + 0.8}`)}><b>Orders today</b><span className="px-faces"><i>A</i><i>R</i><i>S</i></span></p>
          <ul className="px-list">
            <Row title="Asha Traders" at={S3 + 1.2} end={<span className="px-tag is-ok">Shipped</span>} />
            <Row title="Mehta Stores" at={S3 + 1.6} end={<span className="px-tag is-accent">Packing</span>} />
          </ul>
        </div>
      </div>
    ),
  },

  "50agents": {
    out: S2 + 0.1,
    left: (
      <Pane icon="pen" title="Tell it how you work">
        <p className="px-code is-tall"><span {...cue("wipe@0.7/0.8")}>When an order PDF arrives,</span> <span {...cue("wipe@1.5/0.8")}>enter it in our accounts.</span> <span {...cue("wipe@2.3/0.8")}>Then reorder low stock.</span></p>
        <Button at={3.4}>Build it</Button>
      </Pane>
    ),
    right: (
      <Pane icon="users" title="Your crew" out={S2 + 0.1}>
        <ul className="px-list">
          <Row icon="bolt" title="Watches the inbox" at={S2 + 0.6} end={<Tick at={S2 + 1.2} />} />
          <Row icon="spark" title="Enters the order" at={S2 + 1.4} end={<Tick at={S2 + 2} />} />
          <Row icon="search" title="Reorders the stock" at={S2 + 2.2} end={<Tick at={S3 + 3.1} />} />
        </ul>
        <span className="px-turn is-wide" {...cue(`in@${S3 - 0.4}`)}>
          <span className="px-btn" {...cue(`press@${S3 + 1.9}`)}>Place order</span>
          <span className="px-btn is-ok" {...cue(`in@${S3 + 2.2}/0.4`)}><Icon name="check" size={13} />Order placed</span>
        </span>
        <Pointer at={S3 + 0.6} gone={S3 + 2.4} className="on-btn" />
      </Pane>
    ),
  },

  m91: {
    out: S2 - 0.1, back: S3 + 1.3, view: [[S2 - 0.3, 1], [S3 + 1.3, 0]],
    left: (
      <Pane icon="spark" title="Refund agent">
        <ul className="px-list">
          <Row title="Refund ₹1,200" at={0.8} end={<Tick at={1.3} />} />
          <Row className="is-warn" title="Refund ₹82,000" sub="Above its ₹50,000 limit" at={1.8} end={<Turn from="Stopped" to="Refunded" at={S3 + 2.4} />} also={["lift@2.4"]} />
        </ul>
      </Pane>
    ),
    right: (
      <div className="px-phone" {...cue("in@0.5", `shake@${S2 + 0.5}/3`, `shake@${S2 + 3.6}/1`)}>
        <p className="px-phone-h"><span>9:02</span><Stages first="Quiet" then="Ringing" last="Answered" at={S2 + 0.4} done={S3 + 1} tone="warn" /></p>
        <div className="px-alert" {...cue(`drop@${S2 + 0.4}`)}>
          <b>Approve a ₹82,000 refund?</b>
          <span className="px-pair"><span className="px-btn is-quiet">Reject</span><span className="px-btn is-ok" {...cue(`press@${S3 + 0.8}`)}>Approve</span></span>
          <Pointer at={S3 - 0.3} gone={S3 + 1.4} className="on-approve" />
        </div>
      </div>
    ),
  },

  mushrooms: {
    into: S3 + 0.7, out: S2 + 0.1, view: [[S2 - 0.3, 1], [S3 - 0.4, 0]],
    left: (
      <Pane icon="spark" title="Your AI app" tag={<span className="px-tag is-ok" {...cue("pop@2.7")}>Connected</span>}>
        <p className="px-code"><span {...cue("wipe@0.9/1.3")}>mushrooms.viasocket.com</span></p>
        <Say me at={S3 + 0.1}>Email today’s notes to the team.</Say>
        <Say at={S3 + 2.6}>Sent to 6 people.</Say>
      </Pane>
    ),
    right: (
      <Pane icon="grid" title="What AI may do" out={S2 + 0.1}>
        <ul className="px-list">
          <Row title="Read email" at={S2 + 0.5} end={<Toggle at={S2 + 1.2} />} />
          <Row title="Send email" at={S2 + 1.1} end={<Toggle at={S2 + 1.9} />} also={[`lift@${S3 + 1.4}`]} />
          <Row title="Delete email" at={S2 + 1.7} end={<Toggle />} />
        </ul>
      </Pane>
    ),
  },

  docstar: {
    into: S3 + 1, out: S2 + 0.1, view: [[S2 - 0.3, 1], [S3 - 0.4, 0], [S3 + 1.1, 1]],
    left: (
      <Pane icon="code" title="Your code">
        <ol className="px-lines">
          <li>get(<i>&quot;/orders/:id&quot;</i>)</li>
          <li className="is-new" {...cue(`open@${S3 + 0.4}`)}>&nbsp;&nbsp;query(<i>&quot;status&quot;</i>)</li>
          <li>post(<i>&quot;/orders&quot;</i>)</li>
          <li className="px-scan px-ghost" {...cue("sweep@0.9")} />
        </ol>
      </Pane>
    ),
    right: (
      <Pane icon="doc" title="Your docs" out={S2 + 0.1} tag={<Turn from="Draft" to="Live" at={S2 + 2.2} />}>
        <div className="px-doc">
          <p {...cue(`in@${S2 + 0.6}`)}><span className="px-tag is-ok">GET</span><b>Look up an order</b></p>
          <p className="is-new" {...cue(`open@${S3 + 2}`)}><code>status</code>Filter by status</p>
          <p {...cue(`in@${S2 + 1.3}`)}><span className="px-tag is-accent">POST</span><b>Create an order</b></p>
        </div>
        <p className="px-chips">{["For people", "For AI"].map((t, i) => <span key={t} className="px-tag" {...cue(`pop@${S2 + 2.6 + i * 0.3}`)}>{t}</span>)}</p>
      </Pane>
    ),
  },

  ekamula: {
    out: S3 + 1.2, view: [[S3 - 0.5, 1]],
    left: (
      <Pane icon="chat" title="Kabir, in ChatGPT">
        <Say me at={0.8}>Client wants their own domain.</Say>
        <ul className="px-list"><Row className="is-lit" icon="doc" title="Client deal" at={S2 + 0.6} end={<span className="px-tag is-accent" {...cue(`pop@${S2 + 1.8}`)}>Sales only</span>} /></ul>
      </Pane>
    ),
    right: (
      <Pane icon="chat" title="Priya, in Claude" out={S3 - 0.6}>
        <Say me at={S3 - 0.1}>What does the client need?</Say>
        <Say at={S3 + 2}>Their own domain. Kabir noted it.</Say>
      </Pane>
    ),
  },

  liliphant: {
    out: S2 + 0.1,
    left: (
      <Pane icon="phone" title="Client call">
        <span className="px-wave">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ height: `${Math.round(22 + 74 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)))}%` }} {...cue(`in@${(0.6 + i * 0.09).toFixed(2) as `${number}`}` as Cue)} />)}</span>
        <Say at={1.3}>Let’s launch on the 12th.</Say>
        <Say me at={2.7}>I’ll send the price list tomorrow.</Say>
      </Pane>
    ),
    right: (
      <Pane icon="doc" title="Meeting notes" out={S2 + 0.1}>
        <ul className="px-list">
          <Row icon="check" title="Launch on the 12th" at={S2 + 0.7} />
          <Row icon="mail" title="Send the price list" at={S2 + 1.8} end={<Turn from="Due" to="Done" at={S3 + 2.2} />} also={[`lift@${S3 + 1.1}`]} />
        </ul>
      </Pane>
    ),
  },
};

/** A switch. Without a time it stays off. */
function Toggle({ at }: { at?: number }) {
  return <span className={`px-toggle${at === undefined ? "" : " is-on"}`}>{at !== undefined && <span {...cue(`pop@${at}`)} />}<i /></span>;
}
