export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  { q: "What does MisterMake do?", a: "MisterMake, a forward deployed engineering team, helps businesses identify and solve technology and operational challenges by building custom AI agents, automating business processes, integrating software systems, developing custom applications and managing those solutions after deployment." },
  { q: "What business problems does MisterMake solve?", a: "Repetitive manual work, disconnected software, slow customer support, missed sales follow-ups, manual document processing, software that doesn't fit your process, AI projects that never reach production, and systems nobody maintains after launch." },
  { q: "Does MisterMake build custom AI agents?", a: "Yes. We build AI agents around a clearly defined job, connect them to your applications and data, and add human approval for high-impact actions. We also monitor and improve them after launch." },
  { q: "Can MisterMake automate our existing business processes?", a: "Yes. We map how the process works today, decide which steps are worth automating, and build automation that connects your people, approvals and software — with clear routes for exceptions." },
  { q: "Do we need to replace our current CRM or ERP?", a: "Usually not. Most projects work with the software you already have and connect it through integrations and APIs. We only recommend replacing a system when it genuinely blocks the outcome you want." },
  { q: "Can MisterMake integrate our existing software?", a: "Yes. We integrate CRMs, ERPs, accounting, e-commerce, support and in-house systems, using viaSocket's 2,300+ connectors where they fit and custom API work where they don't." },
  { q: "Can MisterMake build custom business applications?", a: "Yes — web applications, internal tools, portals, dashboards, APIs and backends, deployed and maintained by us if you want." },
  { q: "Does MisterMake manage solutions after deployment?", a: "Yes. Ongoing monitoring, fixes, updates and improvements are available under an agreed scope and response time." },
  { q: "Can startups work with MisterMake?", a: "Yes. Walkover, the company behind MisterMake, started in 2010 helping startups build what they had in mind, and we scope work so smaller teams can start with the highest-value project first." },
  { q: "Does MisterMake work with enterprise companies?", a: "Yes. We work within existing systems, security requirements and governance, and offer managed services with reporting." },
  { q: "Which technologies does MisterMake use?", a: "We use products built by Walkover, the company behind MisterMake — such as viaSocket, GTWY, MSG91, Embarko and M91 — where they fit, along with third-party platforms, cloud providers and LLMs when they are the better choice for you." },
  { q: "How do we start a project with MisterMake?", a: "Book a call with our team. We'll understand your business and the problem, our technical team evaluates the requirements, and we propose a practical solution with scope, cost and timeline." },
  { q: "How is a project scoped and priced?", a: "For the outcome, not for hours. Describe your problem and an engineer comes back with how we'd solve it and what it costs. We agree the price before any work starts, nothing is paid up front, and you pay once it's delivered and works the way you asked." },
  { q: "What counts as \"working\"?", a: "Before any work starts, the proposal sets out what the solution must do. We test it with your real data and real scenarios, and you sign off once it does what the proposal says. That sign-off is when payment is due." },
  { q: "Who is MisterMake for?", a: "Established businesses with real operations and little in-house engineering: manufacturers, D2C and e-commerce brands, healthcare and service businesses, and growing startups." },
  { q: "Will you push Walkover products on us?", a: "No. We use them where they're genuinely the best fit, and other tools when those are better for you." },
  { q: "Will we depend on you forever?", a: "No. What we build is yours. Ongoing improvement is there if you want it, not because you're locked in." },
  { q: "Do we need to understand the technology?", a: "No. You tell us what's slowing the business down. The technology is our job." },
  { q: "What happens after I send a brief?", a: "An engineer reads what you've shared, asks about anything that's unclear, and comes back with how we'd solve it and what it would cost. Nothing is built or charged until you agree." },
  { q: "How long does it take?", a: "It depends on what your business needs. We start with something small that works, usually measured in days or weeks rather than months, then build on it. You get a timeline along with the proposed approach." },
  { q: "Can AI assistants like Claude or ChatGPT work with our product or systems?", a: "Yes. We build MCP servers, the open standard AI assistants use to connect to outside tools, so assistants can use your product and data within the permissions you set, with every action recorded." },
];

/** Questions about what MisterMake does (shown on /services). */
export const serviceFaqs = faqs.slice(0, 8);
/** Questions about starting and running an engagement (shown on /contact). */
export const engagementFaqs = faqs.slice(8);
