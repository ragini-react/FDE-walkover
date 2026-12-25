/**
 * What the Technology showcase says about each product: how it works, in three
 * steps (one per beat of its demo). The demos themselves are drawn
 * in components/productScenes. Facts come from each product's own website, checked 23 Dec 2026
 * (see docs/RESEARCH.md). The first MAIN_PRODUCTS are the tabs; the rest wait in the More menu.
 */
export type DemoStep = {
  /** Caption over the demo while this step plays. */
  say: string;
  name: string;
  /** One short line (about 45 characters), so the steps stay level. */
  text: string;
};

export type ProductDemo = {
  id: string;
  /** What it is for, in a word or two. Shown under its name. */
  job: string;
  /** Hue of the product's accent on the stage (oklch degrees). Ours, not a brand colour. */
  hue: number;
  steps: [DemoStep, DemoStep, DemoStep];
};

/** How many products are always on show, and toured. */
export const MAIN_PRODUCTS = 4;

export const productDemos: ProductDemo[] = [
  {
    id: "msg91",
    job: "Messaging",
    hue: 250,
    steps: [
      { say: "An order ships.", name: "Something happens", text: "Your system tells MSG91 once." },
      { say: "One send. Every channel.", name: "MSG91 sends it", text: "It goes out on the channels you chose." },
      { say: "They reply. You see it.", name: "You see the result", text: "Reads are tracked. Replies reach your team." },
    ],
  },
  {
    id: "giddh",
    job: "Accounting",
    hue: 155,
    steps: [
      { say: "Raise one invoice.", name: "Create the invoice", text: "GST and the e-invoice are done for you." },
      { say: "The ledger fills itself.", name: "It posts to the books", text: "Every entry is written, in balance." },
      { say: "The payment finds its invoice.", name: "The bank is matched", text: "The invoice is marked paid." },
    ],
  },
  {
    id: "viasocket",
    job: "Automation",
    hue: 300,
    steps: [
      { say: "A new order comes in.", name: "One app triggers it", text: "A new order starts the workflow." },
      { say: "Every other app updates.", name: "The steps run in order", text: "Each app gets its update, one by one." },
      { say: "A step fails. It tries again.", name: "It recovers by itself", text: "A failed step is retried for you." },
    ],
  },
  {
    id: "embarko",
    job: "App hosting",
    hue: 48,
    steps: [
      { say: "“Put it online, team only.”", name: "Hand over the app", text: "We send it, or your AI assistant does." },
      { say: "Everything behind it is set up.", name: "Embarko sets it up", text: "Sign-in, data and secrets are ready." },
      { say: "Your team opens it.", name: "It goes live", text: "It opens on your own domain." },
    ],
  },
  {
    id: "gtwy",
    job: "AI agents",
    hue: 215,
    steps: [
      { say: "A customer asks.", name: "Someone asks", text: "From your website, app or workflow." },
      { say: "The agent works it out.", name: "The agent thinks", text: "It reads your policy before it decides." },
      { say: "It acts, then answers.", name: "It gets it done", text: "It updates the order, then replies." },
    ],
  },
  {
    id: "50agents",
    job: "AI crews",
    hue: 345,
    steps: [
      { say: "Say how you work.", name: "Describe the job", text: "Explain it as you would to a colleague." },
      { say: "It builds the crew.", name: "It builds the crew", text: "Each part of the job gets its own agent." },
      { say: "No connection? It clicks for you.", name: "The crew does the work", text: "It can click and type like a person." },
    ],
  },
  {
    id: "m91",
    job: "Approvals",
    hue: 20,
    steps: [
      { say: "This one needs a person.", name: "The software stops", text: "An agent reaches a limit you set." },
      { say: "It rings until someone answers.", name: "M91 rings a phone", text: "If nobody answers, the alert becomes a call." },
      { say: "Approved. Work continues.", name: "The answer goes back", text: "One tap, and the agent carries on." },
    ],
  },
  {
    id: "mushrooms",
    job: "AI tools",
    hue: 132,
    steps: [
      { say: "Paste one link.", name: "Connect your AI", text: "One link for Claude, ChatGPT and others." },
      { say: "Choose what it may do.", name: "Set the limits", text: "Switch each action on or off." },
      { say: "It acts, inside your limits.", name: "Ask, and it acts", text: "Every action is logged." },
    ],
  },
  {
    id: "docstar",
    job: "API docs",
    hue: 275,
    steps: [
      { say: "It reads the code.", name: "Read the code", text: "Your coding agent finds every route." },
      { say: "The docs write themselves.", name: "Publish the docs", text: "You approve, and they go live." },
      { say: "The code changes. So do the docs.", name: "Keep them right", text: "It drafts each fix for you to approve." },
    ],
  },
  {
    id: "ekamula",
    job: "Shared memory",
    hue: 320,
    steps: [
      { say: "Say it once.", name: "Mention it once", text: "In any AI app, in your own words." },
      { say: "It’s filed, with a lock.", name: "It files the note", text: "Under the right team, with the right access." },
      { say: "A teammate’s AI already knows.", name: "The right people recall it", text: "Teammates get the answer. Others must ask." },
    ],
  },
  {
    id: "liliphant",
    job: "Call notes",
    hue: 180,
    steps: [
      { say: "It joins the call.", name: "It listens in", text: "Nobody has to take notes." },
      { say: "The notes write themselves.", name: "It writes the notes", text: "Short notes and clear decisions." },
      { say: "Nothing slips.", name: "It tracks follow-ups", text: "Each promise stays listed until it’s done." },
    ],
  },
];
