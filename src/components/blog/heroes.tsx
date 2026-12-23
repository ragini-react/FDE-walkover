import Image from "next/image";
import type { BlogPost, SceneId } from "@/content/blog";
import { draw, grow, m, pop, rise } from "./motion";
import { Scene } from "./Scene";
import { AgentsScene } from "./scenes/agents";
import { ContinuumScene } from "./scenes/continuum";
import { FaqScene } from "./scenes/faq";
import { OutreachScene } from "./scenes/outreach";
import { PartnersScene } from "./scenes/partners";
import { VoiceScene } from "./scenes/voice";
// Order matters: the scene styles refine rules in blog.css, so they must come after it.
import "./blog.css";
import "./visuals.css";
import "./scenes/scenes.css";

/**
 * Featured pictures for the project articles, drawn as SVG on an 800×500 stage.
 * The article hero crops the stage to 2:1 on wide screens, so keep everything between y 50 and y 450.
 * All names, dates and amounts are made up.
 * Newer projects keep their picture and their diagrams together in scenes/<project>.tsx.
 */
type Status = "ok" | "warn" | "err" | "off" | "hol";

/* HR: messages from a channel become marks on a month board ---------------- */
const team: [string, Status][] = [["Asha", "ok"], ["Dev", "ok"], ["Kiran", "warn"], ["Noor", "err"], ["Sam", "off"]];
const past: Status[][] = [
  ["ok", "ok", "ok", "hol", "ok", "ok", "ok"],
  ["ok", "warn", "ok", "hol", "ok", "ok", "ok"],
  ["ok", "ok", "ok", "hol", "warn", "ok", "ok"],
  ["ok", "ok", "err", "hol", "ok", "ok", "ok"],
  ["ok", "ok", "ok", "hol", "ok", "off", "off"],
];
const messages = [{ y: 122, time: "9:40", at: 5.2, bars: [96, 60] }, { y: 204, time: "10:15", at: 6.9, bars: [78, 104] }, { y: 326, time: "11:10", at: 9.4, bars: [104, 48] }];
const cx = (c: number) => 426 + c * 37, cy = (r: number) => 134 + r * 42;

function HrScene() {
  return (
    <>
      <rect className="sheet" x="52" y="66" width="236" height="368" rx="20" />
      <text className="t strong" x="76" y="102"># daily-updates</text>
      <g {...m({ o: 0 }, [8.2, { o: 1 }])}>
        <path className="dash" d="M76 304H264" /><text className="t small" x="76" y="296">Cut-off 10:30</text>
      </g>
      {messages.map((g, i) => (
        <g key={g.time} {...m({ o: 0, x: -26 }, [g.at, { o: 1, x: 0 }])}>
          <rect className="soft" x="68" y={g.y} width="204" height="70" rx="14" />
          <circle className={`av av-${i}`} cx="96" cy={g.y + 26} r="14" />
          <text className="t small" x="120" y={g.y + 32}>{g.time}</text>
          <rect className="bar" x="120" y={g.y + 43} width={g.bars[0]} height="6" rx="3" /><rect className="bar" x="120" y={g.y + 54} width={g.bars[1]} height="6" rx="3" />
        </g>
      ))}

      <rect className="sheet" x="320" y="66" width="428" height="368" rx="20" />
      <text className="t strong" x="344" y="102">This month</text>
      <g {...pop(14)}>
        <rect className="inkbox" x="614" y="80" width="110" height="34" rx="17" />
        <path className="inkline" d="M634 89v13m-5-5 5 5 5-5M628 106h12" /><text className="t onink" x="650" y="103">Report</text>
      </g>
      <rect className="today" x={cx(7) - 5} y="125" width="40" height="216" rx="12" {...m({ o: 0 }, [4.6, { o: 1 }])} />
      {team.map(([name, now], r) => (
        <g key={name}>
          <text className="t" x="344" y={cy(r) + 21}>{name}</text>
          {past[r].map((s, c) => <rect key={c} className={`cell is-${s}`} x={cx(c)} y={cy(r)} width="30" height="30" rx="8" {...pop(0.7 + c * 0.45 + r * 0.07)} />)}
          <rect className={`cell is-${now}`} x={cx(7)} y={cy(r)} width="30" height="30" rx="8" {...pop([6.8, 8.5, 11, 12, 12.5][r])} />
          {messages[r] && <circle className={`fly is-${now}`} cx={cx(7) + 15} cy={cy(r) + 15} r="8" style={{ opacity: 0 }}
            {...m({ o: 0, x: 96 - cx(7) - 15, y: messages[r].y + 26 - cy(r) - 15 }, [messages[r].at + 0.6, { o: 1 }, 0.2], [messages[r].at + 0.8, { x: 0, y: 0 }, 1, "io"], [messages[r].at + 1.8, { o: 0 }, 0.4])} />}
        </g>
      ))}
      {(["ok", "warn", "err", "off"] as const).map((s, i) => (
        <g key={s} {...rise(12.9 + i * 0.2, 8)}>
          <rect className={`cell is-${s}`} x={344 + [0, 108, 190, 296][i]} y="374" width="16" height="16" rx="5" />
          <text className="t small" x={368 + [0, 108, 190, 296][i]} y="388">{["On time", "Late", "Missed", "Leave"][i]}</text>
        </g>
      ))}
    </>
  );
}

/* ClickUp: a five-minute clock scans a list of tasks ------------------------ */
const tasks = [
  { title: "Launch page copy", flag: "Overdue", s: "err" }, { title: "Invoice export", flag: "No owner", s: "warn" },
  { title: "Update help docs", flag: "No due date", s: "warn" }, { title: "Partner contract", flag: "No priority", s: "warn" },
] as const;
const channels = [{ name: "Slack", d: "M-9-6a3 3 0 0 1 3-3H6a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H0l-5 4V4h-1a3 3 0 0 1-3-3z" }, { name: "Comment", d: "M5-9l4 4L-4 8h-5V3zM1-5l4 4" }, { name: "Email", d: "M-10-7h20V7h-20zM-10-6 0 2l10-8" }];
const spin = { transformBox: "view-box", transformOrigin: "188px 250px" } as const;
const tick = (deg: number, r0: number, r1: number) => {
  const a = (deg * Math.PI) / 180, p = (r: number) => `${(188 + r * Math.sin(a)).toFixed(1)} ${(250 - r * Math.cos(a)).toFixed(1)}`;
  return `M${p(r0)}L${p(r1)}`;
};
const arc = (from: number, to: number) => `M${(188 + 112 * Math.sin(from * Math.PI / 180)).toFixed(1)} ${(250 - 112 * Math.cos(from * Math.PI / 180)).toFixed(1)}A112 112 0 0 1 ${(188 + 112 * Math.sin(to * Math.PI / 180)).toFixed(1)} ${(250 - 112 * Math.cos(to * Math.PI / 180)).toFixed(1)}`;

function ClickUpScene() {
  return (
    <>
      {[1.9, 14.1].map((at) => <circle key={at} className="ping" cx="188" cy="250" r="112" style={{ opacity: 0 }} {...m({ o: 0, s: 0.95 }, [at, { o: 0.7 }, 0.15], [at + 0.15, { o: 0, s: 1.75 }, 1.7])} />)}
      <circle className="sheet" cx="188" cy="250" r="136" />
      <circle className="track" cx="188" cy="250" r="112" />
      <path className="sweep sc-draw" pathLength={1} d={arc(0, 30)} {...draw(0.7, 1.2)} />
      <path className="sweep sc-draw" pathLength={1} d={arc(30, 60)} {...draw(12.9, 1.2)} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} className="tick" d={tick(i * 30, 88, i % 3 ? 95 : 99)} />)}
      <g style={{ ...spin, transform: "rotate(60deg)" }} {...m({ r: 0 }, [0.7, { r: 30 }, 1.2, "io"], [12.9, { r: 60 }, 1.2, "io"])}>
        <circle className="knob" cx="188" cy="138" r="9" />
      </g>
      <text className="t huge" x="188" y="264" textAnchor="middle">5</text>
      <text className="t small" x="188" y="288" textAnchor="middle">minutes</text>

      {tasks.map((k, i) => {
        const y = 66 + i * 72, at = 3 + i * 1.05;
        return (
          <g key={k.title}>
            <rect className="sheet" x="374" y={y} width="374" height="60" rx="16" />
            <circle className="todo" cx="402" cy={y + 30} r="10" />
            <text className="t" x="424" y={y + 36}>{k.title}</text>
            <g {...m({ o: 0, x: 22 }, [at, { o: 1, x: 0 }])}>
              <rect className={`flag is-${k.s}`} x="612" y={y + 14} width="122" height="32" rx="16" />
              <text className={`t small on-${k.s}`} x="673" y={y + 35.5} textAnchor="middle">{k.flag}</text>
            </g>
          </g>
        );
      })}
      <rect className="scan" x="366" y="60" width="390" height="4" rx="2" style={{ opacity: 0 }} {...m({ o: 0, y: 0 }, [2.3, { o: 1 }, 0.4], [2.7, { y: 290 }, 4.2, "io"], [6.9, { o: 0 }, 0.5])} />

      <path className="wire sc-draw" pathLength={1} d="M420 404H702" {...draw(8, 3.6)} />
      {channels.map((c, i) => (
        <g key={c.name} transform={`translate(${374 + i * 128} 374)`}>
          <g {...rise(8 + i * 1.5, 18)}>
            <rect className="sheet" width="118" height="60" rx="16" />
            <path className="glyph" d={c.d} transform="translate(22 30)" /><text className="t small" x="38" y="36">{c.name}</text>
          </g>
        </g>
      ))}
    </>
  );
}

/* Ledger: two books slide together and every line finds its partner --------- */
const ours: [string, string][] = [["3101", "10,000"], ["3102", "20,000"], ["3103", "8,000"], ["3104", "24,500"], ["3105", "15,000"]];
const theirs: [string, string][] = [["3103", "8,000"], ["3101", "10,000"], ["3102", "18,000"], ["3104", "24,500"], ["3105", "13,500"]];
const pairs = [{ a: 0, b: 1, at: 2 }, { a: 2, b: 0, at: 3 }, { a: 3, b: 3, at: 4 }, { a: 1, b: 2, at: 5.8, why: "TDS 2,000" }, { a: 4, b: 4, at: 8.2, why: "Short 1,500" }];
const ry = (i: number) => 150 + i * 48;

function Book({ x, title, rows, total, from }: { x: number; title: string; rows: [string, string][]; total: string; from: number }) {
  return (
    <g {...m({ x: from, o: 0 }, [0.3, { x: 0, o: 1 }, 1.4])}>
      <rect className="sheet" x={x} y="66" width="260" height="368" rx="20" />
      <path className="rule" d={`M${x + 100} 124V386`} />
      <text className="t strong" x={x + 22} y="104">{title}</text>
      {rows.map(([id, amount], i) => (
        <g key={id}>
          <path className="rule" d={`M${x} ${ry(i) - 26}H${x + 260}`} />
          <text className="t mono" x={x + 22} y={ry(i) + 5}>{id}</text><text className="t num" x={x + 238} y={ry(i) + 5} textAnchor="end">{amount}</text>
        </g>
      ))}
      <path className="rule heavy" d={`M${x} 386H${x + 260}`} />
      <text className="t small" x={x + 22} y="416">Total</text><text className="t num strong" x={x + 238} y="416" textAnchor="end">{total}</text>
    </g>
  );
}

function LedgerScene() {
  return (
    <>
      <Book x={44} title="Our ledger" rows={ours} total="77,500" from={-60} />
      <Book x={496} title="Customer ledger" rows={theirs} total="74,000" from={60} />
      {pairs.map((p) => p.why && [[56, p.a], [508, p.b]].map(([x, r]) => <rect key={`${x}${p.a}`} className="mark" x={x} y={ry(r) - 20} width="236" height="40" rx="10" {...m({ o: 0 }, [p.at, { o: 1 }])} />))}
      {pairs.map((p) => (
        <path key={p.a} className={`sc-draw match${p.why ? " is-warn" : ""}`} pathLength={1} d={`M304 ${ry(p.a)}C370 ${ry(p.a)} 430 ${ry(p.b)} 496 ${ry(p.b)}`} {...draw(p.at, 1.2)} />
      ))}
      {pairs.map((p) => p.why ? (
        <g key={p.a} {...pop(p.at + 1)}>
          <rect className="tagbox" x="340" y={(ry(p.a) + ry(p.b)) / 2 - 18} width="120" height="36" rx="18" />
          <text className="t small on-warn" x="400" y={(ry(p.a) + ry(p.b)) / 2 + 6} textAnchor="middle">{p.why}</text>
        </g>
      ) : (
        <g key={p.a} {...pop(p.at + 1)}><circle className="okdot" cx="496" cy={ry(p.b)} r="12" /><path className="oktick" d={`M490.5 ${ry(p.b)}l4 4 7-8`} /></g>
      ))}
      <g {...m({ o: 0, y: 16 }, [11, { o: 1, y: 0 }])}>
        <rect className="inkbox" x="318" y="392" width="164" height="38" rx="19" /><text className="t onink" x="400" y="417" textAnchor="middle">3,500 explained</text>
      </g>
      <path className="under" d="M572 424H734" style={{ transformOrigin: "left" }} {...grow(10.4)} />
    </>
  );
}

const scenes: Record<SceneId, { dur: number; Art: () => React.JSX.Element }> = {
  hr: { dur: 19, Art: HrScene }, clickup: { dur: 19, Art: ClickUpScene }, ledger: { dur: 16, Art: LedgerScene },
  faq: { dur: 17, Art: FaqScene }, partners: { dur: 16, Art: PartnersScene }, outreach: { dur: 18, Art: OutreachScene },
  agents: { dur: 17, Art: AgentsScene }, voice: { dur: 16, Art: VoiceScene }, continuum: { dur: 16, Art: ContinuumScene },
};

/** A post's featured picture: its animated scene if it has one, otherwise its photo. Fills its parent. */
export function PostVisual({ post, sizes, priority, decorative }: { post: BlogPost; sizes: string; priority?: boolean; decorative?: boolean }) {
  if (!post.visual) return <Image src={post.image.src} alt={decorative ? "" : post.image.alt} fill sizes={sizes} priority={priority} />;
  const { dur, Art } = scenes[post.visual.scene];
  return (
    <Scene dur={dur} className={`sc-hero sc-${post.visual.scene}`}>
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": post.image.alt })}><Art /></svg>
    </Scene>
  );
}
