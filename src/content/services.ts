export type Service = {
  slug: string;
  name: string;
  group: "AI" | "Automation" | "Integration" | "Software" | "Operations" | "Run";
  short: string;
  metaTitle: string;
  metaDescription: string;
  /** What is this service? */
  what: string;
  /** What business problem does it solve? */
  problem: string[];
  /** Who needs it? */
  who: string[];
  /** How MisterMake implements it. */
  how: { title: string; text: string }[];
  /** What the customer gets. */
  deliverables: string[];
  /** Illustrative use case — always labelled as an example on the page. */
  example: { title: string; before: string; after: string };
  /** Ongoing management, where relevant. */
  ongoing?: string;
  /** Concrete situations the service changes, shown as "What becomes possible". */
  possible?: { title: string; text: string }[];
  products: string[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "ai-agent-development",
    name: "AI Agent Development",
    group: "AI",
    short: "Custom AI agents that read, decide and act inside the tools your team already uses.",
    metaTitle: "AI Agent Development Company — Custom AI Agents for Business",
    metaDescription:
      "MisterMake designs, builds and manages custom AI agents for business operations — connected to your apps and data, with human approval where it matters.",
    what:
      "An AI agent is software that uses a large language model (LLM) to understand a request, look up the information it needs, and take actions in other systems — create a ticket, update a CRM record, draft a reply, file a document. We build agents around one clearly defined job, connect them to your real applications through APIs, and add guardrails so they only do what they are allowed to.",
    problem: [
      "Skilled people spend hours on judgement-light, repetitive work: triaging requests, looking things up, filling records.",
      "Off-the-shelf chatbots can talk but cannot act inside your systems.",
      "Teams want AI but have no safe way to give it access to business data.",
    ],
    who: [
      "Operations teams handling high volumes of similar requests",
      "Support and sales teams who need faster first responses",
      "Product companies that want agents inside their own software",
    ],
    how: [
      { title: "Define the job", text: "We write down exactly what the agent decides, what it may change, and when it must ask a person." },
      { title: "Connect tools", text: "We give the agent scoped tool access to your apps through integrations, using viaSocket or direct APIs." },
      { title: "Ground it in your data", text: "Knowledge retrieval over your documents and records so answers come from your sources, not guesses." },
      { title: "Add human approval", text: "High-impact actions are routed to a person for a yes/no before anything happens." },
      { title: "Measure and tune", text: "We log every run, review failures and improve prompts, tools and rules." },
    ],
    deliverables: [
      "A working agent connected to your systems",
      "Written scope: what it does, what it never does",
      "Approval and escalation rules",
      "Run logs and a review routine",
    ],
    example: {
      title: "Inbound request triage agent",
      before: "A coordinator reads every incoming email, works out what it is, and forwards it to the right team.",
      after: "An agent classifies each email, extracts the key details, creates the record in the right system and assigns it. Unclear cases go to the coordinator with a suggested action.",
    },
    ongoing: "We monitor agent runs, review mistakes, update tools when your apps change, and adjust rules as your process evolves.",
    possible: [
      { title: "Customer service at any hour", text: "Every customer gets a correct answer in seconds, in their language, and hard cases reach the right person." },
      { title: "A sales team that never forgets", text: "Every enquiry is answered, qualified and followed up until it becomes a meeting or a clear no." },
      { title: "Your business, on call", text: "Staff ask in plain words and get answers from your own policies, prices and history." },
      { title: "Work done, not just talked about", text: "The agent books, updates, sends and records, in the systems you already use." },
    ],
    products: ["gtwy", "viasocket", "m91", "mushrooms", "ekamula"],
    related: ["ai-implementation", "ai-monitoring-maintenance", "customer-support-automation"],
  },
  {
    slug: "business-process-automation",
    name: "Business Process Automation",
    group: "Automation",
    short: "Redesign and automate complete processes end to end — not just single tasks.",
    metaTitle: "Business Process Automation Services & Solutions",
    metaDescription:
      "End-to-end business process automation: we map how work flows today, remove manual steps, and build automation that connects people, approvals and software.",
    what:
      "Business process automation (BPA) looks at a whole process — order to cash, onboarding, procurement, claims — and removes the manual hand-offs between steps. It combines workflow automation, integrations, approvals, documents and sometimes AI into one reliable flow.",
    problem: [
      "Processes depend on people remembering to pass work along.",
      "Nobody can see where a request is stuck.",
      "The same information is typed into three different places.",
    ],
    who: ["Founders whose operations are outgrowing spreadsheets", "COOs and operations heads", "Finance, HR and procurement teams"],
    how: [
      { title: "Map the current process", text: "We sit with the people who do the work and document every step, hand-off and exception." },
      { title: "Decide what to automate", text: "Not everything should be automated. We prioritise by time saved, error risk and effort." },
      { title: "Build the flow", text: "Triggers, approvals, notifications and system updates are connected into one process." },
      { title: "Handle exceptions", text: "Edge cases get explicit routes to a person instead of failing silently." },
    ],
    deliverables: ["Process map (before and after)", "Automated workflow in production", "Exception handling and alerts", "Documentation your team can read"],
    example: {
      title: "Employee onboarding",
      before: "HR emails IT for accounts, finance for payroll, and the manager for a laptop — then chases each one.",
      after: "One form starts the process. Accounts, payroll entry and equipment requests are created automatically, and HR sees a single status view.",
    },
    ongoing: "As policies, tools and teams change, we update the process so it keeps matching how you actually work.",
    possible: [
      { title: "From order to cash", text: "An order moves from enquiry to dispatch to payment without anyone retyping it." },
      { title: "Decisions that don't wait", text: "Approvals reach the right person with everything they need, and the decision is recorded." },
      { title: "Growth without more admin", text: "New branches and partners plug into the same system instead of new spreadsheets." },
    ],
    products: ["viasocket", "msg91", "m91"],
    related: ["workflow-automation", "managed-automation", "process-assessment"],
  },
  {
    slug: "workflow-automation",
    name: "Workflow Automation",
    group: "Automation",
    short: "Triggers, actions and schedules that move data between apps without anyone copying and pasting.",
    metaTitle: "Workflow Automation Services — Automate Repetitive Tasks",
    metaDescription:
      "Workflow automation services that remove copy-paste work: triggers, actions, schedules and notifications across 2,300+ apps, built and maintained by MisterMake.",
    what:
      "Workflow automation is the task-level layer: when something happens in one app (a form is submitted, a payment arrives, a row is added), something else happens automatically in another. It is the fastest way to remove repetitive digital chores.",
    problem: ["Copying data between tools by hand", "Reminders and notifications sent manually", "Reports rebuilt every week from the same sources"],
    who: ["Small teams with no in-house engineers", "Growing companies using many SaaS tools", "Any team with a recurring spreadsheet chore"],
    how: [
      { title: "List the chores", text: "We collect the repetitive tasks your team does every day and week." },
      { title: "Build on an integration platform", text: "Most workflows run on viaSocket, which connects 2,300+ apps with managed authentication." },
      { title: "Write custom steps where needed", text: "When an app has no ready connector, we write the API call or a custom step." },
      { title: "Add retries and alerts", text: "Failures retry automatically and notify a person if they keep failing." },
    ],
    deliverables: ["Live workflows", "A list of every automation and what it does", "Failure alerts", "Handover walkthrough"],
    example: {
      title: "Lead capture to CRM",
      before: "Website enquiries arrive by email; someone copies them into the CRM and messages sales.",
      after: "Each enquiry is created in the CRM instantly, assigned by region, and the salesperson gets a WhatsApp notification.",
    },
    ongoing: "Apps change their APIs and your needs change. We keep workflows running and add new ones as you need them.",
    products: ["viasocket", "50agents", "msg91"],
    related: ["business-process-automation", "system-integration", "browser-agent-development", "managed-automation"],
  },
  {
    slug: "ai-implementation",
    name: "AI Implementation Services",
    group: "AI",
    short: "From \"we should use AI\" to AI that is connected, governed and actually used.",
    metaTitle: "AI Implementation Services — AI Implementation Partner",
    metaDescription:
      "MisterMake is an AI implementation partner: we find where AI helps your business, connect LLMs to your systems and data, and run it safely in production.",
    what:
      "AI implementation is the practical work of putting AI into an existing business: choosing the right use cases, connecting models to your data and applications, setting permissions and approvals, and getting your team to use it.",
    problem: [
      "You know AI could help but not where to start.",
      "AI tools sit apart from the applications where work happens.",
      "Leadership worries about data access, accuracy and control.",
    ],
    who: ["Leadership teams setting an AI direction", "Companies with pilots that never reached production", "Enterprises needing governance around AI"],
    how: [
      { title: "Find high-value use cases", text: "We review your processes and rank AI opportunities by value, risk and feasibility." },
      { title: "Choose models and architecture", text: "We pick suitable LLMs and design retrieval, tool access and fallbacks — model-agnostic by default." },
      { title: "Connect to your stack", text: "AI gets controlled access to the apps and data it needs, through MCP or APIs." },
      { title: "Govern and roll out", text: "Permissions, human approval, logging and training for the people who will use it." },
    ],
    deliverables: ["Prioritised AI use-case list", "Production AI workflows or agents", "Access and approval policy", "Team enablement"],
    example: {
      title: "AI assistant connected to company tools",
      before: "Staff paste information into a public chatbot and copy answers back into business apps.",
      after: "An internal assistant can read approved documents and perform permitted actions in the company's apps, with every action logged.",
    },
    ongoing: "Models and pricing change quickly. We review model choice, cost and quality and switch when it benefits you.",
    products: ["gtwy", "mushrooms", "ekamula", "viasocket"],
    related: ["ai-agent-development", "mcp-server-development", "process-assessment", "ai-monitoring-maintenance"],
  },
  {
    slug: "system-integration",
    name: "System Integration",
    group: "Integration",
    short: "Make your CRM, ERP, accounting, support and in-house systems share one version of the truth.",
    metaTitle: "System Integration Services — CRM, ERP & SaaS Integration",
    metaDescription:
      "System integration services that connect CRM, ERP, accounting, e-commerce and in-house software so data stays consistent and teams stop re-typing records.",
    what:
      "System integration connects separate applications so that a change in one is reflected in the others. It covers data mapping, sync direction, conflict rules and error handling — the details that decide whether an integration can be trusted.",
    problem: ["Duplicate customer records across tools", "Finance and sales disagree on numbers", "Teams export CSVs to move data between systems"],
    who: ["Companies running several core systems", "Businesses after a merger or tool change", "E-commerce brands syncing store, inventory and accounts"],
    how: [
      { title: "Inventory systems and data", text: "We list each system, what it owns, and which fields matter." },
      { title: "Design the sync", text: "Source of truth, sync direction, frequency and conflict rules are agreed in writing." },
      { title: "Build and backfill", text: "Integrations are built, historical data is reconciled, and duplicates are resolved." },
      { title: "Monitor", text: "Sync failures are logged and alerted so data drift is caught early." },
    ],
    deliverables: ["Integration design document", "Live integrations", "Data reconciliation", "Monitoring and alerting"],
    example: {
      title: "CRM ↔ accounting sync",
      before: "When a deal closes, someone recreates the customer in accounting software and raises the invoice by hand.",
      after: "Closing the deal creates the customer and a draft invoice automatically; payment status flows back to the CRM.",
    },
    ongoing: "We watch for failed syncs, API version changes and new fields, and keep the integration healthy.",
    possible: [
      { title: "One version of the truth", text: "Sales, accounts and operations stop arguing about whose numbers are right." },
      { title: "Customers kept in the loop", text: "Updates go out on WhatsApp, SMS or email the moment something changes." },
      { title: "Old and new, working together", text: "The software you can't replace connects to the tools you're adding." },
    ],
    products: ["viasocket", "giddh", "msg91"],
    related: ["api-development", "workflow-automation", "business-intelligence"],
  },
  {
    slug: "api-development",
    name: "API Integration & Development",
    group: "Integration",
    short: "Robust APIs and third-party API integrations, documented so humans and AI agents can use them.",
    metaTitle: "API Integration Services & Custom API Development",
    metaDescription:
      "Custom API development and API integration services: secure REST APIs, webhooks and third-party integrations, documented for developers and AI agents.",
    what:
      "APIs let software talk to software. We design and build APIs for your own systems, and integrate the third-party APIs your business depends on — payments, communication, logistics, government services and more.",
    problem: ["Partners or customers need programmatic access to your system", "A critical vendor has an API nobody has integrated", "Existing integrations break without warning"],
    who: ["SaaS companies exposing their product", "Businesses integrating vendors and partners", "Teams preparing systems for AI agents"],
    how: [
      { title: "Design the contract", text: "Resources, authentication, errors and versioning are specified first (OpenAPI)." },
      { title: "Build securely", text: "Authentication, rate limits, validation and logging are part of the first version, not an afterthought." },
      { title: "Document", text: "Docs, llms.txt and an MCP server so both developers and AI agents can use the API — DocStar can generate and maintain these." },
      { title: "Test", text: "Contract and integration tests run before every release." },
    ],
    deliverables: ["API specification", "Production API or integration", "Developer and AI-readable docs", "Automated tests"],
    example: {
      title: "Partner order API",
      before: "Distributors email orders as spreadsheets that staff re-enter.",
      after: "Distributors submit orders through a documented API; orders land directly in the order system with validation.",
    },
    ongoing: "We maintain versions, update integrations when vendors change, and keep documentation in sync with the code.",
    products: ["docstar", "msg91", "viasocket"],
    related: ["system-integration", "mcp-server-development", "custom-software-development", "deployment-hosting"],
  },
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    group: "Software",
    short: "Software built for the way your business works, when off-the-shelf tools do not fit.",
    metaTitle: "Custom Software Development Company",
    metaDescription:
      "Custom software development for businesses: web applications, backends, databases and APIs, designed around your process and maintained after launch.",
    what:
      "Custom software is built specifically for your requirements — web applications, backend services, databases and admin tools. We build it when buying a product would force you to change a process that gives you an edge, or when nothing on the market does the job.",
    problem: ["Existing software cannot do what the business needs", "Workarounds in spreadsheets have become critical systems", "You need a product, portal or backend but have no engineering team"],
    who: ["Businesses with a unique process", "Startups needing an engineering team", "Enterprises replacing fragile legacy tools"],
    how: [
      { title: "Agree the smallest useful version", text: "We scope the first release to the features that create value soonest." },
      { title: "Build in short cycles", text: "You see working software regularly and steer as we go." },
      { title: "Engineer for production", text: "Authentication, roles, audit logs, backups and tests are included." },
      { title: "Deploy and hand over", text: "We deploy, document and train — and stay on to maintain it if you want." },
    ],
    deliverables: ["Working application", "Source code and documentation", "Deployment and environments", "Maintenance plan"],
    example: {
      title: "Replacing a spreadsheet system",
      before: "A shared spreadsheet tracks hundreds of jobs; formulas break and two people overwrite each other.",
      after: "A small web app with roles, history and validation replaces it, and data is imported from the old sheet.",
    },
    ongoing: "Bug fixes, security updates, performance work and new features under an agreed maintenance arrangement.",
    products: ["embarko", "gtwy", "msg91"],
    related: ["custom-business-applications", "api-development", "deployment-hosting"],
  },
  {
    slug: "custom-business-applications",
    name: "Custom Business Applications & Internal Tools",
    group: "Software",
    short: "Dashboards, portals and internal tools that give each team exactly what it needs.",
    metaTitle: "Custom Internal Tools & Business Application Development",
    metaDescription:
      "We build custom internal tools and business applications — admin panels, portals, approval apps and dashboards — quickly, on top of your existing data.",
    what:
      "Internal tools are the small, focused applications teams use every day: an approval screen, a customer lookup, a field-staff app, a vendor portal. They sit on top of your existing data and remove the friction of working across many systems.",
    problem: ["Staff need five tabs open to answer one question", "Approvals happen in chat and get lost", "Partners or vendors have no self-service access"],
    who: ["Operations, finance and support teams", "Field and warehouse staff", "Companies with external partners"],
    how: [
      { title: "Start from one workflow", text: "Each tool is designed around one job and the people who do it." },
      { title: "Use existing data", text: "Tools read and write your current systems through integrations — no data migration required." },
      { title: "Ship quickly", text: "Small tools are built and deployed fast, often on Embarko hosting." },
    ],
    deliverables: ["Internal tool or portal", "Role-based access", "Hosting and domain", "Usage walkthrough"],
    example: {
      title: "Refund approval tool",
      before: "Refund requests arrive in chat; managers approve by emoji and finance has to search for them.",
      after: "A simple app lists pending refunds with order details pulled automatically; approval updates the payment system and notifies the customer.",
    },
    ongoing: "We extend tools as teams ask for changes and keep them working when underlying systems change.",
    possible: [
      { title: "A portal for your customers", text: "Customers place orders, track them and raise requests without calling anyone." },
      { title: "Software for your partners", text: "Dealers, distributors or franchisees work in one system you control." },
      { title: "From spreadsheets to a real system", text: "The sheets your business depends on become software that checks its own data." },
    ],
    products: ["embarko", "viasocket", "msg91"],
    related: ["custom-software-development", "business-intelligence", "deployment-hosting"],
  },
  {
    slug: "customer-support-automation",
    name: "Customer Support Automation",
    group: "Operations",
    short: "Faster answers for customers, fewer repetitive tickets for your team, and clean hand-off to humans.",
    metaTitle: "Customer Support Automation & Customer Service AI Agents",
    metaDescription:
      "Customer support automation with AI agents, WhatsApp, email and chat — grounded in your knowledge base, with human escalation for anything sensitive.",
    what:
      "Support automation answers common questions instantly, collects the details needed for everything else, routes tickets to the right person and keeps customers updated — across WhatsApp, email, SMS, voice and chat.",
    problem: ["Customers wait hours for simple answers", "Agents answer the same questions all day", "Tickets reach the wrong team and bounce around"],
    who: ["E-commerce and D2C brands", "SaaS support teams", "Service businesses with high enquiry volume"],
    how: [
      { title: "Analyse your tickets", text: "We find the questions that repeat most and what information resolves them." },
      { title: "Ground answers in your knowledge", text: "AI answers only from approved sources: help articles, policies, order data." },
      { title: "Connect channels", text: "WhatsApp, SMS, email and voice through MSG91; helpdesk through integrations." },
      { title: "Escalate cleanly", text: "Anything uncertain or sensitive goes to a person with full context attached." },
    ],
    deliverables: ["Support AI agent or automated flows", "Channel setup", "Escalation and routing rules", "Quality review routine"],
    example: {
      title: "\"Where is my order?\" automation",
      before: "Order-status questions are a large share of tickets and each requires an agent to look up the courier.",
      after: "Customers get the live status on WhatsApp instantly; delayed orders are flagged to an agent automatically.",
    },
    ongoing: "We review conversations, update answers when policies change and track resolution quality.",
    products: ["msg91", "gtwy", "m91", "viasocket"],
    related: ["ai-agent-development", "sales-operations-automation", "workflow-automation"],
  },
  {
    slug: "sales-operations-automation",
    name: "Sales & Operations Automation",
    group: "Operations",
    short: "No missed follow-ups, faster lead qualification, and reports that build themselves.",
    metaTitle: "Sales Automation Services & Lead Management Automation",
    metaDescription:
      "Sales automation and lead management: instant lead routing, AI-assisted qualification, automated follow-ups and CRM hygiene — built around your sales process.",
    what:
      "Sales and operations automation keeps the pipeline moving: leads are captured, enriched, qualified, assigned and followed up on time, and the CRM stays accurate without reps doing data entry.",
    problem: ["Leads go cold because nobody followed up", "Reps spend time on data entry instead of selling", "Pipeline reports are assembled by hand"],
    who: ["Sales teams of any size", "Founders doing sales themselves", "Revenue operations teams"],
    how: [
      { title: "Map the pipeline", text: "Stages, owners and follow-up rules are written down." },
      { title: "Automate capture and routing", text: "Every lead source feeds the CRM and is assigned instantly." },
      { title: "Qualify with AI", text: "AI summarises enquiries and scores fit using criteria you define; reps make the final call." },
      { title: "Automate follow-ups", text: "Timely, personalised reminders over email, SMS or WhatsApp — sent only to opted-in contacts." },
    ],
    deliverables: ["Lead routing and enrichment", "Follow-up sequences", "AI qualification summaries", "Automated pipeline reports"],
    example: {
      title: "Speed-to-lead",
      before: "Enquiries sit in a shared inbox until someone has time to look.",
      after: "Each enquiry is qualified and assigned within moments; if the owner does not respond in time, it escalates.",
    },
    ongoing: "We refine routing and qualification rules as the team, territories and products change.",
    products: ["viasocket", "msg91", "50agents"],
    related: ["customer-support-automation", "workflow-automation", "business-intelligence"],
  },
  {
    slug: "data-document-automation",
    name: "Data & Document Automation",
    group: "Automation",
    short: "Extract, check and file information from invoices, forms and PDFs automatically.",
    metaTitle: "AI Document Processing & Data Automation Services",
    metaDescription:
      "AI document processing and data automation: extract data from invoices, forms and PDFs, validate it, and send it to the right system — with human review for exceptions.",
    what:
      "Document automation uses AI to read documents — invoices, purchase orders, IDs, contracts, forms — extract the fields you need, validate them against rules and your records, and pass them to the right system.",
    problem: ["Staff key in invoice data by hand", "Documents are emailed around and lost", "Errors in extracted data cause payment or compliance issues"],
    who: ["Finance and accounts payable teams", "Logistics and procurement", "Any team processing forms at volume"],
    how: [
      { title: "Collect samples", text: "We gather real documents to understand variations and edge cases." },
      { title: "Extract and validate", text: "AI extraction plus rules: totals add up, vendors exist, dates are valid." },
      { title: "Review low-confidence cases", text: "Uncertain extractions go to a person for a quick check." },
      { title: "Post to systems", text: "Validated data is pushed into accounting, ERP or databases." },
    ],
    deliverables: ["Document processing pipeline", "Validation rules", "Human review queue", "Integration with destination systems"],
    example: {
      title: "Supplier invoice intake",
      before: "Invoices arrive as PDFs by email and are typed into accounting software.",
      after: "Invoices are read automatically, matched to purchase orders and posted as drafts; mismatches go to finance for review.",
    },
    ongoing: "We monitor accuracy, add new document formats and tune validation rules.",
    products: ["gtwy", "viasocket", "giddh"],
    related: ["business-intelligence", "business-process-automation", "ai-agent-development"],
  },
  {
    slug: "business-intelligence",
    name: "Business Intelligence & Reporting",
    group: "Software",
    short: "Reports that update themselves and dashboards people actually check.",
    metaTitle: "Automated Business Reporting & Dashboards",
    metaDescription:
      "Automate business reporting: pipelines that bring data from your tools into one place, dashboards that update themselves, and scheduled summaries.",
    what:
      "Business intelligence turns data scattered across tools into numbers you can trust. We build data pipelines, a reporting store and dashboards, and schedule summaries to arrive where your team already works.",
    problem: ["Weekly reports take a day to compile", "Different teams quote different numbers", "Decisions wait for someone to pull data"],
    who: ["Leadership teams", "Operations and finance", "Companies with data in many SaaS tools"],
    how: [
      { title: "Agree the metrics", text: "We define each metric once, with its source and calculation." },
      { title: "Build pipelines", text: "Data is pulled from your systems on a schedule into a reporting database." },
      { title: "Build dashboards and digests", text: "Dashboards for exploring, plus scheduled summaries on email or chat." },
    ],
    deliverables: ["Metric definitions", "Data pipelines", "Dashboards", "Scheduled reports"],
    example: {
      title: "Daily operations digest",
      before: "A manager exports data from three tools every morning to build a status sheet.",
      after: "A digest with yesterday's key numbers and exceptions arrives automatically at 9am.",
    },
    ongoing: "We maintain pipelines, add new data sources and adjust reports as questions change.",
    possible: [
      { title: "The business, at a glance", text: "One live screen replaces the reports someone builds by hand every week." },
      { title: "Know before it's a problem", text: "The right person hears about a slipping number the day it starts to slip." },
      { title: "Act where you look", text: "Approve, assign and fix things from the same screen you read them on." },
    ],
    products: ["viasocket", "embarko"],
    related: ["data-document-automation", "system-integration", "custom-business-applications"],
  },
  {
    slug: "deployment-hosting",
    name: "Application Deployment & Hosting",
    group: "Run",
    short: "We put your applications into production and keep them available.",
    metaTitle: "Application Deployment & Hosting Services",
    metaDescription:
      "Application deployment and hosting: environments, domains, HTTPS, secrets, scheduled jobs, logs and rollbacks — managed so your software stays available.",
    what:
      "Deployment is the work of getting software from a developer's machine to a reliable, secure environment your users can reach. We handle environments, domains, HTTPS, secrets, backups and monitoring — on Embarko, your cloud, or the platform that fits.",
    problem: ["An app works locally but nobody knows how to host it", "Deployments are manual and risky", "No one is watching when the app goes down"],
    who: ["Teams with AI-built or prototype apps", "Businesses without DevOps staff", "Companies consolidating scattered hosting"],
    how: [
      { title: "Choose the environment", text: "Embarko for web apps and tools, or your preferred cloud for larger systems." },
      { title: "Automate releases", text: "Repeatable deployments with logs and the ability to roll back." },
      { title: "Secure it", text: "HTTPS, custom domains, secrets management and access control." },
      { title: "Watch it", text: "Uptime and error monitoring with alerts to the right people." },
    ],
    deliverables: ["Production environment", "Deployment process", "Domain and HTTPS", "Monitoring and alerts"],
    example: {
      title: "From prototype to production",
      before: "A useful internal tool built with an AI coding assistant runs only on one person's laptop.",
      after: "The tool runs on a custom domain with HTTPS, secrets stored safely, daily jobs scheduled and rollbacks available.",
    },
    ongoing: "We handle updates, certificates, scaling and incident response under an agreed support arrangement.",
    products: ["embarko", "m91"],
    related: ["custom-software-development", "managed-automation", "ai-monitoring-maintenance"],
  },
  {
    slug: "managed-automation",
    name: "Managed Automation Services",
    group: "Run",
    short: "We own your automations after launch: monitoring, fixes, changes and new requests.",
    metaTitle: "Managed Automation Services — Workflow Automation Management",
    metaDescription:
      "Managed automation services: MisterMake monitors, fixes and improves your workflows, integrations and agents so you never have to manage the technology yourself.",
    what:
      "Automations are not set-and-forget. Apps change, credentials expire, processes evolve. A managed service means a named team owns your automations after launch and keeps them working.",
    problem: ["Automations break and nobody notices until customers complain", "The person who built them has left", "Small changes queue up because no one owns the system"],
    who: ["Businesses relying on automation for daily operations", "Teams without in-house automation engineers", "Companies that inherited undocumented workflows"],
    how: [
      { title: "Audit and document", text: "We inventory every automation, what it does and who depends on it." },
      { title: "Monitor", text: "Failures, slowdowns and unusual volumes trigger alerts to our team." },
      { title: "Fix and improve", text: "We resolve issues and handle change requests under an agreed scope and response time." },
      { title: "Report", text: "Regular summaries of what ran, what failed and what changed." },
    ],
    deliverables: ["Automation inventory", "Monitoring and alerting", "Agreed change-request process", "Regular service reports"],
    example: {
      title: "Taking over inherited workflows",
      before: "Dozens of workflows built over years by different people; when one fails, nobody knows what it does.",
      after: "Every workflow is documented and monitored, failures are fixed by an owning team, and new requests have a clear path.",
    },
    ongoing: "This service is ongoing management — scope, response times and reporting are agreed up front.",
    products: ["viasocket", "m91"],
    related: ["ai-monitoring-maintenance", "workflow-automation", "deployment-hosting"],
  },
  {
    slug: "ai-monitoring-maintenance",
    name: "AI Systems Monitoring & Maintenance",
    group: "Run",
    short: "Keep AI agents accurate, affordable and safe as models, data and processes change.",
    metaTitle: "AI Agent Management, Monitoring & Maintenance",
    metaDescription:
      "Managed AI services: we monitor AI agents for quality, cost and failures, review outputs, update models and keep human approval rules current.",
    what:
      "AI systems need ongoing attention: model updates change behaviour, data goes stale, costs creep, and edge cases appear. We monitor quality, cost and reliability and keep agents doing the right thing.",
    problem: ["AI output quality drifts and nobody measures it", "Model costs grow without visibility", "There is no process for reviewing AI mistakes"],
    who: ["Companies with AI agents in production", "Teams scaling from pilot to wide use", "Regulated businesses needing an audit trail"],
    how: [
      { title: "Log every run", text: "Inputs, tool calls, outputs and approvals are recorded." },
      { title: "Review samples", text: "Regular reviews of real outputs against agreed quality criteria." },
      { title: "Manage models and cost", text: "Model routing and fallbacks; switch models when quality or cost justifies it." },
      { title: "Escalate and alert", text: "Failures and uncertain cases reach a person promptly — M91 can ring until someone answers." },
    ],
    deliverables: ["Run logging and dashboards", "Quality review routine", "Cost reporting", "Incident and escalation process"],
    example: {
      title: "Keeping a support agent on track",
      before: "A support agent launched months ago; policies changed and some answers are now outdated.",
      after: "Monthly reviews flag outdated answers, the knowledge base is updated, and accuracy is tracked over time.",
    },
    ongoing: "Continuous by design — reviews, updates and reporting on an agreed cadence.",
    products: ["gtwy", "m91", "ekamula"],
    related: ["ai-agent-development", "managed-automation", "ai-implementation"],
  },
  {
    slug: "process-assessment",
    name: "Technology Consulting & Process Assessment",
    group: "AI",
    short: "A clear, prioritised plan of what to automate, integrate or build — and what to leave alone.",
    metaTitle: "Business Process Assessment & Technology Consulting",
    metaDescription:
      "A practical business process assessment: we review how your teams work, find where time and money are lost, and give you a prioritised technology plan.",
    what:
      "Before building anything, it helps to know where the real problems are. A process assessment reviews how work flows through your business, which tools you use, and where automation, integration, AI or custom software would make the biggest difference.",
    problem: ["Too many ideas and no clear priorities", "Previous tools were bought but not adopted", "Unclear what is worth automating"],
    who: ["Founders and leadership teams", "Companies planning a technology budget", "Businesses starting with AI"],
    how: [
      { title: "Interviews", text: "Short conversations with the people who do the work." },
      { title: "Systems review", text: "An inventory of tools, data and existing automations." },
      { title: "Opportunity ranking", text: "Each opportunity scored on value, effort and risk." },
      { title: "Roadmap", text: "A practical sequence of projects, starting with quick wins." },
    ],
    deliverables: ["Current-state process map", "Ranked opportunity list", "Recommended solution for each", "Phased roadmap"],
    example: {
      title: "Where should we start?",
      before: "A growing company knows operations are slow but cannot agree on what to fix first.",
      after: "A two-page roadmap lists five projects in order, with the expected effort and the team each one helps.",
    },
    products: [],
    related: ["ai-implementation", "business-process-automation", "custom-software-development"],
  },
  {
    slug: "browser-agent-development",
    name: "Browser Agents",
    group: "Automation",
    short: "Agents that work in the portals, supplier sites and older systems your team logs into every day, even when they offer no API.",
    metaTitle: "Browser Agent Development — Automate Portals and Websites Without an API",
    metaDescription:
      "We build browser agents that log in, fetch records, fill forms and file submissions in government portals, supplier sites and legacy systems with no API.",
    what:
      "A browser agent operates a website the way a person does: it logs in, navigates, reads what is on the screen, fills in forms and downloads files. We use it where a system offers no API or integration, so work in portals and older software can still be automated, with secure credentials, checks on every result and a person alerted when something looks wrong.",
    problem: [
      "Staff spend hours logging into portals to download statements or upload the same data.",
      "Government, bank and supplier sites offer no API to connect to.",
      "Older internal software can't be replaced, so people re-key data into it.",
    ],
    who: [
      "Finance and compliance teams filing on government or bank portals",
      "Operations teams checking supplier, marketplace or logistics sites",
      "Businesses running software that has no integration options",
    ],
    how: [
      { title: "Record the task", text: "We watch how your team does the task today, screen by screen, including the exceptions." },
      { title: "Build the agent", text: "The agent is built and run on your real portals, with credentials stored securely and never in the code." },
      { title: "Add checks", text: "Every run verifies its result, and detects when a site changes its layout so it fails safely instead of silently." },
      { title: "Schedule and alert", text: "Runs happen on a schedule or on demand, and a person is alerted on anything unusual." },
    ],
    deliverables: ["A working browser agent on your real portals", "Secure credential storage", "Run history with screenshots", "Alerts and a fallback for site changes"],
    example: {
      title: "Daily statement download",
      before: "Every morning, someone logs into four portals, downloads statements and uploads them to the accounting system.",
      after: "An agent logs in, fetches each statement, files it in accounting and flags any mismatch to finance before 9am.",
    },
    ongoing: "Websites change without warning. We watch every run, repair the agent when a site changes and add new portals as you need them.",
    possible: [
      { title: "Portals without a connection", text: "Log in, fetch records and file forms in systems nobody can connect to." },
      { title: "Daily checks, done", text: "Prices, statuses and statements are checked every day and reported." },
      { title: "Old systems, still useful", text: "Software you can't replace keeps working with everything new." },
    ],
    products: ["50agents", "viasocket", "m91"],
    related: ["workflow-automation", "data-document-automation", "managed-automation"],
  },
  {
    slug: "mcp-server-development",
    name: "MCP Servers: Your Product Inside AI Assistants",
    group: "AI",
    short: "Let AI assistants like Claude and ChatGPT use your product, data and systems safely, through the Model Context Protocol.",
    metaTitle: "MCP Server Development — Connect Your Product to Claude and ChatGPT",
    metaDescription:
      "We build and host MCP servers so AI assistants like Claude and ChatGPT can use your product and data safely, with clear permissions and a log of every action.",
    what:
      "The Model Context Protocol (MCP) is an open standard that lets AI assistants such as Claude and ChatGPT connect to outside tools and data. An MCP server describes what your product or system can do, and lets an assistant use it within the permissions you set. We design what assistants may see and do, build the server, host it and keep it maintained.",
    problem: [
      "Customers increasingly work inside AI assistants, and your product isn't there.",
      "Your team's assistants can't reach the CRM, tickets or records they need.",
      "Giving AI access to business data feels unsafe without clear controls.",
    ],
    who: [
      "SaaS companies that want their product usable from AI assistants",
      "Teams that want their assistants to work with internal systems",
      "Businesses that need AI access with permissions and an audit trail",
    ],
    how: [
      { title: "Decide what assistants may do", text: "We agree which data an assistant can read, which actions it can take, and which need a person's approval." },
      { title: "Build the server", text: "We build the MCP server on your API, or on connectors where they fit, with authentication for each user." },
      { title: "Test with real assistants", text: "We test it in the assistants your customers and team actually use, on real tasks." },
      { title: "Host and log", text: "The server is hosted, monitored and records every action an assistant takes." },
    ],
    deliverables: ["A hosted MCP server", "Permission rules for every action", "A log of every assistant action", "Documentation for developers and AI"],
    example: {
      title: "Support data in the team's assistant",
      before: "Support staff copy ticket and order details into an AI chat to get help drafting a reply.",
      after: "Their assistant looks up the ticket and order itself, drafts the reply, and only updates the ticket with the agent's approval.",
    },
    ongoing: "AI assistants and the protocol keep changing. We keep the server compatible, add actions as you need them and review the action log with you.",
    possible: [
      { title: "Your product, where customers work", text: "Customers use your features from the AI assistant they already use every day." },
      { title: "AI that knows your business", text: "Your team's assistants get safe access to your CRM, tickets and records." },
      { title: "In control", text: "You decide what an assistant can see and do, and every action is recorded." },
    ],
    products: ["mushrooms", "viasocket", "docstar", "m91"],
    related: ["ai-agent-development", "api-development", "ai-implementation"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const featuredServiceSlugs = [
  "ai-agent-development",
  "workflow-automation",
  "system-integration",
  "custom-software-development",
  "customer-support-automation",
  "data-document-automation",
  "custom-business-applications",
  "managed-automation",
];
