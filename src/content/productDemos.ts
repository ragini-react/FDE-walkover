/**
 * What the Technology showcase says about each product: how it works, in three
 * steps (one per beat of its demo). The demos themselves are drawn
 * in components/productScenes. Facts come from each product's own website, checked 23 Dec 2026
 * (see docs/RESEARCH.md). Order here is the order of the dock.
 */
export type DemoStep = {
  /** Caption over the demo while this step plays. */
  say: string;
  name: string;
  text: string;
};

export type ProductDemo = {
  id: string;
  /** Hue of the product's accent on the stage (oklch degrees). Ours, not a brand colour. */
  hue: number;
  steps: [DemoStep, DemoStep, DemoStep];
};

export const productDemos: ProductDemo[] = [
  {
    id: "msg91",
    hue: 250,
    steps: [
      { say: "An order ships.", name: "Something happens", text: "An order ships or someone logs in, and your system tells MSG91 once." },
      { say: "One send. Every channel.", name: "MSG91 sends it", text: "It fills in the template and delivers it on the channels you chose." },
      { say: "They reply. You see it.", name: "You see the result", text: "Delivery and reads are tracked, and replies reach your team." },
    ],
  },
  {
    id: "viasocket",
    hue: 300,
    steps: [
      { say: "A new order comes in.", name: "One app triggers it", text: "A new order, form or payment starts the workflow straight away." },
      { say: "Every other app updates.", name: "The steps run in order", text: "It adds the row, creates the contact and sends the message." },
      { say: "A step fails. It tries again.", name: "It recovers by itself", text: "A failed step is retried, and every run is kept in a log." },
    ],
  },
  {
    id: "giddh",
    hue: 155,
    steps: [
      { say: "Raise one invoice.", name: "Create the invoice", text: "Add the customer and items. GST and the e-invoice are done for you." },
      { say: "The ledger fills itself.", name: "It posts to the books", text: "The customer, sales and GST entries are written together, in balance." },
      { say: "The payment finds its invoice.", name: "The bank is matched", text: "When the money arrives, it is matched and the invoice is marked paid." },
    ],
  },
  {
    id: "gtwy",
    hue: 215,
    steps: [
      { say: "A customer asks.", name: "Someone asks", text: "The question arrives from your website, your app or a workflow." },
      { say: "The agent works it out.", name: "The agent thinks", text: "It picks a model and reads your policy before it decides." },
      { say: "It acts, then answers.", name: "It gets it done", text: "It updates the order with your tools, then replies in plain words." },
    ],
  },
  {
    id: "embarko",
    hue: 48,
    steps: [
      { say: "“Put it online, team only.”", name: "Hand over the app", text: "We, or your AI assistant, send Embarko the finished app." },
      { say: "Everything behind it is set up.", name: "Embarko sets it up", text: "Sign-in, saved data, secrets and timers are switched on." },
      { say: "Your team opens it.", name: "It goes live", text: "It opens on your own domain. A bad update can be rolled back." },
    ],
  },
  {
    id: "50agents",
    hue: 345,
    steps: [
      { say: "Say how you work.", name: "Describe the job", text: "Write it the way you would explain it to a new colleague." },
      { say: "It builds the crew.", name: "It builds the crew", text: "It picks an automation, an AI agent or a browser agent for each part." },
      { say: "No connection? It clicks for you.", name: "The crew does the work", text: "Where a site has no connection, it clicks and types like a person." },
    ],
  },
  {
    id: "m91",
    hue: 20,
    steps: [
      { say: "This one needs a person.", name: "The software stops", text: "An agent reaches a limit you set, such as a large refund." },
      { say: "It rings until someone answers.", name: "M91 rings a phone", text: "The alert says what is needed, and turns into a call if nobody answers." },
      { say: "Approved. Work continues.", name: "The answer goes back", text: "One tap approves or rejects it, and the agent carries on." },
    ],
  },
  {
    id: "mushrooms",
    hue: 132,
    steps: [
      { say: "Paste one link.", name: "Connect your AI", text: "One MCP link connects Claude, ChatGPT, Cursor and others." },
      { say: "Choose what it may do.", name: "Set the limits", text: "Switch each action on or off, app by app." },
      { say: "It acts, inside your limits.", name: "Ask, and it acts", text: "It does the work in your apps, and every action is logged." },
    ],
  },
  {
    id: "docstar",
    hue: 275,
    steps: [
      { say: "It reads the code.", name: "Read the code", text: "Your coding agent finds every route, its inputs and its answers." },
      { say: "The docs write themselves.", name: "Publish the docs", text: "You approve, and the website and AI formats go live together." },
      { say: "The code changes. So do the docs.", name: "Keep them right", text: "DocStar spots the change and drafts the fix for you to approve." },
    ],
  },
  {
    id: "ekamula",
    hue: 320,
    steps: [
      { say: "Say it once.", name: "Mention it once", text: "Say a decision in any AI app, the way you already talk to it." },
      { say: "It’s filed, with a lock.", name: "It files the note", text: "It goes under the right team and project, with the right access." },
      { say: "A teammate’s AI already knows.", name: "The right people recall it", text: "Teammates get the answer in their own AI app. Others must ask." },
    ],
  },
  {
    id: "liliphant",
    hue: 180,
    steps: [
      { say: "It joins the call.", name: "It listens in", text: "Liliphant joins your meeting, so nobody has to take notes." },
      { say: "The notes write themselves.", name: "It writes the notes", text: "What was said becomes short notes and clear decisions." },
      { say: "Nothing slips.", name: "It tracks follow-ups", text: "Every promise stays on your list until it is done." },
    ],
  },
];
