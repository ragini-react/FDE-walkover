import { Icon, type IconName } from "../../Icon";
import { Chip, type ChipStatus } from "../Chip";
import { draw, m, pop, rise } from "../motion";

/* LinkedIn outreach. Idea: an 18-day path that ends early when somebody replies. */
const glyphs = {
  connect: "M-4-3a5 5 0 1 1 0-.01M-13 11a9 9 0 0 1 18 0M9-6v10M4-1h10",
  message: "M-12-7a3 3 0 0 1 3-3H9a3 3 0 0 1 3 3V3a3 3 0 0 1-3 3H0l-6 5V6h-3a3 3 0 0 1-3-3z",
  email: "M-12-8h24V8h-24zM-12-7 0 2l12-9",
};
/** Position of a day on the path: three rows of six, turning at each end. */
const day = (d: number) => { const r = Math.floor((d - 1) / 6), c = (d - 1) % 6; return { x: r === 1 ? 670 - c * 108 : 130 + c * 108, y: 132 + r * 118 }; };
const stops: { d: number; g: keyof typeof glyphs; label: string; at?: number }[] = [
  { d: 1, g: "connect", label: "Connect", at: 0.5 }, { d: 4, g: "message", label: "Message", at: 3.7 }, { d: 8, g: "email", label: "Email", at: 7.6 }, { d: 16, g: "message", label: "Message" }, { d: 18, g: "email", label: "Email" },
];
const REPLY = 11;

export function OutreachScene() {
  const big = new Set([...stops.map((s) => s.d), REPLY]);
  const reply = day(REPLY);
  return (
    <>
      <path className="h-road" d="M130 132H670a59 59 0 0 1 0 118H130a59 59 0 0 0 0 118H670" />
      <path className="h-walked sc-draw" pathLength={1} d="M130 132H670a59 59 0 0 1 0 118H238" {...m({ draw: 0 }, [2, { draw: 0.28 }, 1.7, "io"], [5.2, { draw: 0.717 }, 2.4, "io"], [9.2, { draw: 1 }, 1.6, "io"])} />
      {Array.from({ length: 18 }, (_, i) => i + 1).filter((d) => !big.has(d)).map((d) => { const p = day(d); return <g key={d}><circle className={d < REPLY ? "h-day" : "h-day is-off"} cx={p.x} cy={p.y} r="13" /><text className="h-dayn" x={p.x} y={p.y + 4.5} textAnchor="middle">{d}</text></g>; })}
      {stops.map((s) => {
        const p = day(s.d);
        return (
          <g key={s.d} transform={`translate(${p.x} ${p.y})`}>
            {s.at ? <circle className="h-day is-off" r="13" /> : <circle className="h-stop is-off" r="28" />}
            <g {...(s.at ? pop(s.at) : m({ o: 1 }, [12.6, { o: 0.5 }]))} style={s.at ? undefined : { opacity: 0.5 }}>
              {s.at && <circle className="h-stop" r="28" />}<path className="glyph" d={glyphs[s.g]} />
              <text className="t small" y="49" textAnchor="middle">{s.label}</text>
            </g>
            <text className="h-dayn" y="-37" textAnchor="middle">Day {s.d}</text>
          </g>
        );
      })}
      <g transform={`translate(${reply.x} ${reply.y})`}>
        <circle className="h-day is-off" r="13" />
        <circle className="h-ping" r="30" style={{ opacity: 0 }} {...m({ o: 0, s: 0.9 }, [11, { o: 0.8 }, 0.15], [11.15, { o: 0, s: 2 }, 1.5])} />
        <g {...pop(10.8)}><circle className="inkbox" r="30" /><path className="inkline" d={glyphs.message} /></g>
        <text className="h-dayn" y="-39" textAnchor="middle">Day {REPLY}</text>
        <g {...m({ o: 0, y: -14 }, [11.7, { o: 1, y: 0 }])}><rect className="inkbox" x="-76" y="42" width="152" height="36" rx="18" /><text className="t onink" y="65.5" textAnchor="middle">They replied</text></g>
      </g>
    </>
  );
}

const plan: Record<number, { icon: IconName; label: string }> = { 1: { icon: "users", label: "Connection request" }, 4: { icon: "chat", label: "Private message" }, 8: { icon: "mail", label: "Email" }, 13: { icon: "chat", label: "Private message" }, 18: { icon: "mail", label: "Email" } };
export function LnTimeline() {
  return (
    <div className="ln-time">
      <ol>
        {Array.from({ length: 18 }, (_, i) => i + 1).map((d) => (
          <li key={d} data-on={plan[d] ? "" : undefined}>
            <span className="num">{d}</span>
            {plan[d] ? <i {...pop(0.5 + d * 0.5)}><Icon name={plan[d].icon} size={18} /><span className="sr-only">{plan[d].label}</span></i> : <b aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <ul className="ln-key">{([["users", "Connection request"], ["chat", "Private message"], ["mail", "Email"]] as const).map(([icon, t]) => <li key={t}><Icon name={icon} size={17} />{t}</li>)}<li><b aria-hidden="true" />Quiet day</li></ul>
    </div>
  );
}

export function LnChannels() {
  return (
    <div className="ln-hub">
      <div className="ln-side"><span className="label">LinkedIn</span>{["Connection request", "Private message"].map((t, i) => <p key={t} {...m({ o: 0, x: -24 }, [0.5 + i * 1.2, { o: 1, x: 0 }])}><Icon name={i ? "chat" : "users"} size={18} />{t}</p>)}</div>
      <i className="ln-wire" aria-hidden="true" {...m({ sx: 0 }, [3, { sx: 1 }, 1, "io"])} />
      <div className="ln-core" {...rise(3.8)}><strong>Shared state</strong><span>What was sent</span><span>Who replied</span><span>Who opted out</span></div>
      <i className="ln-wire" aria-hidden="true" {...m({ sx: 0 }, [5.6, { sx: 1 }, 1, "io"])} />
      <div className="ln-side"><span className="label">Email</span>{["Longer explanation", "Follow-up"].map((t, i) => <p key={t} {...m({ o: 0, x: 24 }, [6.6 + i * 1.2, { o: 1, x: 0 }])}><Icon name="mail" size={18} />{t}</p>)}</div>
    </div>
  );
}

const branches: { s: ChipStatus; when: string; then: string; text: string }[] = [
  { s: "off", when: "No response", then: "Continue", text: "The next planned step goes ahead." },
  { s: "ok", when: "They replied", then: "Stop or pause", text: "A person reads it and answers." },
  { s: "err", when: "They opted out", then: "End contact", text: "The request is recorded and respected." },
];
export function LnReply() {
  return (
    <div className="ln-tree">
      <p className="ln-root" {...rise(0.4)}><strong>Has this person responded?</strong></p>
      <ul>
        {branches.map((b, i) => (
          <li key={b.when}>
            <i aria-hidden="true" {...m({ s: 0 }, [1.6 + i * 3, { s: 1 }, 0.9, "io"])} />
            <div {...rise(2.4 + i * 3)}><Chip s={b.s}>{b.when}</Chip><strong>{b.then}</strong><span>{b.text}</span></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const rows: [string, string, string, ChipStatus][] = [["Meera", "Email, day\u00a08", "In progress", "off"], ["Tomás", "Message, day\u00a04", "Replied", "ok"], ["Aiko", "Request, day\u00a01", "In progress", "off"], ["Jonas", "Email, day\u00a08", "Opted out", "err"]];
export function LnSheet() {
  return (
    <div className="xl">
      <div className="xl-bar"><i aria-hidden="true" /><strong>Outreach log</strong></div>
      <table>
        <thead><tr><td aria-hidden="true">1</td><th scope="col">Prospect</th><th scope="col">Last step</th><th scope="col">Status</th></tr></thead>
        <tbody>{rows.map(([who, step, status, s], i) => (
          <tr key={who}><td aria-hidden="true">{i + 2}</td><th scope="row"><span {...m({ o: 0 }, [0.5 + i * 0.5, { o: 1 }])}>{who}</span></th><td><span {...m({ o: 0, x: -14 }, [2.8 + i * 1.8, { o: 1, x: 0 }])}>{step}</span></td><td><Chip s={s} {...m({ o: 0, x: -14 }, [3.6 + i * 1.8, { o: 1, x: 0 }])}>{status}</Chip></td></tr>
        ))}</tbody>
      </table>
    </div>
  );
}
