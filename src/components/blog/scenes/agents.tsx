import { Icon } from "../../Icon";
import { Chip, type ChipStatus } from "../Chip";
import { draw, m, pop, rise } from "../motion";

/* Browser agent manager. Idea: a control room. Five small browsers wired to one board. */
const agents: { name: string; status: string; s: ChipStatus }[] = [
  { name: "Amazon", status: "Running", s: "ok" }, { name: "Flipkart", status: "Finished", s: "off" }, { name: "Myntra", status: "Login needed", s: "warn" },
  { name: "Meesho", status: "Running", s: "ok" }, { name: "Ajio", status: "Finished", s: "off" },
];
/** Where each cursor travels inside its window. */
const paths = [[[-30, 16], [12, 4]], [[24, 16], [-22, 6]], [[-44, 6], [18, 14]], [[20, 2], [-34, 14]], [[-24, 16], [22, 8]]];

export function AgentsScene() {
  return (
    <>
      {agents.map((a, i) => {
        const x = 52 + i * 143, c = x + 62, [p, q] = paths[i];
        return (
          <g key={a.name}>
            <path className="h-wire sc-draw" pathLength={1} d={`M${c} 192C${c} 228 258 206 258 250`} {...draw(2.6 + i * 0.35, 1)} />
            <g {...rise(0.3 + i * 0.35, 18)}>
              <rect className="sheet" x={x} y="58" width="124" height="134" rx="14" />
              <path className="rule" d={`M${x} 82H${x + 124}`} />{[0, 1, 2].map((k) => <circle key={k} className="h-dot" cx={x + 15 + k * 10} cy="70" r="3" />)}
              {i === 2
                ? <><rect className="soft" x={x + 30} y="92" width="64" height="58" rx="9" /><path className="glyph" d={`M${x + 53} 118v-5a9 9 0 0 1 18 0v5M${x + 49} 118h26v17h-26z`} /></>
                : <><rect className="soft" x={x + 14} y="94" width="40" height="34" rx="7" /><rect className="bar" x={x + 64} y="97" width="44" height="6" rx="3" /><rect className="bar" x={x + 64} y="110" width="30" height="6" rx="3" /><rect className="bar" x={x + 14} y="139" width="94" height="6" rx="3" /></>}
              <text className="t small" x={c} y="176" textAnchor="middle">{a.name}</text>
            </g>
            <g transform={`translate(${c} 112)`}><path className="h-cursor" d="M0 0V17l4.5-4 3.2 7 3.4-1.5-3.2-6.9 6-.4z" style={{ transform: `translate(${q[0]}px, ${q[1]}px)` }} {...m({ o: 0, x: p[0], y: p[1] }, [1.2 + i * 0.35, { o: 1 }, 0.3], [2.4 + i * 0.5, { x: q[0], y: q[1] }, 1.4, "io"], [6 + i * 0.4, { x: p[0], y: p[1] }, 1.4, "io"], [9.6 + i * 0.3, { x: q[0], y: q[1] }, 1.4, "io"])} /></g>
          </g>
        );
      })}

      <rect className="sheet" x="52" y="250" width="412" height="192" rx="20" />
      <text className="t strong" x="76" y="283">All agents</text>
      {agents.map((a, i) => (
        <g key={a.name}>
          <path className="rule" d={`M76 ${298 + i * 27}H440`} /><text className="t small" x="76" y={317 + i * 27}>{a.name}</text>
          <g {...m({ o: 0, x: 18 }, [4.4 + i * 0.7, { o: 1, x: 0 }])}><circle className={`h-st is-${a.s}`} cx="318" cy={312 + i * 27} r="5" /><text className="t small" x="332" y={317 + i * 27}>{a.status}</text></g>
        </g>
      ))}

      <g {...m({ o: 0, x: 60 }, [8.4, { o: 1, x: 0 }])}>
        <rect className="sheet" x="488" y="250" width="260" height="86" rx="18" />
        <rect className="h-app" x="506" y="270" width="36" height="36" rx="10" /><path className="inkline" d="M515 288h4l3-7 5 14 3-7h4" />
        <text className="t small strong" x="556" y="283">Slack update</text><rect className="bar" x="556" y="294" width="164" height="6" rx="3" /><rect className="bar" x="556" y="308" width="112" height="6" rx="3" />
      </g>
      <g {...m({ o: 0, x: 60 }, [10.6, { o: 1, x: 0 }])}>
        <rect className="sheet" x="488" y="350" width="260" height="92" rx="18" />
        <text className="t small strong" x="508" y="379">Myntra needs a sign-in</text>
        <g {...pop(11.8)}><rect className="inkbox" x="508" y="392" width="150" height="36" rx="18" /><text className="t onink" x="583" y="415.5" textAnchor="middle">Open login link</text></g>
      </g>
    </>
  );
}

const doing = ["Working through its pages", "Last run is complete", "Waiting for a person", "Working through its pages", "Last run is complete"];
export function BaBoard() {
  return (
    <div className="ba-board">
      <p className="ba-top"><strong>All agents</strong><span className="label">Runs on GTWY</span></p>
      <ul>
        {agents.map((a, i) => (
          <li key={a.name} data-s={a.s} {...rise(0.4 + i * 0.6)}>
            <span className="ba-screen" aria-hidden="true"><i /><i /><i /></span>
            <strong>{a.name}</strong>
            <span className="ba-state" {...rise(3.8 + i * 1.2, 8)}><Chip s={a.s}>{a.status}</Chip><small>{doing[i]}</small></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const posts: { time: string; text: string; s: ChipStatus; tag: string; link?: boolean }[] = [
  { time: "9:02", text: "The Flipkart agent has finished its run.", s: "off", tag: "Finished" }, { time: "9:10", text: "The Amazon agent is running.", s: "ok", tag: "Running" },
  { time: "9:14", text: "The Myntra agent has reached a sign-in page.", s: "warn", tag: "Login needed", link: true },
];
export function BaSlack() {
  return (
    <div className="ba-chat">
      <p className="ba-chan"><strong># agent-updates</strong></p>
      <ul>
        {posts.map((p, i) => (
          <li key={p.time} {...m({ o: 0, y: 26 }, [0.6 + i * 3.2, { o: 1, y: 0 }])}>
            <span className="ba-app" aria-hidden="true"><Icon name="pulse" /></span>
            <div><p><strong>Agent Manager</strong> <time>{p.time}</time></p><p>{p.text}</p><Chip s={p.s}>{p.tag}</Chip>{p.link && <span className="ba-link" {...pop(8.6)}><Icon name="link" size={16} />Login link</span>}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const relay: ["agent" | "person", string, string][] = [
  ["agent", "Reaches a sign-in page", "It cannot continue alone."], ["agent", "Asks for help", "A login link is provided."], ["person", "Opens the link", "They sign in themselves."], ["agent", "Can carry on", "The status is updated."],
];
export function BaLogin() {
  return (
    <div className="ba-relay">
      <div className="ba-lanes" aria-hidden="true"><span className="label">Agent</span><span className="label">Person</span></div>
      <ol>
        {relay.map(([who, t, d], i) => (
          <li key={t} data-who={who}>
            <i aria-hidden="true" {...m({ s: 0 }, [-1 + i * 2.8, { s: 1 }, 0.8, "io"])} />
            <div {...m({ o: 0, x: who === "agent" ? -24 : 24 }, [0.4 + i * 2.8, { o: 1, x: 0 }])}><span className="sr-only">{who === "agent" ? "Agent: " : "Person: "}</span><strong>{t}</strong><span>{d}</span></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
