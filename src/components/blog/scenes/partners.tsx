import { Icon, type IconName } from "../../Icon";
import { Chip } from "../Chip";
import { draw, m, pop, rise } from "../motion";

/* Partner dashboard. Idea: a wall of partners, and an offer that tears like a ticket. */
const marks = [
  "M-15 15V-15H15zM15 15H3V3h12z", "M0-18A18 18 0 1 0 18 0H0z", "M-16-10H16L0 18z", "M-16-16h13v13h-13zM3 3h13v13H3zM3-16h13v13H3z",
  "M-18 0A9 9 0 0 1 0 0a9 9 0 0 1 18 0A18 18 0 0 1-18 0z", "M0-18 6-6 18 0 6 6 0 18-6 6-18 0-6-6z", "M-17-12H17v8H-17zM-17 4H7v8H-17z", "M-16 16A32 32 0 0 1 16-16V0A16 16 0 0 0 0 16z",
];
const Mark = ({ i, k = 1 }: { i: number; k?: number }) => <path className={`h-mark m-${i % 3}`} d={marks[i % marks.length]} transform={k === 1 ? undefined : `scale(${k})`} />;
/** Which mark each tile on the wall shows, and the tile the customer picks. */
const wall = [0, 5, 2, 7, 3, 6, 1, 4, 5, 0, 7, 2, 6, 3, 4, 1], PICK = 7;

export function PartnersScene() {
  return (
    <>
      {Array.from({ length: 16 }, (_, i) => {
        const x = 93 + (i % 4) * 94, y = 109 + Math.floor(i / 4) * 94;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g {...pop(0.3 + (i % 4) * 0.22 + Math.floor(i / 4) * 0.4)}><rect className="sheet" x="-41" y="-41" width="82" height="82" rx="20" /><Mark i={wall[i]} /></g>
            {i === PICK && <rect className="h-pick" x="-41" y="-41" width="82" height="82" rx="20" {...m({ o: 0, s: 1.25 }, [3.4, { o: 1, s: 1 }])} />}
          </g>
        );
      })}
      <path className="h-line sc-draw" pathLength={1} d="M418 203C448 203 438 176 470 176" {...draw(4.3, 1.1)} />
      <g {...m({ o: 0, x: 40 }, [5.2, { o: 1, x: 0 }])}>
        <path className="sheet" d="M488 76H730a18 18 0 0 1 18 18V282a12 12 0 0 0-12 12H482a12 12 0 0 0-12-12V94a18 18 0 0 1 18-18z" />
        <g transform="translate(518 124)"><rect className="soft" x="-26" y="-26" width="52" height="52" rx="15" /><Mark i={wall[PICK]} k={0.75} /></g>
        <text className="t strong" x="494" y="190">Welcome offer</text>
        <rect className="bar" x="494" y="210" width="206" height="7" rx="3.5" /><rect className="bar" x="494" y="228" width="160" height="7" rx="3.5" />
        <path className="h-perf" d="M490 293H728" />
      </g>
      <g transform="translate(668 122)"><g style={{ transform: "rotate(-7deg)" }} {...m({ o: 0, s: 1.9, r: 6 }, [7.2, { o: 1, s: 1, r: -7 }, 0.6])}><rect className="h-stamp" x="-52" y="-19" width="104" height="38" rx="9" /><text className="t small h-onok" y="5.5" textAnchor="middle">Approved</text></g></g>
      <g style={{ transform: "translate(6px, 20px) rotate(3deg)" }} {...m({ o: 0, x: 40, y: 0, r: 0 }, [5.2, { o: 1, x: 0 }], [11, { x: 6, y: 20, r: 3 }, 1])}>
        <path className="sheet" d="M482 294H736a12 12 0 0 0 12 12V388a18 18 0 0 1-18 18H488a18 18 0 0 1-18-18V306a12 12 0 0 0 12-12z" />
        <rect className="inkbox" x="494" y="328" width="230" height="46" rx="23" {...m({ s: 1 }, [9, { s: 0.94 }, 0.2], [9.2, { s: 1 }, 0.4])} />
        <text className="t onink" x="609" y="356.5" textAnchor="middle" style={{ opacity: 0 }} {...m({ o: 1 }, [9.3, { o: 0 }, 0.3])}>Claim offer</text>
        <g {...m({ o: 0, y: 8 }, [9.6, { o: 1, y: 0 }, 0.6])}><path className="inkline" d="M570 351l6 6 11-12" /><text className="t onink" x="598" y="356.5">Claimed</text></g>
      </g>
    </>
  );
}

const partners: [string, string, string | null][] = [
  ["Web agency", "Builds and looks after websites", "Free site review"], ["CRM setup", "Moves customer data into a CRM", null], ["Online store help", "Sets up products and payments pages", "First month free"],
  ["Delivery tracking", "Keeps customers informed", "Reduced setup fee"], ["Staff training", "Short courses for support teams", "One free session"], ["Event planning", "Registration and reminders", null],
];
export function PtDirectory() {
  return (
    <ul className="pt-wall">
      {partners.map(([name, text, offer], i) => (
        <li key={name} {...rise(0.4 + i * 0.7)}>
          <svg viewBox="-24 -24 48 48" aria-hidden="true"><Mark i={(i * 3 + 1) % 8} /></svg>
          <strong>{name}</strong><span>{text}</span>
          {offer && <span className="pt-offer" {...m({ o: 0, x: -18 }, [5.6 + i * 0.7, { o: 1, x: 0 }])}>{offer}</span>}
        </li>
      ))}
    </ul>
  );
}

const claim = [["Look around", "Browse the public directory."], ["Open a partner", "Read who they are."], ["Read the offer", "See what it includes."], ["Claim it", "The offer is claimed."]];
export function PtClaim() {
  return (
    <ol className="pt-claim">
      {claim.map(([t, d], i) => (
        <li key={t}>
          <div className="pt-screen" data-n={i + 1} aria-hidden="true" {...m({ o: 0, y: 20 }, [0.4 + i * 2.7, { o: 1, y: 0 }])}>
            {i === 0 && Array.from({ length: 6 }, (_, k) => <i key={k} data-on={k === 3 || undefined} />)}
            {i === 1 && <><i /><b /><b /><b /></>}
            {i === 2 && <><i /><b /><span>Claim offer</span></>}
            {i === 3 && <span {...pop(9.4)}><Icon name="check" size={28} /></span>}
          </div>
          <strong>{i + 1}. {t}</strong><span>{d}</span>
        </li>
      ))}
    </ol>
  );
}

const approve: { icon: IconName; who: string; title: string; text: string }[] = [
  { icon: "pen", who: "Partner", title: "Submits", text: "Updates a page or a deal." }, { icon: "search", who: "Admin", title: "Reviews", text: "Checks it against the rules." }, { icon: "grid", who: "Public directory", title: "Shows it", text: "Customers see the approved version." },
];
export function PtApprove() {
  return (
    <div className="pt-approve">
      <ol>
        {approve.map((a, i) => (
          <li key={a.who} {...rise(0.4 + i * 3.2)}>
            <span className="label">{a.who}</span><span className="dg-ico"><Icon name={a.icon} /></span><strong>{a.title}</strong><span>{a.text}</span>
            {i === 1 && <span className="pt-verdict" {...pop(5.2)}><Chip s="ok">Approved</Chip></span>}
            {i > 0 && <i className="pt-go" aria-hidden="true" {...m({ o: 0, x: -12 }, [-0.4 + i * 3.2, { o: 1, x: 0 }])}><Icon name="arrow" size={16} /></i>}
          </li>
        ))}
      </ol>
      <p className="pt-back" {...rise(9.4)}><Icon name="pen" /><span><strong>Worth agreeing early:</strong> what happens when something is not approved, and who tells the partner.</span></p>
    </div>
  );
}
