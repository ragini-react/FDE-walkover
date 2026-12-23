# Research summary and sources (fetched 21 Dec 2026)

## Walkover (walkover.in, /about, /contact, /products)
- "A communication and AI company. Building from Indore since 2010." Bootstrapped. About 250 people; products used by 30,000+ businesses.
- Founders: Pushpendra Agrawal, Ankkita Agrawal, Shubhendra Agrawal.
- Timeline: 2010 MSG91; 2016 Giddh and viaSocket; 2021 Walkover University. (Homepage also mentions a 2009 SMS service; the site uses 2010 as founding.)
- Legal/address: Walkover Web Solutions Pvt Ltd, 5th Floor, Wing B, LIC Tower, 28-29-30, PU-03, Scheme No. 54, Indore, MP 452011.
- Phone +91 731 691 4262; WhatsApp +91 87188 82318; hours Mon–Fri 10am–8pm. Only public email is hr@walkover.in (not used on the site).
- Social: LinkedIn /company/walkover, X @walkoverltd, Instagram walkover.inc, Facebook walkoverltd.
- Brand colours from the official logo SVG: #DC281E (red), #EAE6DF (cream). Fonts not identifiable; Geist used.

## Existing FDE site (solutions.embarko.app)
- Title: "FDE — Forward Deployed Engineering | A Walkover company". A client-rendered Vite/React app. Copy was read from its JS bundle on 21 Dec 2026, because the page HTML itself is empty.
- Brand: FDE, "A Walkover company". Footer: "We build the software your operations run on, then keep it running." Mission: "Every business should be able to work like a technology company, without becoming one."
- Offerings: AI Agents & Assistants; Custom Applications; Operations Systems; Connected Systems (2,300+ apps); Live Dashboards & Internal Tools; Browser Agents; Your Product Inside AI Assistants (MCP Servers).
- Process: Discover → Build → Evolve. "The first thing we deliver works. It isn't a presentation."
- Pricing: "We sell outcomes, not effort." Price agreed before work starts, **nothing paid up front**, pay once it's delivered and works. (The FAQ in faqs.ts now matches this.)
- Audience: established businesses with little in-house engineering: manufacturers, D2C/e-commerce, healthcare, service businesses, growing startups.
- DIY path: free AI prompts for builders (Lovable, Bolt, Replit, Cursor, Claude) that use viaSocket for connections and Embarko for hosting ("Puts any app, page or dashboard online with a link to share").
- Product one-liners used there: viaSocket "Connects your apps and runs the work between them"; Embarko "Builds, hosts and updates the apps we make for you"; MSG91 "WhatsApp, SMS, email and voice"; Ekamula "Remembers your business, so nothing is explained twice"; Liliphant "Keeps track of conversations, decisions and commitments"; M91 "Brings in a person when something needs one"; Giddh "Accounting, GST and invoicing"; DocStar "Clear documentation for what we build, for your team and for AI".
- Lead form posts to solutions-api.embarko.app. The only booking link in the bundle is a viaSocket team calendar (cal.id/team/viasocket/workflow-setup-discussion). It isn't FDE-specific, so it was **not** set as NEXT_PUBLIC_BOOKING_URL; that needs confirming.

## Products (official sites)
| Product | Relationship evidence | Status | Key facts used |
|---|---|---|---|
| viaSocket | walkover.in/products; © Walkover Web Solutions | Live | Integration layer, 2,300+ apps, managed auth, triggers/webhooks, Plug Builder |
| GTWY | "Built by Walkover" | Live | Managed AI platform for agents/RAG; 400+ business customers, 4 lakh runs/month (self-reported) |
| MSG91 | First Walkover product (2010) | Live | SMS, WhatsApp, RCS, email, voice, OTP, Hello; 2.5B+ API calls/month; 30,000+ businesses |
| Embarko | walkover.in/products | **Beta** | Hosting for static/server apps, domains, secrets, cron, rollbacks |
| 50agents | "A product from viaSocket" | Live | AI builds automations, agents, browser agents across 2,300+ apps |
| M91 | "Built by MSG91" | **Beta** ("Free during beta") | Human approvals and escalating alerts for agents/software |
| Mushrooms | viaSocket product | Live | MCP: one URL, 2,000+ apps, per-action permissions |
| Giddh | © Walkover Technologies Pvt Ltd | Live | Accounting, GST, e-invoicing, inventory, API. Homepage stats look like unfilled placeholders (0%) and were not used |
| DocStar | **Not stated on docstar.io**; included per brief; docs.msg91.com is cited as an example | Live | Agent-written API docs, llms.txt, MCP server, OpenAPI |
| Ekamula (ekamula.com) | **Not stated on site**; included per brief | Marked "Early access" (no status published) | Shared AI memory over MCP. ekamula.ai does not resolve |
| Liliphant | walkover.in/products | Marked "Early access" | Page has almost no public content; excluded from delivery use and footer |

### Re-checked 23 Dec 2026, for the Technology demos (`src/content/productDemos.ts`)
- Embarko's site now says "Embarko is in Beta", so its status changed from Live to Beta.
- viaSocket's homepage now says "3,000+ apps". The site still says 2,300+ everywhere (also used by 50agents.com); change both together if the new figure is confirmed.
- Liliphant now describes itself: "An AI meeting notetaker that joins your calls, writes the notes, and keeps track of every follow-up still waiting on you." Its demo shows only that.
- Names, orders and amounts in the demos are sample data. Accent colours on the stage are ours, not brand colours.

## Not done
- Competitor and keyword-volume research: no SEO tools are connected. Keyword list in KEYWORDS.md is **unverified opportunities**, with no volume or difficulty figures.
- Customer case studies: none verified, so `/results` separates product proof from illustrative examples.
- Customer logos (Xiaomi, Razorpay etc. are named on walkover.in as product customers) were deliberately not shown, because they're product customers, not service clients.
