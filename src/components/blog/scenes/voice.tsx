import { Icon, type IconName } from "../../Icon";
import { draw, grow, m, pop, rise } from "../motion";

/* Alexa and viaSocket. Idea: sound turning into a value in a cell. */
const wave = [14, 34, 58, 30, 76, 46, 92, 38, 64, 26, 44, 16];
const values = ["3,200", "4,750", "2,900"];

export function VoiceScene() {
  return (
    <>
      {[2, 2.7].map((at) => <circle key={at} className="h-ping" cx="152" cy="276" r="92" style={{ opacity: 0 }} {...m({ o: 0, s: 0.95 }, [at, { o: 0.6 }, 0.15], [at + 0.15, { o: 0, s: 1.45 }, 1.6])} />)}
      <circle className="h-speaker" cx="152" cy="276" r="92" />
      {[-2, -1, 0, 1, 2].flatMap((r) => [-3, -2, -1, 0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} className="h-mesh" cx={152 + c * 19 + (r % 2 ? 9.5 : 0)} cy={262 + r * 17} r="2.6" />)).filter((e) => Math.hypot(Number(e.props.cx) - 152, Number(e.props.cy) - 276) < 74)}
      <path className="h-glow" d="M84 322A92 92 0 0 0 220 322" {...m({ o: 0.25 }, [1.8, { o: 1 }, 0.4], [5, { o: 0.25 }], [12.2, { o: 1 }, 0.4])} />
      <g {...m({ o: 0, y: 12 }, [0.4, { o: 1, y: 0 }])}>
        <path className="inkbox" d="M70 72H290a22 22 0 0 1 22 22v8a22 22 0 0 1-22 22H176l-16 20-2-20H70a22 22 0 0 1-22-22v-8a22 22 0 0 1 22-22z" />
        <text className="t onink" x="180" y="103.5" textAnchor="middle">“Add 5000 to my sheet”</text>
      </g>
      {wave.map((h, i) => <rect key={i} className="h-wave" x={262 + i * 10} y={276 - h / 2} width="4.5" height={h} rx="2.2" {...m({ o: 0, s: 0.1 }, [2.2 + i * 0.16, { o: 1, s: 1 }, 0.5], [3.4 + i * 0.16, { s: 0.55 }, 0.6], [4.2 + i * 0.16, { s: 1 }, 0.6])} />)}

      <path className="h-line sc-draw" pathLength={1} d="M386 276H408" {...draw(4.8, 0.5)} />
      <g {...pop(5.3)}><circle className="sheet" cx="450" cy="276" r="42" /><path className="h-chain" transform="translate(428 254) scale(2.2)" d="M8.5 11.5l3-3M10 6l1.2-1.2a3 3 0 0 1 4.2 4.2L14 10.2M6 9.8l-1.2 1.2a3 3 0 0 0 4.2 4.2L10 14" /></g>
      <text className="t small" x="450" y="342" textAnchor="middle" {...rise(5.6, 6)}>viaSocket</text>
      <path className="h-line sc-draw" pathLength={1} d="M492 276C530 276 508 335 548 335" {...draw(6.8, 1)} />

      <rect className="sheet" x="548" y="66" width="200" height="368" rx="18" />
      <path className="h-tab" d="M548 84a18 18 0 0 1 18-18H730a18 18 0 0 1 18 18V104H548z" /><text className="t small strong h-ontab" x="568" y="91">Google Sheet</text>
      <path className="rule" d="M590 104V434M548 146H748M548 200H748M548 254H748M548 308H748M548 362H748" />
      {[1, 2, 3, 4, 5, 6].map((n) => <text key={n} className="h-dayn" x="569" y={n === 1 ? 130 : 178 + (n - 2) * 54} textAnchor="middle">{n}</text>)}
      <text className="t small strong" x="608" y="131">Amount</text>
      {values.map((v, i) => <text key={v} className="t num" x="728" y={179 + i * 54} textAnchor="end">{v}</text>)}
      <rect className="h-cell" x="590" y="308" width="158" height="54" {...m({ o: 0 }, [7.8, { o: 1 }, 0.4])} />
      <text className="t num strong" x="728" y="341" textAnchor="end" {...m({ o: 0, x: -90 }, [8, { o: 1, x: 0 }])}>5,000</text>

      <g {...rise(10, 12)}><rect className="tagbox" x="376" y="372" width="148" height="36" rx="18" /><text className="t small on-warn" x="450" y="395.5" textAnchor="middle">35–60 seconds</text></g>
      <g><rect className="soft" x="404" y="80" width="92" height="34" rx="17" /><text className="t small" x="450" y="102.5" textAnchor="middle">Demo</text></g>
    </>
  );
}

const nodes: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "You", text: "Say the command" }, { icon: "chat", title: "Alexa", text: "Hears it and passes it on" }, { icon: "link", title: "viaSocket", text: "Runs the action" }, { icon: "grid", title: "App", text: "Is updated" },
];
export function VxFlow() {
  return (
    <div className="vx-loop">
      <ol>
        {nodes.map((n, i) => (
          <li key={n.title}>
            {i > 0 && <i aria-hidden="true" {...m({ s: 0 }, [0.2 + i * 2, { s: 1 }, 0.9, "io"])} />}
            <span className="dg-ico" {...pop(0.6 + i * 2)}><Icon name={n.icon} /></span>
            <div {...rise(0.8 + i * 2, 8)}><strong>{n.title}</strong><span>{n.text}</span></div>
          </li>
        ))}
      </ol>
      <p {...rise(9)}><b aria-hidden="true"><Icon name="arrow" size={16} /></b><span>A response comes back, sometimes as a later message.</span></p>
    </div>
  );
}

const entries: [string, string][] = [["Monday", "3,200"], ["Tuesday", "4,750"], ["Wednesday", "2,900"]];
export function VxSheet() {
  return (
    <div className="vx-sheet">
      <p className="vx-say" {...rise(0.4)}>“Alexa, add <mark>5000</mark> to my sheet.”</p>
      <i className="vx-drop" aria-hidden="true" {...m({ s: 0 }, [2.4, { s: 1 }, 1.1, "io"])} />
      <div className="xl">
        <div className="xl-bar"><i aria-hidden="true" /><strong>Daily total</strong></div>
        <table>
          <thead><tr><td aria-hidden="true">1</td><th scope="col">Entry</th><th scope="col">Amount</th></tr></thead>
          <tbody>
            {entries.map(([d, v], i) => <tr key={d}><td aria-hidden="true">{i + 2}</td><th scope="row">{d}</th><td>{v}</td></tr>)}
            <tr data-new><td aria-hidden="true">5</td><th scope="row"><span {...m({ o: 0 }, [4.2, { o: 1 }])}>By voice</span></th><td><span {...m({ o: 0, y: -46 }, [3.6, { o: 1, y: 0 }, 1])}>5,000</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function VxTime() {
  return (
    <div className="vx-time">
      <div className="vx-scale" aria-hidden="true">
        <b className="vx-pass" {...m({ sx: 0 }, [0.6, { sx: 1 }, 6.4, "io"])} />
        <b className="vx-band" {...grow(4.2, 1.6)}><span>Usual window</span></b>
        {[0, 15, 30, 45, 60, 75].map((s) => <i key={s} style={{ left: `${(s / 75) * 100}%` }}>{s}</i>)}
      </div>
      <ol>
        <li {...rise(0.4)}><span className="label">0 seconds</span><strong>You speak</strong><span>The command is given.</span></li>
        <li {...rise(5.6)}><span className="label">About 35–60 seconds</span><strong>The action runs</strong><span>The app is updated.</span></li>
        <li {...rise(8.4)}><span className="label">Occasionally</span><strong>A follow-up message</strong><span>The result arrives separately.</span></li>
      </ol>
    </div>
  );
}
