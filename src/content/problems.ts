export type Problem = {
  id: string;
  title: string;
  hook: string;
  examples: string[];
  solutions: string[];
  /** What businesses usually try first, and what it costs them. */
  usual: { name: string; cost: string }[];
  /** Product ids (content/products.ts) the solution is usually built with. */
  builtWith: string[];
  services: string[];
};

export const problems: Problem[] = [
  {
    id: "manual-work",
    title: "Repetitive manual work",
    hook: "Your team copies, pastes and re-types the same information every day.",
    examples: ["Manual data entry", "Spreadsheet updates", "Weekly reports rebuilt by hand", "Approvals chased over chat", "Internal notifications sent manually"],
    solutions: ["Workflow automation", "AI agents", "Scheduled processes", "Custom internal tools"],
    usual: [{ name: "Hire more people to keep up", cost: "Cost grows as fast as you do" }, { name: "Buy another tool for each task", cost: "More logins, and more copying between them" }],
    builtWith: ["viasocket", "50agents", "embarko"],
    services: ["workflow-automation", "business-process-automation", "browser-agent-development", "ai-agent-development"],
  },
  {
    id: "disconnected-software",
    title: "Disconnected software",
    hook: "Your CRM, accounting and support tools don't talk to each other.",
    examples: ["Duplicate customer records", "CSV exports to move data", "Sales and finance disagree on numbers", "Data spread across platforms"],
    solutions: ["System integration", "API integration", "viaSocket workflows", "Unified dashboards"],
    usual: [{ name: "Reconcile exports in spreadsheets every week", cost: "Numbers are out of date the day they are ready" }, { name: "Replace everything with one big ERP", cost: "Years to roll out, and your team fights it" }],
    builtWith: ["viasocket", "msg91", "embarko"],
    services: ["system-integration", "api-development", "business-intelligence"],
  },
  {
    id: "slow-customer-ops",
    title: "Slow customer operations",
    hook: "Customers wait for answers your team has given a hundred times.",
    examples: ["Slow first responses", "Repetitive support questions", "Enquiries routed by hand", "Customer context scattered"],
    solutions: ["AI support agents", "WhatsApp, SMS and email automation via MSG91", "Smart routing", "Human escalation"],
    usual: [{ name: "Build a bigger support team", cost: "Cost rises every month" }, { name: "Put a generic chatbot on the website", cost: "Customers can tell, and leave" }],
    builtWith: ["gtwy", "msg91", "m91"],
    services: ["customer-support-automation", "ai-agent-development"],
  },
  {
    id: "sales-marketing",
    title: "Leaky sales and marketing",
    hook: "Leads go cold because follow-ups depend on someone remembering.",
    examples: ["Late follow-ups", "Manual lead qualification", "CRM data entry", "Pipeline reports by hand"],
    solutions: ["Lead routing", "AI-assisted qualification", "Automated follow-ups", "CRM automation"],
    usual: [{ name: "Hire more sales reps", cost: "More leads lost between more people" }, { name: "Buy a bigger CRM", cost: "Only as good as what someone types into it" }],
    builtWith: ["viasocket", "gtwy", "msg91"],
    services: ["sales-operations-automation", "workflow-automation"],
  },
  {
    id: "documents-data",
    title: "Documents and data processing",
    hook: "Invoices, forms and PDFs are read and keyed in by people.",
    examples: ["Manual invoice handling", "Information extraction from documents", "Scattered business information", "Manual reporting"],
    solutions: ["AI document processing", "Data pipelines", "Automated reports", "Knowledge systems"],
    usual: [{ name: "Hire people for data entry", cost: "A salary for copy and paste" }, { name: "Buy generic scanning software", cost: "Someone still checks and files every page" }],
    builtWith: ["gtwy", "viasocket", "giddh"],
    services: ["data-document-automation", "business-intelligence"],
  },
  {
    id: "software-limits",
    title: "Software that doesn't fit",
    hook: "Your tools can't do what the business needs, so people work around them.",
    examples: ["Critical spreadsheets", "No tool for a unique process", "Partners need a portal", "A backend or API is missing"],
    solutions: ["Custom web applications", "Internal tools", "APIs and backends", "Databases and dashboards"],
    usual: [{ name: "Bend your process to an off-the-shelf tool", cost: "Your team pays for it every day" }, { name: "Hire an agency to build from scratch", cost: "High cost before anything works" }],
    builtWith: ["embarko", "viasocket", "gtwy"],
    services: ["custom-software-development", "custom-business-applications", "api-development"],
  },
  {
    id: "ai-adoption",
    title: "AI that never reaches production",
    hook: "You want to use AI but don't know where to start — or how to do it safely.",
    examples: ["Unclear use cases", "AI disconnected from business apps", "No access to company knowledge", "No approvals or oversight"],
    solutions: ["AI implementation", "Custom AI agents", "Knowledge retrieval", "Human-in-the-loop approvals"],
    usual: [{ name: "Give everyone a chatbot subscription", cost: "Answers in another tab, nothing done in your systems" }, { name: "Run a long AI pilot with consultants", cost: "A presentation, not a working system" }],
    builtWith: ["gtwy", "mushrooms", "m91"],
    services: ["ai-implementation", "ai-agent-development", "mcp-server-development", "process-assessment"],
  },
  {
    id: "run-manage",
    title: "Nobody owns it after launch",
    hook: "Automations break, integrations change and requirements keep moving.",
    examples: ["Silent automation failures", "Apps with no one to host them", "Undocumented workflows", "Change requests pile up"],
    solutions: ["Deployment and hosting", "Monitoring and alerts", "Maintenance", "Ongoing improvements"],
    usual: [{ name: "Ask whoever built it to fix it", cost: "If they are still around" }, { name: "Hire an engineer just to maintain it", cost: "A full salary for occasional fixes" }],
    builtWith: ["embarko", "m91", "docstar"],
    services: ["managed-automation", "deployment-hosting", "ai-monitoring-maintenance"],
  },
];
