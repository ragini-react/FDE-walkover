/**
 * Walkover product ecosystem. Every description is taken from the product's
 * official site (fetched 21 Dec 2026). See docs/RESEARCH.md for sources.
 * Logo marks were downloaded from each product's own website on 22 Dec 2026
 * (favicon or app icon) and are shown unaltered, in their own colours.
 */
export type ProductStatus = "Live" | "Beta" | "Early access";

export type Product = {
  id: string;
  name: string;
  url: string;
  /** Official full wordmark, where one is published. */
  logo?: string;
  category: string;
  /** Official positioning, quoted or closely paraphrased. */
  official: string;
  capabilities: string[];
  /** How MisterMake uses it when building a customer solution. */
  role: string;
  status: ProductStatus;
  /** Official square logo mark, taken from the product's own website (favicon / app icon). */
  mark: string;
  /** How the Walkover relationship is evidenced. */
  relationship: string;
};

export const products: Product[] = [
  {
    id: "viasocket",
    mark: "/logos/marks/viasocket.svg",
    name: "viaSocket",
    url: "https://viasocket.com/",
    logo: "/logos/viasocket.svg",
    category: "Integrations & automation",
    official: "Integration layer for products and AI agents, connecting 2,300+ apps.",
    capabilities: [
      "2,300+ app connectors with managed OAuth",
      "Triggers, webhooks and polling with retries",
      "Custom connectors via Plug Builder",
      "Action schemas that AI agents can call as tools",
    ],
    role: "Connects a customer's existing apps and runs the workflows between them — the backbone of most automation projects.",
    status: "Live",
    relationship: "Walkover product (walkover.in/products; © Walkover Web Solutions Pvt Ltd)",
  },
  {
    id: "gtwy",
    mark: "/logos/marks/gtwy.png",
    name: "GTWY",
    url: "https://gtwy.ai/",
    category: "AI agent platform",
    official: "Managed AI platform for agents, RAG and chatbots — ship AI agents inside your product.",
    capabilities: [
      "Agent builder with model choice and fallback routing",
      "Per-customer isolation and scoped tokens",
      "2,000+ integrations for agent tools",
      "Usage API and exportable agent configurations",
    ],
    role: "Runs the AI agents we build — model routing, knowledge retrieval and tool access in one managed layer.",
    status: "Live",
    relationship: "\"Built by Walkover\" (gtwy.ai footer)",
  },
  {
    id: "msg91",
    mark: "/logos/marks/msg91.svg",
    name: "MSG91",
    url: "https://msg91.com/",
    logo: "/logos/msg91.svg",
    category: "Customer communication",
    official: "Cloud communication platform: APIs for WhatsApp, SMS, RCS, email, voice and authentication.",
    capabilities: [
      "SMS, WhatsApp, RCS, email, voice and push",
      "OTP and authentication",
      "Hello — ticketing and chat for support teams",
      "Campaigns and segmentation",
    ],
    role: "Delivers notifications, OTPs and two-way customer conversations from the workflows and agents we build.",
    status: "Live",
    relationship: "Walkover's first product, launched 2010 (walkover.in/about)",
  },
  {
    id: "embarko",
    mark: "/logos/marks/embarko.svg",
    name: "Embarko",
    url: "https://embarko.ai/",
    logo: "/logos/embarko.png",
    category: "App hosting",
    official: "A team workspace for everything people build with AI — host pages, static sites and server apps.",
    capabilities: [
      "Hosting for static sites and single-process server apps",
      "Custom domains with HTTPS",
      "Secrets, cron-scheduled routes, logs",
      "Rollback to recent builds",
    ],
    role: "Puts the internal tools and web apps we build into production, quickly and with a custom domain.",
    status: "Live",
    relationship: "Walkover product (walkover.in/products)",
  },
  {
    id: "50agents",
    mark: "/logos/marks/50agents.png",
    name: "50agents",
    url: "https://50agents.com/",
    category: "AI agents & browser agents",
    official: "\"Tell it how you work.\" Its AI builds automations, AI agents, browser agents and apps across 2,300+ apps.",
    capabilities: ["Automations and AI agents described in plain language", "Browser agents that work in real web apps", "Runs on viaSocket's 2,300+ app connections"],
    role: "Used for agent workflows and browser-based tasks where no API exists.",
    status: "Live",
    relationship: "\"A product from viaSocket\" (50agents.com); listed on walkover.in/products",
  },
  {
    id: "m91",
    mark: "/logos/marks/m91.svg",
    name: "M91",
    url: "https://m91.msg91.com/",
    category: "Human in the loop",
    official: "Give AI agents and software a way to reach humans.",
    capabilities: ["Human approvals for AI agent actions", "Alerts that escalate to a phone call until answered", "SDK, HTTP API and signed callbacks", "Works with viaSocket, n8n, Zapier, LangChain and more"],
    role: "Adds human approval and escalation: when an agent or workflow needs a person, M91 makes sure someone answers.",
    status: "Beta",
    relationship: "\"Built by MSG91\" (m91.msg91.com); listed on walkover.in/products",
  },
  {
    id: "mushrooms",
    mark: "/logos/marks/mushrooms.svg",
    name: "Mushrooms",
    url: "https://mushrooms.viasocket.com/",
    logo: "/logos/mushrooms.png",
    category: "MCP for AI tools",
    official: "Power up your AI with 2,000+ apps — connect any MCP client through one URL.",
    capabilities: ["One MCP URL per cluster of apps", "Per-action permissions and OAuth", "Action logs"],
    role: "Lets AI assistants such as Claude or ChatGPT take permitted actions in a customer's apps through MCP.",
    status: "Live",
    relationship: "viaSocket product (mushrooms.viasocket.com); listed on walkover.in/products",
  },
  {
    id: "giddh",
    mark: "/logos/marks/giddh.svg",
    name: "Giddh",
    url: "https://giddh.com/",
    logo: "/logos/giddh.svg",
    category: "Accounting",
    official: "All-in-one accounting software: ledgers, GST, invoicing, inventory and bank reconciliation.",
    capabilities: ["GST filing, e-invoicing and invoicing", "Multi-currency and bank reconciliation", "Inventory", "Public API, Tally sync, Shopify integration"],
    role: "Used where a solution needs accounting, invoicing or GST workflows — and integrated when it is the customer's ledger.",
    status: "Live",
    relationship: "Walkover product since 2016 (walkover.in/about)",
  },
  {
    id: "docstar",
    mark: "/logos/marks/docstar.png",
    name: "DocStar",
    url: "https://docstar.io/",
    category: "API documentation",
    official: "Your agent writes the docs. Every agent can use them.",
    capabilities: ["API docs generated from code", "llms.txt, markdown and a hosted MCP server", "OpenAPI 3 export", "Drift detection via GitHub"],
    role: "Documents the APIs we build so developers and AI agents can use them — and keeps the docs in sync with code.",
    status: "Live",
    relationship: "Listed in the Walkover ecosystem brief; used for docs.msg91.com",
  },
  {
    id: "ekamula",
    mark: "/logos/marks/ekamula.svg",
    name: "Ekamula",
    url: "https://ekamula.com/",
    category: "Shared AI memory",
    official: "Shared AI memory for teams and organisations.",
    capabilities: ["One memory shared across AI apps via MCP", "Memory organised by product, team and project", "Per-note access control"],
    role: "Remembers your business, so nothing is explained twice — giving AI agents durable, permissioned context.",
    status: "Early access",
    relationship: "Listed in the Walkover ecosystem brief",
  },
  {
    id: "liliphant",
    mark: "/logos/marks/liliphant.svg",
    name: "Liliphant",
    url: "https://liliphant.com/",
    category: "Conversation intelligence",
    official: "Conversation intelligence — \"what matters now\".",
    capabilities: ["Keeps track of conversations, decisions and commitments"],
    role: "Keeps track of conversations, decisions and commitments. Not yet offered in customer projects while its public capabilities are confirmed.",
    status: "Early access",
    relationship: "Walkover product (walkover.in/products)",
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
/** Products we actively use in delivery (excludes ones not yet ready for customer projects). */
export const deliveryProducts = products.filter((p) => p.id !== "liliphant");
