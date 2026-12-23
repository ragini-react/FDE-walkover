import { Icon } from "../../Icon";
import { Chip, type ChipStatus } from "../Chip";
import { draw, grow, m, pop, rise } from "../motion";

/* Continuum. Idea: one sentence, three landings. */
const parts = [
  { say: "Login page is done.", x: 100, w: 142, k: "task", title: "Login page", old: "Contact form", head: "Tasks", at: 3.2 },
  { say: "We chose email codes.", x: 268, w: 168, k: "choice", title: "Email codes", old: "Two languages", head: "Decisions", at: 5.8 },
  { say: "Waiting for the API key.", x: 462, w: 168, k: "block", title: "API key", old: "", head: "Blockers", at: 8.4 },
] as const;
const Sign = ({ k, done }: { k: "task" | "choice" | "block"; done?: boolean }) =>
  k === "task" ? (done ? <g><circle className="okdot" r="10" /><path className="oktick" d="M-4.5 0l3.3 3.4 5.8-6.6" /></g> : <circle className="todo" r="9" />)
    : k === "choice" ? <path className="h-choice" d="M0-10 10 0 0 10-10 0z" /> : <g><path className="h-stopsign" d="M-4.5-11h9l6.5 6.5v9L4.5 11h-9L-11 4.5v-9z" /><path className="h-stopbar" d="M-5 0H5" /></g>;

export function ContinuumScene() {
  return (
    <>
      <rect className="inkbox" x="52" y="58" width="696" height="66" rx="20" />
      <path className="inkline" d="M74 84l7 7-7 7" />
      {parts.map((p, i) => {
        const col = 72 + i * 224, mid = p.x + p.w / 2;
        return (
          <g key={p.k}>
            <text className="t onink" x={p.x} y="96" {...m({ o: 0, x: -10 }, [0.4 + i * 0.8, { o: 1, x: 0 }, 0.7])}>{p.say}</text>
            <path className={`h-under is-${p.k}`} d={`M${p.x} 108H${p.x + p.w}`} style={{ transformBox: "fill-box", transformOrigin: "left" }} {...grow(p.at, 0.8)} />
            <path className={`h-fall is-${p.k} sc-draw`} pathLength={1} d={`M${mid} 124C${mid} 152 ${col + 104} 136 ${col + 104} 164`} {...draw(p.at + 0.6, 0.9)} />
          </g>
        );
      })}
      <rect className="sheet" x="52" y="164" width="696" height="278" rx="22" />
      <text className="t strong" x="76" y="200">New website</text>
      <g {...pop(11.2)}><rect className="flag is-warn" x="600" y="179" width="124" height="32" rx="16" /><text className="t small on-warn" x="662" y="200.5" textAnchor="middle">Waiting</text></g>
      <path className="rule" d="M52 222H748M284 222V442M508 222V442" />
      {parts.map((p, i) => {
        const x = 72 + i * 224;
        return (
          <g key={p.k}>
            <text className="t small h-dim" x={x + 4} y="250">{p.head}</text>
            <g {...m({ o: 0, y: -60 }, [p.at + 1.3, { o: 1, y: 0 }, 1])}><rect className={`h-entry is-${p.k}`} x={x} y="266" width="196" height="62" rx="14" /><g transform={`translate(${x + 28} 297)`}><Sign k={p.k} done /></g><text className="t" x={x + 52} y="303">{p.title}</text></g>
            {p.old && <g><rect className="soft" x={x} y="342" width="196" height="62" rx="14" /><g transform={`translate(${x + 28} 373)`}><Sign k={p.k} /></g><text className="t" x={x + 52} y="379">{p.old}</text></g>}
          </g>
        );
      })}
    </>
  );
}

const projects: { name: string; status: string; s: ChipStatus; tasks: [string, boolean][] }[] = [
  { name: "New website", status: "Waiting", s: "warn", tasks: [["Login page", true], ["Contact form", false], ["Connect the API", false]] },
  { name: "Price list", status: "On track", s: "ok", tasks: [["Collect old prices", true], ["Check the totals", true], ["Share the draft", false]] },
  { name: "Help articles", status: "Finished", s: "off", tasks: [["List common questions", true], ["Write the answers", true], ["Publish", true]] },
];
export function CtBoard() {
  return (
    <ul className="ct-board">
      {projects.map((p, i) => (
        <li key={p.name} {...rise(0.4 + i * 0.8)}>
          <p><strong>{p.name}</strong><Chip s={p.s} {...rise(8 + i * 0.8, 8)}>{p.status}</Chip></p>
          <span className="ct-prog" aria-hidden="true">{p.tasks.map(([t, done], k) => <i key={t}>{done && <b {...grow(2.6 + i * 1.2 + k * 0.5, 0.7)} />}</i>)}</span>
          <ul>{p.tasks.map(([t, done], k) => <li key={t} data-done={done || undefined}><i aria-hidden="true">{done && <b {...pop(2.8 + i * 1.2 + k * 0.5)}><Icon name="check" size={13} /></b>}</i>{t}<span className="sr-only">{done ? " (done)" : " (to do)"}</span></li>)}</ul>
        </li>
      ))}
    </ul>
  );
}

const log: { k: "Decision" | "Blocker"; title: string; text: string }[] = [
  { k: "Decision", title: "Use email codes to sign in", text: "Why: fewer forgotten passwords." }, { k: "Blocker", title: "The API key has not arrived", text: "Waiting for: the supplier." },
  { k: "Decision", title: "Launch in two languages", text: "Why: customers asked for both." }, { k: "Blocker", title: "The logo needs approval", text: "Waiting for: the client." },
];
export function CtLog() {
  return (
    <div className="ct-log">
      <b className="ct-spine" aria-hidden="true" {...m({ s: 0 }, [0.4, { s: 1 }, 1.4, "io"])} />
      <ol>
        {log.map((l, i) => (
          <li key={l.title} data-k={l.k}>
            <i aria-hidden="true" {...pop(1.2 + i * 2.4)} />
            <div {...m({ o: 0, x: l.k === "Decision" ? 24 : -24 }, [1.6 + i * 2.4, { o: 1, x: 0 }])}><span className="label">{l.k}</span><strong>{l.title}</strong><span>{l.text}</span></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

const changes = [["The login page is done.", "Task", "Login page: done"], ["We chose email codes.", "Decision", "Sign-in uses email codes"], ["Still waiting for the API key.", "Blocker", "API key not received"]] as const;
export function CtUpdate() {
  return (
    <div className="ct-up">
      <p className="ct-term"><span aria-hidden="true">›</span>{changes.map(([say], i) => <span key={say} data-k={changes[i][1]} {...m({ o: 0 }, [0.5 + i * 1, { o: 1 }])}>{say} </span>)}</p>
      <p className="ct-by" {...rise(3.8, 8)}><Icon name="code" /><span>Claude Code or Codex helps to update the dashboard</span></p>
      <ul>{changes.map(([, k, to], i) => <li key={k} data-k={k} {...m({ o: 0, y: -26 }, [5 + i * 1.4, { o: 1, y: 0 }])}><span className="label">{k}</span><strong>{to}</strong></li>)}</ul>
      <p className="ct-check" {...rise(9.8, 10)}><Icon name="check" /><span>A person reads the result and corrects anything unclear.</span></p>
    </div>
  );
}
