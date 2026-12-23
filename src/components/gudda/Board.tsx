import { demo } from "@/content/gudda";
import { Icon } from "@/components/Icon";

/**
 * GUDDA's window: every piece that appears in the story, once. Position and timing come from
 * lib/gudda (layout and story), which finds the pieces by `data-k`. Decorative: the captions
 * beside it tell the same story in text.
 */
const Tick = () => <svg className="gd-tick" viewBox="0 0 12 12"><path d="M2.5 6.4l2.3 2.3 4.7-5.2" /></svg>;

export function Board() {
  return (
    <div className="gd-board" aria-hidden="true">
      <div className="gd-win">
        <span className="gd-lights"><i /><i /><i /></span>
        <span className="gd-status" data-k="status">Searching</span>
        <span className="gd-demo">Simulated demo</span>
      </div>

      {/* 1. Discovery */}
      <div className="gd-search" data-k="search"><Icon name="search" size={16} /><span data-k="query" className="gd-caret" /></div>
      {demo.others.map((name, i) => (
        <div className="gd-row" data-k={`row${i}`} key={name}><b>{name[0]}</b><span>{name}</span><small>Low fit</small></div>
      ))}
      <div className="gd-site" data-k="site">
        <div className="gd-page"><i /><i /><i /><i /><i /><i /><u data-k="scan" /></div>
        <ul>{demo.findings.map((f, i) => <li key={f} data-k={`find${i}`}><Tick />{f}</li>)}</ul>
        <div className="gd-fit"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" /><circle cx="22" cy="22" r="18" pathLength="100" data-k="ring" /></svg><b data-k="fit">0</b><span>Good fit for<br />automation</span></div>
      </div>
      <div className="gd-row gd-client" data-k="client">
        <b>{demo.company[0]}</b><span>{demo.company}<em>{demo.about}</em></span>
        <small>{demo.states.map((s, i) => <i key={s} data-k={`state${i}`}>{s}</i>)}</small>
      </div>

      {/* 2. Outreach */}
      <div className="gd-card gd-mail" data-k="mail">
        <p className="gd-kick"><Icon name="mail" size={15} />Email to {demo.company}</p>
        <p className="gd-subject" data-k="subject" />
        <p className="gd-text gd-caret" data-k="email" />
        <span className="gd-send" data-k="send">Send</span>
      </div>
      <div className="gd-card gd-post" data-k="post">
        <p className="gd-kick"><Icon name="pen" size={15} />LinkedIn post</p>
        <p className="gd-quote">{demo.post}</p>
        <span className="gd-lines"><i /><i /><i /></span>
        <span className="gd-posted" data-k="posted"><Tick />Published</span>
      </div>

      {/* 3. The reply */}
      <div className="gd-bubble" data-k="reply">{demo.reply}</div>
      <div className="gd-card gd-needs" data-k="needs">
        <p className="gd-kick">What they need</p>
        <ul>{demo.needs.map((n, i) => <li key={n} data-k={`need${i}`}><Tick />{n}</li>)}</ul>
      </div>
      <div className="gd-bubble is-me" data-k="answer">{demo.answer}</div>

      {/* 5-7. The workflow */}
      <svg className="gd-links" data-k="links">
        <defs>
          <linearGradient id="gd-flow" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="720" y2="540"><stop stopColor="var(--gd-violet)" /><stop offset="0.5" stopColor="var(--gd-blue)" /><stop offset="1" stopColor="var(--gd-cyan)" /></linearGradient>
        </defs>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} data-link={i}><path className="plan" pathLength="1" /><path className="live" pathLength="1" /><path className="run" pathLength="1" /></g>
        ))}
      </svg>
      {demo.apps.map((a, i) => <span className="gd-app" data-k={`app${i}`} key={a}><i />{a}</span>)}
      <div className="gd-node" data-k="start"><Icon name="chat" size={17} /><span>{demo.start}</span></div>
      <div className="gd-node is-brain" data-k="brain"><Icon name="spark" size={17} /><span>{demo.brain}</span></div>

      {/* 3-8. The four jobs: a message, a problem, a workflow step, a finished job */}
      {demo.jobs.map((j, i) => (
        <div className="gd-job" data-k={`job${i}`} key={j.job}>
          <span className="a" data-k={`jobA${i}`}>{j.job}</span>
          <span className="m" data-k={`jobM${i}`}>
            <span className="t"><b>{j.hours} h</b> a week<small>{j.often}</small></span>
            <span className="bar"><i data-k={`jobH${i}`} /></span>
            <span className="ok" data-k={`jobOk${i}`}><Tick />Can be automated</span>
          </span>
          <span className="b" data-k={`jobB${i}`}><Tick />{j.step}</span>
        </div>
      ))}
      <div className="gd-card gd-total" data-k="total">
        <p><span>Done by hand, every week</span><b><span data-k="hours">0</span> hours</b></p>
        <span className="gd-stack">{demo.jobs.map((j, i) => <i key={j.job} style={{ flexGrow: j.hours }}><u data-k={`seg${i}`} /></i>)}</span>
      </div>

      <div className="gd-card gd-panel" data-k="panel">
        <div data-k="notes"><p className="gd-kick">The plan</p><ol>{demo.notes.map((n, i) => <li key={n} data-k={`note${i}`}>{n}</li>)}</ol></div>
        <div data-k="build"><p className="gd-kick">Connecting</p><ul className="gd-term">{demo.build.map((n, i) => <li key={n} data-k={`line${i}`}>{n}<b>ok</b></li>)}</ul></div>
        <div data-k="log"><p className="gd-kick">Activity</p><ul className="gd-term">{demo.log.map((n, i) => <li key={i} data-k={`log${i}`}>{n}</li>)}</ul></div>
      </div>
      <div className="gd-card gd-count" data-k="count">
        <p data-k="countA"><b><span data-k="linked">0</span>/6</b>connected</p>
        <p data-k="countB"><b data-k="runs">0</b>jobs done today</p>
      </div>

      {/* 8. The result */}
      <div className="gd-card gd-big" data-k="big"><b><span data-k="saved">0</span> hours</b><p>back every week</p><small>Example figures</small></div>
      <div className="gd-card gd-chart" data-k="chart">
        <p className="gd-kick">Hours on busywork</p>
        <div>{[92, 96, 88, 94, 46, 18, 9, 7].map((h, i) => <i key={i} className={i > 3 ? "is-ai" : ""} style={{ height: `${h}%` }} data-k={`col${i}`} />)}</div>
        <p className="gd-axis"><span>Before</span><span>With GUDDA</span></p>
      </div>

      <svg className="gd-plane" viewBox="0 0 48 48" data-k="plane"><path d="M4 22L44 5 32 42 21 29z" /><path d="M21 29L44 5 17 26v12l5.5-7" /></svg>
    </div>
  );
}
