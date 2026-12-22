import type { Faq } from "./faqs";

/** A table inside an article: plain text cells, first column is the row heading. */
export type ArticleTable = { caption: string; head: string[]; rows: string[][] };

/**
 * Body text may contain links written as [text](/path) or [text](https://…).
 * Order on the page: body, list, table, then `after`.
 */
export type ArticleSection = { heading: string; body: string[]; list?: string[]; table?: ArticleTable; after?: string[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  published: string;
  /** Date of the last substantive edit (shown as "Updated" and used as dateModified). */
  updated?: string;
  /** Calculated from the text at ~220 words a minute; not set by hand. */
  readMinutes: number;
  sections: ArticleSection[];
  related: string[];
  /** Questions answered at the end of the article (emitted as FAQPage data). */
  faqs?: Faq[];
  /** Shown above the article when we have an interest in something it discusses. */
  disclosure?: string;
  /** Pillar guides live at their own top-level URL instead of /insights/<slug>. */
  path?: string;
};

type ArticleInput = Omit<Article, "readMinutes">;

const articleList: ArticleInput[] = [
  {
    slug: "forward-deployed-engineering",
    path: "/forward-deployed-engineering",
    title: "Forward deployed engineering: a buyer\u2019s guide",
    description: "What forward deployed engineering is, how it differs from hiring, staff augmentation, consultancies and agencies, how it is priced, the risks, and how to choose a provider.",
    category: "Guide",
    published: "2026-12-22",
    sections: [
      {
        heading: "What forward deployed engineering means",
        body: [
          "A forward deployed engineer (FDE) is a software engineer who works inside a customer\u2019s business rather than behind a product. They sit with the people who do the work, learn how it actually happens, then build, connect and run the software that fixes what is slow or broken.",
          "The term comes from Palantir, which sent engineers to work alongside its customers. AI companies, including OpenAI and Anthropic, have since built forward deployed teams to put their models to work inside customer businesses. The idea is the same in each case: the engineer owns the result in the customer\u2019s real environment, not a hand-off document.",
        ],
      },
      {
        heading: "What a forward deployed engineer does",
        body: ["The job runs from understanding the problem to keeping the solution working:"],
        list: [
          "Learns the process from the people who run it, not from a requirements document",
          "Decides what to build, and what not to: a workflow, an integration, an AI agent or a small application",
          "Builds it, connects it to the systems the business already uses, and tests it with real data",
          "Puts it into daily use, trains the team, and stays to fix and improve it",
        ],
        after: ["That last point is the difference. A consultancy usually stops at the recommendation, and an agency at delivery. A forward deployed engineer is measured on whether the thing works in daily use."],
      },
      {
        heading: "How it compares with the alternatives",
        body: ["Each option suits a different situation. These are the typical differences:"],
        table: {
          caption: "Forward deployed engineering and the alternatives",
          head: ["", "Forward deployed engineering", "Hiring an engineer", "Staff augmentation", "Consultancy", "Development agency"],
          rows: [
            ["What you get", "A working system, owned end to end", "A person on your payroll", "Extra engineers who follow your direction", "Analysis and recommendations", "Software built to your specification"],
            ["Who decides what to build", "The engineer, with you", "You, or the person you hire", "You", "The consultancy advises; you decide", "You, in a written specification"],
            ["Running it after launch", "Usually part of the service", "While they stay with you", "While the contract lasts", "Rarely included", "Usually a separate contract"],
            ["Best when", "You know the problem, not the solution, and have no engineering team", "You have steady, long-term engineering work and can manage engineers", "You have an engineering team that needs more hands", "You need a strategy or a decision, not a build", "You know exactly what you want built"],
          ],
        },
        after: ["None of these is wrong. A company with its own engineering team may only need extra hands. A company with no engineers and a clear problem usually needs someone who can work out the solution as well as build it."],
      },
      {
        heading: "Is it practical for a small or mid-size business?",
        body: ["Forward deployed engineering grew up in large companies with large budgets, and a common objection is that it doesn\u2019t scale down. It does, if the engagement is shaped for it:"],
        list: [
          "One problem at a time, with a clear outcome, instead of an open-ended programme",
          "Existing platforms for the common parts (integrations, messaging, hosting), so engineering time goes on what is specific to you",
          "A price agreed before work starts, so the cost is known up front",
          "Running and improving the system as a service afterwards, instead of hiring someone to maintain it",
        ],
        after: ["This is how [MisterMake works](/how-we-work): we start with the problem that costs you most, build on [proven products](/technology) where they fit, and agree the price before any work begins."],
      },
      {
        heading: "How forward deployed engineering is priced",
        body: ["Providers price it in three main ways. Each puts the risk in a different place."],
        table: {
          caption: "Common pricing models",
          head: ["Model", "How it works", "Who carries the risk"],
          rows: [
            ["Per engineer, per month", "A monthly fee for each engineer, for as long as they work with you", "Mostly you: you pay for time, whatever it produces"],
            ["Fixed-scope pilot", "A defined first project with a set price and timeline", "Shared: the price is fixed, but the scope is narrow"],
            ["Priced for the outcome", "A price agreed for a working result, paid once it works", "Mostly the provider, who absorbs any overrun"],
          ],
        },
        after: ["MisterMake uses the third model: [the price is agreed before work starts, nothing is paid up front, and you pay once it works](/how-we-work). Whichever model you choose, get the price in writing before anything is built, and ask what happens if the work takes longer than planned."],
      },
      {
        heading: "What an engagement looks like",
        body: ["Most engagements follow the same shape, whatever the provider calls the steps:"],
        list: [
          "Discovery: the engineer learns how the work happens today, who does what, and where time is lost",
          "Proposal: a written scope, timeline and price for one solution",
          "Build: short cycles with working demos, so you can steer early",
          "Go-live: testing with real data, training, and monitoring",
          "Run: fixes, changes when your tools change, and then the next problem",
        ],
        after: ["Our version, with what you do and what we do at each step, is on [How we work](/how-we-work)."],
      },
      {
        heading: "The risks, and how to manage them",
        body: ["The model has risks of its own. Each has a practical answer you can ask for before you sign:"],
        table: {
          caption: "Common risks in an FDE engagement",
          head: ["Risk", "What it looks like", "How to manage it"],
          rows: [
            ["Scope creep", "The project keeps growing, and so does the bill", "A written scope and price for each problem; new ideas become the next project"],
            ["Lock-in", "Only the provider understands or can run what was built", "Make sure you own what is built, with documentation and a handover"],
            ["Knowledge walking out", "The engineer moves on and the context goes with them", "Documentation written as the work happens, not at the end"],
            ["AI mistakes in production", "An agent takes a wrong action on real data", "Human approval for high-impact actions, and a log of every action"],
            ["Access to your systems", "Engineers need logins to your tools and data", "The least access the job needs, through accounts you control and can revoke"],
            ["Nobody runs it", "It works at launch, then breaks when a connected tool changes", "Agree before go-live who monitors it and fixes it"],
          ],
        },
      },
      {
        heading: "Questions to ask a provider",
        body: ["Their answers tell you most of what you need to know:"],
        list: [
          "Will I see something working before I pay for all of it?",
          "Who decides what to build, and how?",
          "What exactly will I own at the end, and could someone else run it?",
          "How are AI actions checked before they affect customers or money?",
          "Who runs it after launch, and what does that cost?",
          "Can I speak to a customer whose system you built and still run?",
        ],
      },
    ],
    faqs: [
      { q: "What is a forward deployed engineer?", a: "A software engineer who works inside a customer\u2019s business to understand a problem, then builds, connects and runs the software that solves it. They are accountable for the result in daily use, not for a document or a hand-off." },
      { q: "How is a forward deployed engineer different from a consultant?", a: "A consultant recommends; a forward deployed engineer builds and runs. The deliverable is working software in daily use, not a report." },
      { q: "Is forward deployed engineering the same as staff augmentation?", a: "No. Staff augmentation adds engineers who follow your direction. A forward deployed engineer also works out what to build, and is accountable for the outcome." },
      { q: "Do we need our own engineering team?", a: "No. That is the situation it suits best: you bring knowledge of the business, the engineer brings the engineering." },
      { q: "How long does a forward deployed engineering project take?", a: "It depends on the problem. A good engagement starts with one problem small enough to deliver in days or weeks, then builds from there." },
    ],
    related: ["process-assessment", "ai-implementation", "managed-automation"],
  },
  {
    slug: "build-vs-buy-ai-agents",
    title: "Build or buy an AI agent? A decision guide",
    description: "When an off-the-shelf AI agent is enough, when a custom one is worth it, the costs people forget on both sides, and five questions that settle it.",
    category: "Comparison",
    published: "2026-12-22",
    sections: [
      {
        heading: "The short answer",
        body: [
          "Buy when the job is common and lives inside one tool. Build when the job is specific to how your business works, or when the agent has to act across several systems.",
          "Many businesses end up in between: they buy a platform and pay for the integration work that makes it useful.",
        ],
      },
      {
        heading: "What buying and building actually mean",
        body: [
          "Buying means using an AI feature inside software you already have, such as your helpdesk or CRM, or a standalone agent product you configure yourself.",
          "Building means an agent designed around one job in your business, connected to your systems through their APIs, with rules on what it may and may not do. It rarely means training a model. Custom agents use existing models, such as GPT, Claude or Gemini, connected to your data and tools.",
        ],
      },
      {
        heading: "Which way to go",
        body: ["Look at the job, the data and the actions. The pattern is usually clear:"],
        table: {
          caption: "Build or buy, by situation",
          head: ["", "Usually buy", "Usually build"],
          rows: [
            ["The job", "Common to most businesses: answering FAQs, summarising calls", "Specific to you: your pricing rules, your approval chain"],
            ["Where the data lives", "In one tool that offers its own AI", "Across several systems that don\u2019t share data"],
            ["What the agent must do", "Answer or draft", "Act: create records, update orders, file documents"],
            ["Control you need", "The vendor\u2019s defaults are acceptable", "Your own approval rules, logs and limits"],
            ["Volume", "Low or moderate", "High enough that per-seat or per-conversation fees add up"],
          ],
        },
      },
      {
        heading: "Costs to plan for on both sides",
        body: ["Neither option is just its headline price:"],
        table: {
          caption: "Costs of buying and building",
          head: ["", "Buying", "Building"],
          rows: [
            ["Up front", "Setup and configuration", "Design, build and testing"],
            ["Every month", "A subscription, often per seat or per conversation", "AI usage billed by the model provider, plus hosting"],
            ["Often forgotten", "Connecting it to your other systems, and changing your process to fit the tool", "Monitoring, fixing it when connected apps change, and reviewing mistakes"],
          ],
        },
      },
      {
        heading: "The middle path",
        body: [
          "Buy the platform, build the fit. For example, use your helpdesk\u2019s AI for answers, and build the connection that lets it check live order status in your store and your accounts. That is often the cheapest route to an agent that acts rather than only talks.",
          "We often build on [GTWY](/technology#gtwy), Walkover\u2019s platform for AI agents, and connect it to your apps through [viaSocket](/technology#viasocket). When a third-party tool fits better, we use that instead.",
        ],
      },
      {
        heading: "Five questions that settle it",
        body: ["Answer these for the job you have in mind:"],
        list: [
          "Is the job the same at most businesses, or specific to ours?",
          "Does the agent only need to answer, or must it act in our systems?",
          "How many systems hold the data it needs?",
          "What is the worst thing it could get wrong, and who would catch it?",
          "Who will run and improve it after launch?",
        ],
        after: ["If most answers point to \u201cspecific\u201d, \u201cact\u201d, \u201cseveral\u201d and \u201cserious\u201d, a custom agent with human approval is usually worth it. [AI agent development](/services/ai-agent-development) explains how we build them."],
      },
    ],
    faqs: [
      { q: "Do we need to train our own AI model to build a custom agent?", a: "Almost never. Custom agents use existing models connected to your data and tools. The custom part is the job definition, the connections and the rules." },
      { q: "Is it safe to let a custom AI agent act in our systems?", a: "It can be, with limits: access to only the actions it needs, human approval for high-impact actions, and a log of everything it does." },
      { q: "Can we start with an off-the-shelf tool and switch later?", a: "Yes, and it is often sensible. Note where it falls short: those gaps become the specification for a custom agent if you need one." },
    ],
    related: ["ai-agent-development", "ai-implementation", "customer-support-automation"],
  },
  {
    slug: "ai-agents-vs-rpa-vs-workflow-automation",
    title: "AI agents vs RPA vs workflow automation: which one does the job?",
    description: "Three ways to automate work, what each is good and bad at, how to choose for a given task, and how real processes combine them.",
    category: "Comparison",
    published: "2026-12-22",
    sections: [
      {
        heading: "Three tools for three kinds of work",
        body: [
          "Workflow automation moves data between systems through their APIs, following fixed rules. RPA (robotic process automation) imitates a person clicking through screens, for systems that have no API. AI agents use a language model to read, decide and act where the rules can\u2019t be written down in advance.",
        ],
        table: {
          caption: "At a glance",
          head: ["", "Workflow automation", "RPA", "AI agents"],
          rows: [
            ["How it works", "Connects apps through their APIs and runs fixed rules", "Replays clicks and keystrokes in an application\u2019s screens", "A language model reads the input, decides, and calls tools to act"],
            ["Best for", "Predictable steps between modern apps", "Old or closed systems with no API", "Unstructured input: emails, documents, chat, judgement calls"],
            ["Weak at", "Anything that needs judgement", "Screens that change; speed", "Being right every time: it needs limits and review"],
            ["Example", "A website form creates a CRM contact and sends a WhatsApp reply", "Copying orders from a legacy portal into an ERP every night", "Reading supplier emails, extracting the order and drafting a reply"],
            ["Upkeep", "Low: mostly when an app changes its API", "High: a screen change can break it", "Moderate: reviewing mistakes and adjusting rules"],
          ],
        },
      },
      {
        heading: "How to choose for a given task",
        body: ["Ask three questions, in this order:"],
        list: [
          "Can you write the rule down completely? Use workflow automation.",
          "Does the system have no API, and no prospect of one? Use RPA, or a browser agent.",
          "Does the task need reading, judgement or handling unexpected input? Use an AI agent, with human approval where mistakes are costly.",
        ],
        after: ["When more than one answer applies, the earlier one is usually cheaper and more reliable. Use AI only for the part that needs it."],
      },
      {
        heading: "Most real processes combine them",
        body: [
          "Take supplier invoices. An AI agent reads each PDF and extracts the supplier, amounts and order number. Workflow automation checks those against the purchase order in your accounting system and posts the matches. Anything that doesn\u2019t match goes to a person for approval. If the supplier\u2019s portal has no API, a browser agent downloads the invoices first.",
          "Each tool does the part it is best at. See [data and document automation](/services/data-document-automation) for how we build this kind of process.",
        ],
      },
      {
        heading: "Where browser agents fit",
        body: [
          "A browser agent is the AI version of RPA. Instead of replaying recorded clicks, it reads the page and works out what to do, so small layout changes don\u2019t break it. It is slower and costs more per run than an API call, so use it only where no API exists. More on [browser agent development](/services/browser-agent-development).",
        ],
      },
      {
        heading: "Common mistakes",
        body: ["Most automation problems come from a handful of choices:"],
        list: [
          "Using AI for steps a fixed rule would handle more cheaply and reliably",
          "Building RPA on top of a system that has an API nobody checked for",
          "Letting an agent act on money or customers without an approval step",
          "Automating a process before fixing it, which only makes a bad process run faster",
          "Launching without anyone responsible for monitoring and fixes",
        ],
      },
    ],
    faqs: [
      { q: "Are AI agents replacing RPA?", a: "For many tasks, yes: browser agents cope with screens that change, and where an API exists neither is needed. RPA still suits stable, high-volume screen work, where its predictability is an advantage." },
      { q: "Are AI agents more expensive to run than workflow automation?", a: "Per run, usually yes, because each run calls a language model that is billed per use. That is why the cheapest designs use AI only for the steps that need it." },
      { q: "Which one should we start with?", a: "With the task, not the technology. List the steps, mark the ones that follow a fixed rule, and automate those first." },
    ],
    related: ["workflow-automation", "ai-agent-development", "business-process-automation"],
  },
  {
    slug: "zapier-vs-make-vs-n8n-vs-custom-code",
    title: "Zapier, Make, n8n or custom code? Choosing an automation platform",
    description: "How the main automation platforms differ on billing, self-hosting, code and AI agents, when custom code is the better choice, and the questions that decide it.",
    category: "Comparison",
    published: "2026-12-22",
    disclosure: "Walkover, the company behind MisterMake, makes viaSocket, one of the platforms compared here. Every platform fact below is taken from the vendor\u2019s own website, checked on 22 December 2026, and we build on other platforms when they fit better.",
    sections: [
      {
        heading: "The short answer",
        body: ["Each platform leans a different way:"],
        list: [
          "Zapier: the quickest start for non-technical teams, with the largest app directory of the four",
          "Make: a visual canvas for scenarios with many branches, at a low entry price",
          "n8n: when you need to self-host and keep data on your own servers, and have technical people to run it",
          "viaSocket: when you are building a product or AI agent that needs to connect to and act in many apps",
          "Custom code: when volume is high, the logic is complex, or no platform supports the system well",
        ],
      },
      {
        heading: "How the platforms differ",
        body: ["The differences that most often decide the choice:"],
        table: {
          caption: "As published on each vendor\u2019s website, 22 December 2026",
          head: ["", "Zapier", "Make", "n8n", "viaSocket"],
          rows: [
            ["Builder", "Step-by-step Zap editor", "Visual scenario canvas", "Visual node canvas", "Step-by-step workflow"],
            ["Billed on", "Tasks", "Credits", "Workflow executions", "Tool calls"],
            ["Free option", "Free plan, 100 tasks a month", "Free plan, 1,000 credits a month", "Free self-hosted Community Edition; cloud plans are paid", "Free Starter plan"],
            ["Self-hosting", "Not offered on its site", "Cloud, with an on-premise agent on Enterprise", "Yes, under a fair-code licence", "Not offered on its site"],
            ["Code steps", "JavaScript and Python", "JavaScript and Python, on paid plans", "JavaScript and Python", "JavaScript"],
            ["AI agents", "Zapier Agents", "Make AI Agents (beta)", "AI Agent node, with human approval steps", "Agent steps; positioned as the connection layer for AI agents"],
            ["MCP", "Yes", "Yes", "Yes, as server and client", "Yes, through Mushrooms"],
          ],
        },
        after: ["App counts are left out on purpose: several vendors quote different figures on different pages. Check each platform\u2019s directory for the exact apps you use."],
      },
      {
        heading: "Pricing basics",
        body: [
          "Because each platform bills on a different unit, compare them on your real monthly volume, not on the plan price. A workflow that runs ten steps a thousand times a month costs very differently on a per-task plan than on a per-execution one.",
          "Starting paid prices, as listed on 22 December 2026: Zapier from $19.99 a month billed annually; Make from $9 a month; n8n cloud from \u20ac20 a month billed annually; viaSocket Pro from $15 a month billed annually. Prices and limits change often, so check the pricing pages linked below before you decide.",
        ],
      },
      {
        heading: "When custom code is the better choice",
        body: ["A platform is the right default. Custom code earns its place when:"],
        list: [
          "Volume is high enough that per-task or per-execution fees exceed the cost of hosting your own code",
          "The logic or data transformation is too complex to maintain as a diagram",
          "A system has an unusual API, or none, that no platform supports well",
          "Data must stay in a specific place, under rules a hosted platform can\u2019t meet",
          "The automation is part of your own product rather than your back office",
        ],
        after: ["Custom code still needs someone to host, monitor and maintain it, so budget for that. See [custom software development](/services/custom-software-development) and [deployment and hosting](/services/deployment-hosting)."],
      },
      {
        heading: "Questions that decide it",
        body: ["Answer these before choosing:"],
        list: [
          "Who will build it, and who will maintain it when an app changes?",
          "Where must the data be stored and processed?",
          "Roughly how many runs, and steps per run, a month?",
          "Do AI agents need to act in your apps, or only answer?",
          "Are all the apps you need in the platform\u2019s directory, with the actions you need?",
        ],
      },
      {
        heading: "How we choose",
        body: [
          "We choose per project. We use viaSocket where it fits, because we know it deeply and can extend it. We use another platform when you already run on it or it suits the job better, and custom code when neither does. Either way, the result is yours. More on [system integration](/services/system-integration).",
        ],
      },
      {
        heading: "Sources",
        body: ["Pricing and feature pages used for this comparison, all checked on 22 December 2026:"],
        list: [
          "[Zapier pricing](https://zapier.com/pricing) and [Zapier Agents](https://zapier.com/agents)",
          "[Make pricing](https://www.make.com/en/pricing) and [Make](https://www.make.com/en)",
          "[n8n pricing](https://n8n.io/pricing/) and [n8n licence](https://github.com/n8n-io/n8n/blob/master/LICENSE.md)",
          "[viaSocket pricing](https://viasocket.com/pricing) and [Mushrooms](https://mushrooms.viasocket.com/)",
        ],
      },
    ],
    faqs: [
      { q: "Which automation platform is cheapest?", a: "It depends on your volume, because each one bills on a different unit: tasks, credits, executions or tool calls. Price your real monthly runs on each before deciding." },
      { q: "Can we self-host our automations?", a: "Of these four, n8n is the one that offers self-hosting: its Community Edition is free to self-host under a fair-code licence that limits use to your own internal business purposes. Custom code can also run on your own servers." },
      { q: "Can we move to a different platform later?", a: "Yes, but workflows don\u2019t transfer between platforms; they have to be rebuilt. Keeping a written description of what each workflow does makes a move much easier." },
    ],
    related: ["system-integration", "workflow-automation", "api-development"],
  },
  {
    slug: "how-to-automate-repetitive-tasks-in-a-business",
    title: "How to automate repetitive tasks in a business",
    description: "A practical, five-step method for finding the repetitive work worth automating, choosing the right approach, and keeping automations reliable.",
    category: "Business automation",
    published: "2026-12-21",
    sections: [
      { heading: "Start with a list, not a tool", body: ["Most automation projects fail because they start with a platform instead of a problem. Spend one week asking each team to note every task they do more than twice that involves moving information from one place to another."] },
      { heading: "Score each task", body: ["For every task, estimate three things: how often it happens, how long it takes, and what goes wrong when it's done incorrectly. High-frequency, rule-based, error-prone tasks are your first candidates."], list: ["Frequency × time = hours you get back", "Error cost = risk you remove", "Number of systems involved = build effort"] },
      { heading: "Pick the simplest approach that works", body: ["Not every task needs AI. A task with fixed rules — \"when a form is submitted, create a CRM record\" — is best handled by workflow automation. Use AI only where judgement or unstructured text is involved, such as reading an email to decide where it belongs."], list: ["Fixed rules → workflow automation", "Moving data between systems → integration", "Reading or deciding → AI agent with human review", "No suitable tool exists → a small custom application"] },
      { heading: "Design for exceptions", body: ["The difference between a demo and a dependable automation is what happens when something unexpected arrives. Every automation should have a defined route for errors: retry, then alert a named person."] },
      { heading: "Assign an owner", body: ["Automations break when apps change their APIs or processes evolve. Decide upfront who monitors failures and handles change requests — an internal owner or a managed service."] },
    ],
    related: ["workflow-automation", "business-process-automation", "managed-automation"],
  },
  {
    slug: "how-to-connect-different-business-applications",
    title: "How to connect different business applications without replacing them",
    description: "How integrations work, the decisions that make them trustworthy, and when to use a platform versus custom API work.",
    category: "System integration",
    published: "2026-12-21",
    sections: [
      { heading: "You probably don't need a new system", body: ["When teams complain that tools don't talk to each other, the instinct is to buy one platform that does everything. That's expensive and disruptive. Connecting the tools you already use is usually faster and keeps what works."] },
      { heading: "Decide the source of truth", body: ["For each type of record — customer, order, invoice, product — choose the one system that owns it. Other systems read from it or receive updates. Without this decision, two-way syncs overwrite each other."] },
      { heading: "Choose sync direction and timing", body: ["Some data must move instantly (a new order), some can sync hourly (stock levels), and some only nightly (reporting). Real-time everything adds cost and failure points."] },
      { heading: "Platform or custom?", body: ["Integration platforms like viaSocket connect thousands of apps with managed authentication and retries, and cover most needs. Custom API work makes sense for in-house systems, unusual data transformations or very high volume."] },
      { heading: "Monitor the connection", body: ["Integrations fail quietly. Log every sync, alert on repeated failures and reconcile counts periodically so data drift is caught before it becomes a reporting problem."] },
    ],
    related: ["system-integration", "api-development", "workflow-automation"],
  },
  {
    slug: "how-to-implement-ai-in-an-existing-business",
    title: "How to implement AI in an existing business",
    description: "A grounded approach to AI adoption: choosing use cases, connecting AI to your systems safely, and keeping people in control.",
    category: "AI implementation",
    published: "2026-12-21",
    sections: [
      { heading: "Begin with a process, not a model", body: ["The question isn't \"which AI should we use?\" but \"which work involves reading, writing or deciding that takes people too long?\" Good first use cases are narrow, frequent and easy to check."], list: ["Classifying and routing incoming requests", "Drafting replies from a knowledge base", "Extracting fields from documents", "Summarising calls, tickets or records"] },
      { heading: "Connect AI to where work happens", body: ["A chatbot in a separate tab creates copy-paste work. Real value comes when AI can read approved data and take permitted actions in your apps — through APIs, integration platforms or the Model Context Protocol (MCP)."] },
      { heading: "Put guardrails in from day one", body: ["Decide what the AI may read, what it may change, and which actions need a human yes. Log every run. This is what lets leadership approve wider rollout."] },
      { heading: "Measure against the old way", body: ["Before launch, record how long the task takes and how often it goes wrong. After launch, compare. Review a sample of outputs every week at first."] },
      { heading: "Plan for change", body: ["Models, prices and your own processes change. Keep the architecture model-agnostic and assign someone to review quality and cost regularly."] },
    ],
    related: ["ai-implementation", "ai-agent-development", "ai-monitoring-maintenance"],
  },
  {
    slug: "how-to-automate-customer-support",
    title: "How to automate customer support without frustrating customers",
    description: "Which support work to automate, how to ground AI answers in your own knowledge, and how to hand off to humans well.",
    category: "Customer operations",
    published: "2026-12-21",
    sections: [
      { heading: "Find the repeat questions", body: ["Export a few months of tickets and group them by topic. In most businesses a handful of question types — order status, account access, policy questions — make up a large share of volume."] },
      { heading: "Answer from your data, not the internet", body: ["AI support answers should come only from approved sources: help articles, policies and live order or account data. If the answer isn't there, the assistant should say so and hand off."] },
      { heading: "Meet customers on their channel", body: ["Customers expect to use WhatsApp, SMS, email or chat. A communication platform such as MSG91 lets the same automation answer across channels."] },
      { heading: "Make the hand-off excellent", body: ["When a person takes over, they should see the full conversation and the details already collected. Customers should never repeat themselves."] },
      { heading: "Review weekly", body: ["Read a sample of automated conversations every week, fix wrong or outdated answers, and expand to new question types only once the current ones work well."] },
    ],
    related: ["customer-support-automation", "ai-agent-development", "sales-operations-automation"],
  },
];

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const words = (a: ArticleInput) =>
  [a.description, ...a.sections.flatMap((s) => [s.heading, ...s.body, ...(s.list ?? []), ...(s.after ?? []), ...(s.table ? [s.table.head, ...s.table.rows].flat() : [])]), ...(a.faqs ?? []).flatMap((f) => [f.q, f.a])]
    .map(plain).join(" ").split(/\s+/).filter(Boolean).length;

export const articles: Article[] = articleList.map((a) => ({ ...a, readMinutes: Math.max(2, Math.round(words(a) / 220)) }));

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
/** Where an article lives. */
export const articleHref = (a: Article) => a.path ?? `/insights/${a.slug}`;
/** Articles served by /insights/[slug] (pillar guides have their own route). */
export const insightArticles = articles.filter((a) => !a.path);
