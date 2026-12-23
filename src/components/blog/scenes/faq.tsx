import { Icon } from "../../Icon";
import { Chip } from "../Chip";
import { draw, grow, m, pop, rise } from "../motion";

/* Security and compliance FAQ. Idea: a card catalogue. The search pulls one card from the drawer. */
const topics = ["Access", "Backups", "Data", "Hosting", "Privacy"];

export function FaqScene() {
  return (
    <>
      <rect className="sheet" x="52" y="58" width="312" height="56" rx="28" />
      <circle className="h-lens" cx="83" cy="84" r="8" /><path className="h-lens" d="M89 90l7 7" />
      <text className="t" x="110" y="92">data retention</text>
      <g {...m({ x: -126 }, [0.7, { x: -88 }, 0.7], [1.7, { x: 0 }, 1.2])}><rect className="h-cover" x="232" y="68" width="122" height="36" /><path className="h-caret" d="M234 74v24" /></g>

      {topics.map((t, i) => {
        const y = 136 + i * 54, hit = i === 2;
        const card = `M52 ${y + 40}a14 14 0 0 1 14-14H${70 + i * 40}l8-20a10 10 0 0 1 9-6h78a10 10 0 0 1 9 6l8 20H350a14 14 0 0 1 14 14V442H52z`;
        return (
          <g key={t} {...(hit ? { style: { transform: "translateX(26px)" }, ...m({ x: 0 }, [4.9, { x: 26 }, 1, "io"]) } : {})}>
            <path className="h-card" d={card} />{hit && <path className="h-card is-hit" d={card} {...m({ o: 0 }, [4.6, { o: 1 }, 0.5])} />}
            <text className="t small" x={126 + i * 40} y={y + 20} textAnchor="middle">{t}</text>
            <rect className="bar" x="74" y={y + 38} width={[150, 190, 130, 170, 140][i]} height="6" rx="3" />
          </g>
        );
      })}
      <rect className="h-pass" x="48" y="162" width="320" height="22" rx="8" style={{ opacity: 0 }} {...m({ o: 0, y: 0 }, [3, { o: 1 }, 0.3], [3.3, { y: 108 }, 1.5, "io"], [4.9, { o: 0 }, 0.4])} />
      <path className="h-line sc-draw" pathLength={1} d="M390 284C414 284 412 250 438 250" {...draw(5.8, 0.9)} />

      <g {...m({ o: 0, x: -44 }, [6.4, { o: 1, x: 0 }])}>
        <rect className="sheet" x="438" y="58" width="310" height="384" rx="20" />
        <text className="t strong" x="464" y="98">How long is customer</text><text className="t strong" x="464" y="121">data kept?</text>
        <path className="rule" d="M438 212H748M438 272H748" />
      </g>
      {[244, 258, 176].map((w, i) => <rect key={w} className="bar" x="464" y={146 + i * 17} width={w} height="7" rx="3.5" style={{ transformBox: "fill-box", transformOrigin: "left" }} {...grow(7.6 + i * 0.45, 0.8)} />)}
      <g {...rise(9.6, 10)}><text className="t small" x="464" y="248">Applicability</text></g>
      <g {...pop(10.2)}><rect className="h-okbox" x="640" y="226" width="84" height="32" rx="16" /><text className="t small h-onok" x="682" y="247.5" textAnchor="middle">Applies</text></g>
      <g {...rise(11.2, 10)}><text className="t small" x="464" y="306">Evidence</text></g>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${578 + i * 82} 292)`}>
          <g style={{ transform: `rotate(${i ? 4 : -4}deg)` }} {...m({ o: 0, y: -40, r: i ? 16 : -14 }, [11.8 + i * 0.9, { o: 1, y: 0, r: i ? 4 : -4 }, 1])}>
            <path className="h-doc" d="M0 8a8 8 0 0 1 8-8H48L70 22V106a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z" /><path className="h-fold" d="M48 0V14a8 8 0 0 0 8 8H70" />
            <path className="h-docline" d="M14 42H56M14 56H56M14 70H42" />
            <path className="h-clip" d="M22 14V-6a5 5 0 0 1 10 0V18a9 9 0 0 1-18 0V0" />
          </g>
        </g>
      ))}
    </>
  );
}

const questions: [string, string, string, boolean][] = [
  ["How long is ", "customer data", " kept?", true], ["Who approves access to systems?", "", "", false],
  ["Where is ", "customer data", " stored?", true], ["How are backups made?", "", "", false], ["How do I report a security problem?", "", "", false],
];
export function FqSearch() {
  return (
    <div className="fq-search">
      <p className="fq-box"><Icon name="search" /><span {...m({ o: 0, x: -6 }, [0.8, { o: 1, x: 0 }, 0.4])}>customer</span> <span {...m({ o: 0, x: -6 }, [1.6, { o: 1, x: 0 }, 0.4])}>data</span><i className="fq-caret" aria-hidden="true" /></p>
      <p className="fq-count label" {...rise(5.4, 8)}>2 questions match</p>
      <ul>
        {questions.map(([a, hit, b, on], i) => (
          <li key={a + b} data-hit={on || undefined} {...(on ? {} : m({ o: 1 }, [2.8 + i * 0.35, { o: 0.45 }]))}>
            {on && <i className="fq-ring" aria-hidden="true" {...m({ o: 0, s: 1.03 }, [4.2 + i * 0.4, { o: 1, s: 1 }])} />}
            <span>{a}{hit && <mark>{hit}</mark>}{b}</span>{on && <Icon name="arrow" size={18} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FqFlow() {
  return (
    <div className="fq-flow">
      <div className="fq-two">
        <div {...rise(0.4)}><span className="dg-ico"><Icon name="search" /></span><strong>Search</strong><span>“I know what I need.”</span></div>
        <div {...rise(1.2)}><span className="dg-ico"><Icon name="grid" /></span><strong>Browse</strong><span>“Show me what is covered.”</span></div>
      </div>
      <svg viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true"><path className="sc-draw" pathLength={1} d="M100 0C100 34 200 14 200 48" {...draw(2.4)} /><path className="sc-draw" pathLength={1} d="M300 0C300 34 200 14 200 48" {...draw(2.8)} /></svg>
      <div className="fq-mid" {...rise(4)}><strong>The answer</strong><span>One entry, the same for everyone</span></div>
      <svg viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true"><path className="sc-draw" pathLength={1} d="M200 0C200 34 100 14 100 48" {...draw(5.8)} /><path className="sc-draw" pathLength={1} d="M200 0C200 34 300 14 300 48" {...draw(6.2)} /></svg>
      <div className="fq-two">
        <div {...rise(7.6)}><span className="dg-ico"><Icon name="check" /></span><strong>Applicability</strong><span>Does this cover my case?</span></div>
        <div {...rise(8.8)}><span className="dg-ico"><Icon name="doc" /></span><strong>Evidence</strong><span>What supports the answer?</span></div>
      </div>
    </div>
  );
}

export function FqAnswer() {
  return (
    <dl className="fq-answer">
      <div {...rise(0.4)}><dt className="label">Question</dt><dd><strong>How are backups made?</strong></dd></div>
      <div {...rise(2.4)}><dt className="label">Answer</dt><dd>A short explanation, written and maintained by your team.</dd></div>
      <div {...rise(4.8)}><dt className="label">Applicability</dt><dd className="fq-apps"><Chip s="ok">Applies to the hosted service</Chip><Chip s="off">Does not apply to offline tools</Chip></dd></div>
      <div {...rise(7.4)}><dt className="label">Evidence</dt><dd className="fq-docs">{["Backup policy", "Restore test record"].map((d, i) => <span key={d} {...m({ o: 0, y: -22, r: i ? 5 : -5 }, [8.2 + i * 1.1, { o: 1, y: 0, r: 0 }])}><Icon name="doc" />{d}</span>)}</dd></div>
    </dl>
  );
}
