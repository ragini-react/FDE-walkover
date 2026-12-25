import type { Faq } from "./faqs";
import type { ArticleTable } from "./insights";

/**
 * Long-form blog articles, served at /blog/<slug>.
 * (Shorter guides live in insights.ts and are only listed on /blog.)
 *
 * To add a post, append an entry to `posts`: the card, page, metadata, sitemap and llms.txt follow from it.
 * Text may contain links written as [text](/path) or [text](https://…).
 * Two block types keep fact and illustration apart, so use them strictly:
 *   project: what a system our team built does. Only confirmed capabilities.
 *   general: how the same idea could apply elsewhere. Never a claim about our work.
 */
export type BlogImage = {
  src: string; width: number; height: number; alt: string;
  /** Photographer; required for photos, left out for our own illustrations. */
  credit?: { name: string; href: string };
};

/** Animated scenes in components/blog/heroes.tsx. */
export type SceneId = "hr" | "clickup" | "ledger" | "faq" | "partners" | "outreach" | "agents" | "voice" | "continuum";
/** Animated diagrams in components/blog/projectDiagrams.tsx. */
export type ProjectDiagramId =
  | "hr-flow" | "hr-status" | "hr-context" | "hr-reports"
  | "cu-cycle" | "cu-checks" | "cu-notify" | "cu-sheet"
  | "ld-flow" | "ld-match" | "ld-reasons"
  | "fq-search" | "fq-flow" | "fq-answer"
  | "pt-directory" | "pt-claim" | "pt-approve"
  | "ln-timeline" | "ln-channels" | "ln-reply" | "ln-sheet"
  | "ba-board" | "ba-slack" | "ba-login"
  | "vx-flow" | "vx-sheet" | "vx-time"
  | "ct-board" | "ct-log" | "ct-update";
export type StaticDiagramId = "anatomy" | "ledger" | "suitability" | "updates" | "roster";
export type DiagramId = StaticDiagramId | ProjectDiagramId;

export type Block =
  | { t: "p"; text: string }
  | { t: "h3"; id: string; text: string; n?: number }
  /** A [lead, text] pair prints the lead in bold. */
  | { t: "list"; items: (string | [string, string])[]; ordered?: boolean }
  | { t: "insight"; text: string }
  | { t: "general"; text: string }
  | { t: "project"; name: string; does: string[]; status?: { label: string; live: boolean; text: string } }
  | { t: "diagram"; id: DiagramId; caption: string }
  | { t: "photo"; image: BlogImage & Required<Pick<BlogImage, "credit">> }
  | ({ t: "table" } & ArticleTable);

export type BlogSection = { id: string; heading: string; blocks: Block[] };

export type BlogPost = {
  slug: string;
  title: string;
  /** Shorter title for the browser tab and search results. */
  metaTitle: string;
  description: string;
  metaDescription: string;
  category: string;
  keywords: string[];
  published: string;
  updated?: string;
  image: BlogImage;
  /** Shown instead of `image` on the card and article. `image` is then a still of the scene, for search engines and feeds. */
  visual?: { scene: SceneId; caption: string };
  /** 1200×630 crop for link previews. */
  ogImage: string;
  sections: BlogSection[];
  faqs: Faq[];
  /** Text of the closing call to action; a general one is used if left out. */
  cta?: string;
  /** Slugs of other blog posts to recommend, shown before the guides. */
  relatedPosts?: string[];
  /** Slugs from insights.ts. */
  relatedGuides: string[];
  /** Calculated from the text at ~220 words a minute; not set by hand. */
  words: number;
  readMinutes: number;
};

type BlogInput = Omit<BlogPost, "words" | "readMinutes">;

/** Closing text for the articles that each cover one project. */
const projectCta = "We help businesses simplify repetitive workflows, improve operational visibility, and build complete end-to-end systems and ready-to-use mini apps around the way they work.";

const posts: BlogInput[] = [
  {
    slug: "business-process-automation-examples",
    title: "End-to-End Business Systems: 5 Real-World Examples That Reduce Manual Work",
    metaTitle: "End-to-End Business Systems: 5 Real-World Examples",
    description: "See how complete systems and focused mini apps take over updates, reminders, reconciliation, rosters and deadlines, from the first step to the final record.",
    metaDescription: "Five real end-to-end business systems and mini apps: HR updates, task reminders, ledger reconciliation, shift rosters and compliance deadlines.",
    category: "Business Systems",
    keywords: ["end-to-end business systems", "business mini apps", "business process automation examples", "reduce manual work"],
    published: "2026-12-23",
    image: {
      src: "/blog/automation-team-dashboard.jpg", width: 2200, height: 1238,
      alt: "Two colleagues in a modern office discussing charts on a laptop dashboard, with a planning wall of sticky notes behind them",
      credit: { name: "Vitaly Gariev", href: "https://unsplash.com/photos/1FzEg5g7vt0" },
    },
    ogImage: "/blog/automation-team-dashboard-og.jpg",
    relatedGuides: ["how-to-automate-repetitive-tasks-in-a-business", "ai-agents-vs-rpa-vs-workflow-automation", "zapier-vs-make-vs-n8n-vs-custom-code"],
    sections: [
      {
        id: "introduction",
        heading: "Why businesses still spend too much time on repetitive work",
        blocks: [
          { t: "p", text: "Most businesses already own good software. There is a chat tool, a task manager, an accounting package and a long list of spreadsheets. Yet a large part of the working day still goes on moving information between them: copying a figure, checking who has replied, reminding someone about a task they were reminded about yesterday." },
          { t: "p", text: "The cause is usually the gaps between tools. Each one does its own job well, and people fill the space in between. That work rarely appears in a job description or a budget, so it grows quietly until someone is spending every Monday morning on a report nobody remembers asking for." },
          { t: "p", text: "This article explains what an end-to-end business system is and where a mini app fits, then looks at five examples, each based on a system our team has built. Boxes marked “From our work” describe what a real project does. Boxes marked “General example” show how the same idea could apply in another business." },
        ],
      },
      {
        id: "what-is-business-process-automation",
        heading: "What is an end-to-end business system?",
        blocks: [
          { t: "p", text: "An end-to-end business system runs a repeatable process from start to finish, with people stepping in only where judgement is needed. The process might be approving an expense, preparing a monthly roster or checking that two sets of accounts agree." },
          { t: "p", text: "You may also see this called business process automation. Whatever the name, almost every such system has the same four parts, plus a fifth that decides whether people trust it: a clear route for anything unusual." },
          { t: "diagram", id: "anatomy", caption: "The parts of an end-to-end system. Exceptions go to a person instead of being guessed at." },
          { t: "p", text: "It helps to separate this from a tool that handles a single action, such as a calendar reminder. A complete system joins several steps, often across several tools, so that the result of one step starts the next. Artificial intelligence is optional. Many useful systems run entirely on fixed rules, and we compare the options in [our guide to AI agents, RPA and workflows](/insights/ai-agents-vs-rpa-vs-workflow-automation)." },
          { t: "p", text: "A mini app is the smaller version of the same idea: a focused application that does one job, such as comparing two ledgers or drafting a roster. It suits a team that has one clear problem and does not need another large platform." },
          { t: "insight", text: "If you can explain a process to a new colleague as a list of “when this happens, do that”, software can probably run most of it." },
        ],
      },
      {
        id: "why-manual-processes-break-down",
        heading: "Why traditional manual processes become difficult to manage",
        blocks: [
          { t: "p", text: "Manual processes tend to start out sensibly. With eight people and one spreadsheet, a quick check by hand is the fastest option. The trouble comes later, as the business grows around a process that never changed." },
          { t: "list", items: [
            ["The knowledge sits with one person.", "They know which supplier sends late invoices and which cell not to touch. When they are on leave, the work slows or stops."],
            ["Checking takes longer than doing.", "As volume rises, more time goes on finding out what has not happened than on doing the work itself."],
            ["Errors surface late.", "A wrong figure typed in the first week is often found at month end, when it is harder to trace."],
            ["There is no clear record.", "When someone asks who approved something, or when, the answer is buried in a chat thread."],
          ] },
          { t: "p", text: "Hiring another person helps for a while, but it adds capacity without fixing the process. The better first question is which steps need a person at all." },
        ],
      },
      {
        id: "business-automation-examples",
        heading: "Five real-world business systems",
        blocks: [
          { t: "p", text: "These five cover HR, project work, finance, workforce planning and compliance. They look different on the surface. Underneath, each one replaces a recurring round of checking." },

          { t: "h3", id: "hr-operations", n: 1, text: "A system for HR operations and employee updates" },
          { t: "p", text: "Many teams ask employees to post a short daily update. Writing it takes a minute. Following up takes far longer, because someone has to read every channel, work out who posted after the cut-off, notice who did not post at all, and turn that into something a manager can use." },
          { t: "project", name: "HR Management", does: [
            "Reads employee updates from Slack",
            "Categorises each submission as on time, late or missed",
            "Supports daily and monthly reporting",
          ] },
          { t: "p", text: "The useful change is where HR’s attention goes. The list of late and missed updates is already there, so the conversation can start with why. We cover this project in more detail in [how AI is changing HR operations](/blog/ai-automation-hr-operations)." },
          { t: "general", text: "A field service company could apply the same pattern to end-of-day job reports, and a retail chain to store opening checklists. Anything people submit on a schedule can be checked against that schedule." },

          { t: "h3", id: "task-reminders", n: 2, text: "A system for task reminders and project follow-ups" },
          { t: "p", text: "Project tools are only as good as the information in them. A task with no due date or no owner cannot be tracked, and an overdue task that nobody mentions stays overdue. In most teams a project manager becomes the reminder system, which is a poor use of an experienced person." },
          { t: "project", name: "ClickUp Reminder", does: [
            "Connects ClickUp, Slack and Gmail",
            "Identifies tasks that are overdue or have incomplete information",
            "Sends reminders",
          ] },
          { t: "p", text: "Checking for incomplete information matters as much as chasing late work. A missing due date is a small gap on the day the task is created and a real problem three weeks later. A reminder also feels different when it comes from a rule that applies to everyone." },
          { t: "general", text: "A sales team could use the same approach for deals with no next step recorded, and an agency for client approvals that have gone quiet." },

          { t: "h3", id: "ledger-reconciliation", n: 3, text: "A mini app for financial ledger reconciliation" },
          { t: "p", text: "Reconciliation means confirming that two records of the same transactions agree: your books against a supplier’s statement, for example. The totals show that something is wrong. They do not show which invoice is responsible, so someone compares the two lists line by line." },
          { t: "project", name: "Ledger Reconciliation", does: [
            "Compares two ledgers",
            "Identifies differences at invoice level",
            "Supports Excel, CSV, PDF and Google Sheets",
          ] },
          { t: "diagram", id: "ledger", caption: "What an invoice-level comparison shows. Illustrative figures, not customer data." },
          { t: "p", text: "Support for several formats is more important than it sounds, because the other side rarely sends the file you would have chosen. Once the differences are listed by invoice, the finance team can spend its time on the part that needs a person: finding out why they exist and agreeing a correction." },
          { t: "general", text: "The same comparison logic suits purchase orders against deliveries, or a payment provider’s report against your own sales records." },

          { t: "h3", id: "shift-scheduling", n: 4, text: "A mini app for employee shift scheduling" },
          { t: "p", text: "Building a monthly roster is a puzzle with many small constraints: enough cover on each shift, reasonable rest, weekends shared out evenly. Solving it by hand can take hours, and one absence can undo it." },
          { t: "project", name: "Roster Shift", does: [
            "Creates monthly draft rosters for a support team using predefined rules",
            "Identifies suitable replacements when someone is absent",
          ] },
          { t: "p", text: "The word “draft” is deliberate. Software applies the rules consistently, and a person who knows the team reviews the result. That division of work is a sensible default for any system that affects people’s time." },
          { t: "general", text: "Clinics, warehouses, hotels and security firms all plan around similar constraints. The rules differ, but the approach of generating a draft and then reviewing it carries over." },

          { t: "h3", id: "compliance-deadlines", n: 5, text: "A system for compliance deadlines" },
          { t: "p", text: "Compliance work is rarely difficult one item at a time. The difficulty is the number of items. Filings, renewals and returns fall due on different dates, for different legal entities, often with different people responsible. A spreadsheet can list them all, but it cannot tell you that nobody has opened it this week." },
          { t: "project", name: "MSG Compliance", does: [
            "Tracks 108 compliance items",
            "Covers five business entities",
          ] },
          { t: "p", text: "With that many items across that many entities, nobody can hold the full picture in their head. Tracking them in one system means the question “what is due, and for which entity?” no longer depends on one colleague’s memory." },
          { t: "general", text: "The same structure works for contract renewals, insurance policies, software licences and equipment inspections: a list of obligations, an owner for each, and a date that must not be missed." },

          { t: "table", caption: "The five examples at a glance", head: ["Process", "What it replaces", "What people still decide"], rows: [
            ["Employee updates", "Reading every channel to see who posted", "How to respond to a pattern of missed updates"],
            ["Task follow-ups", "Chasing overdue and incomplete tasks", "Priorities, deadlines and trade-offs"],
            ["Ledger reconciliation", "Comparing invoices line by line", "Why a difference exists and how to correct it"],
            ["Shift scheduling", "Building each month from a blank sheet", "Whether the draft is right for the team"],
            ["Compliance tracking", "Separate lists kept by different people", "How each obligation is met"],
          ] },
        ],
      },
      {
        id: "identify-processes",
        heading: "How to choose the process your first system should run",
        blocks: [
          { t: "p", text: "Good candidates are usually obvious to the people doing the work. Ask each team what they do every week that feels like copying, checking or chasing. Then place each answer on two scales: how often it happens, and how clear the rules are." },
          { t: "diagram", id: "suitability", caption: "A quick way to sort candidates. Start with the highlighted box." },
          { t: "p", text: "For the processes that come out well, five questions help you choose the first one:" },
          { t: "list", ordered: true, items: [
            "Does it happen at least weekly, or in large batches each month?",
            "Could two people follow the same instructions and reach the same result?",
            "Is the information already digital, even if it sits in several places?",
            "What does a mistake cost, and how soon would you notice it?",
            "Is there one person who owns the outcome and can approve the rules?",
          ] },
          { t: "photo", image: {
            src: "/blog/process-review-table.jpg", width: 2200, height: 1238,
            alt: "Overhead view of four colleagues around a table reviewing printed charts and marking them with pens",
            credit: { name: "Vitaly Gariev", href: "https://unsplash.com/photos/3-gj1U72tiQ" },
          } },
          { t: "p", text: "Pick one process, not five. One mini app that runs reliably teaches you more than a large plan, and it earns the trust you need for the next one. Our guide to [taking repetitive tasks off your team](/insights/how-to-automate-repetitive-tasks-in-a-business) goes through that first project step by step." },
        ],
      },
      {
        id: "key-benefits",
        heading: "Key benefits of an end-to-end system",
        blocks: [
          { t: "p", text: "The size of the gain depends on the process, so be wary of anyone who quotes a percentage before seeing yours. The kinds of benefit are more predictable:" },
          { t: "list", items: [
            ["Time goes back to skilled work.", "People hired for judgement spend less of the day on checking."],
            ["Rules are applied the same way every time.", "The tenth case of the day gets the same treatment as the first."],
            ["Problems appear earlier.", "A daily check finds in a day what a monthly review finds in a month."],
            ["There is a record.", "Each step can be logged, which makes questions and audits easier to answer."],
            ["Growth is easier to absorb.", "More volume does not have to mean more administration."],
          ] },
          { t: "insight", text: "Measure the process before you change it. Even a rough note of the hours spent and the errors found gives you an honest way to judge the result." },
        ],
      },
      {
        id: "challenges",
        heading: "Common challenges and implementation considerations",
        blocks: [
          { t: "p", text: "When a new system disappoints, the technology is seldom the only reason. These are the issues worth planning for:" },
          { t: "list", items: [
            ["Building on a broken process.", "If the steps are confusing by hand, software will repeat the confusion faster. Simplify first."],
            ["Unwritten rules.", "The exceptions people handle by instinct have to be written down. Expect this to take longer than you think."],
            ["Untidy data.", "Different spellings of the same supplier can defeat a comparison that looks simple on paper."],
            ["Access and privacy.", "Decide early which tools the new system may read, which it may change, and who can see the results."],
            ["No owner after launch.", "Tools change and rules change. Someone has to notice when the system needs to change too."],
          ] },
          { t: "p", text: "A practical safeguard is to run the new process beside the old one for a short period and compare results. It costs some duplicated effort, and it shows up missing rules while they are still cheap to fix. If nobody on your team can look after the system later, [our managed service](/services/managed-automation) is one way to cover that." },
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        blocks: [
          { t: "p", text: "The five examples here are ordinary, and that is the point. Reading updates, chasing tasks, comparing ledgers, building rosters and tracking deadlines happen in almost every business, and each follows rules that can be written down." },
          { t: "p", text: "Start with the one your team complains about most. Write down how it works today, mark the steps that need a person, and let a system run the rest. If you would like a second opinion on where to begin, our [process assessment](/services/process-assessment) is designed for that conversation." },
        ],
      },
    ],
    faqs: [
      { q: "What is an end-to-end business system in simple terms?", a: "It is software that runs a repeatable process from start to finish, such as checking updates, sending reminders or comparing records. People step in for exceptions and decisions." },
      { q: "Which business process should we start with?", a: "Choose one that happens often, follows clear rules, uses information that is already digital and has a clear owner. Recurring checks, reminders and comparisons are good starting points." },
      { q: "Do small businesses benefit from systems like these?", a: "Yes. In a small team the same person often does skilled work and administration, so removing a recurring task is noticed quickly. Start with one mini app for one process, not a company-wide programme." },
      { q: "Does an end-to-end system need artificial intelligence?", a: "No. Many processes run on fixed rules, such as flagging an overdue task. AI helps when the input is unstructured, for example free-text messages or documents in many layouts." },
      { q: "Will we have to replace our existing software?", a: "Usually not. A new system normally connects the tools you already use through their official integrations. Replacement is only worth considering when a tool offers no practical way to share its data." },
      { q: "How long does it take to build a system for one process?", a: "It depends on the number of systems involved, the condition of the data and how many exceptions there are. A single well-defined process is much quicker than one that crosses several departments, so ask for an estimate based on yours." },
    ],
  },
  {
    slug: "ai-automation-hr-operations",
    title: "How AI Is Changing HR Operations: 5 Tasks a Complete HR System Can Handle",
    metaTitle: "AI in HR Operations: 5 Tasks an HR System Can Handle",
    description: "Explore how end-to-end HR systems and focused mini apps simplify administration, track employee updates and make rosters easier to manage.",
    metaDescription: "Five HR tasks a complete system can handle, from daily employee updates to shift rosters, with real project examples and advice on human oversight.",
    category: "HR Systems",
    keywords: ["HR systems", "HR mini apps", "AI in HR operations", "HR automation", "employee update tracking", "shift scheduling"],
    published: "2026-12-23",
    image: {
      src: "/blog/hr-analytics-dashboard.jpg", width: 2200, height: 1232,
      alt: "Professional in a navy blazer working at an office desk on a laptop that shows a dashboard of bar and pie charts",
      credit: { name: "Apex Virtual Education", href: "https://unsplash.com/photos/KNQUEQwTCY4" },
    },
    ogImage: "/blog/hr-analytics-dashboard-og.jpg",
    relatedGuides: ["how-to-implement-ai-in-an-existing-business", "build-vs-buy-ai-agents", "how-to-connect-different-business-applications"],
    sections: [
      {
        id: "introduction",
        heading: "The growing administrative workload of HR teams",
        blocks: [
          { t: "p", text: "Ask an HR manager what the job is about and you will hear about hiring, culture and helping people do good work. Ask what they did this morning and the answer is often different: checking who posted an update, correcting a leave record, answering the same policy question for the third time this week." },
          { t: "p", text: "The administrative side of HR grows with every new employee, and much of it is invisible to the rest of the company. It is also work that software can take on, provided the decisions about people stay with people." },
          { t: "p", text: "This article covers five HR tasks that a well-built system can handle. Where our own team has built something relevant, a “From our work” box states exactly what it does, including one part that is not live yet. Boxes marked “General example” are ideas, not descriptions of our projects." },
        ],
      },
      {
        id: "why-hr-processes-take-time",
        heading: "Why traditional HR processes consume valuable time",
        blocks: [
          { t: "p", text: "HR information arrives from everywhere. Updates come through chat, leave requests by email, rosters in a spreadsheet and employee records in a separate HR system. Each source is manageable. Combining them is where the hours go." },
          { t: "list", items: [
            ["The same information is entered more than once.", "A leave request approved by email still has to be added to the HR system and then to the roster."],
            ["Context is needed to read the data.", "A missing update means one thing on a normal Tuesday and nothing at all on a public holiday."],
            ["Requests interrupt.", "Small questions arrive all day, and each one breaks into work that needs concentration."],
            ["Reports are rebuilt by hand.", "Month-end summaries are often assembled from scratch, even though the information already existed on the day."],
          ] },
          { t: "insight", text: "Most HR administration is collecting, checking and reminding. Those are the parts to hand to a system first, because they take time without needing much judgement." },
        ],
      },
      {
        id: "hr-processes-to-automate",
        heading: "Five HR processes a system can handle",
        blocks: [
          { t: "p", text: "The five below are ordered roughly by how clear their rules are. The first is mostly a matter of checking times. The last involves reading free text, which needs more care." },
          { t: "h3", id: "daily-updates", n: 1, text: "Daily employee update tracking" },
          { t: "p", text: "Short daily updates help remote and hybrid teams stay aligned. The weak point is follow-up. Somebody has to read every channel, compare each message with the expected time and remember who is away." },
          { t: "project", name: "HR Management", does: [
            "Reads daily employee updates from Slack channels",
            "Classifies each update as on time, late or missed",
            "Accounts for leaves and holidays",
            "Provides daily and monthly views",
            "Lets HR download reports",
          ] },
          { t: "p", text: "Taking leave and holidays into account is what makes the result usable. Without it, someone on approved leave looks the same as someone who forgot, and HR is back to checking by hand." },

          { t: "h3", id: "attendance-reporting", n: 2, text: "Attendance-related reporting" },
          { t: "p", text: "Attendance reports are usually needed at the busiest moment of the month. The data exists, but it has to be collected, cleaned and matched against leave before anyone can rely on it." },
          { t: "p", text: "A connected system helps by building the report as the month goes along. One caution applies: an update posted in Slack shows that someone reported on their day. It is not proof of hours worked, and the two should not be treated as the same thing. In our HR Management project, the monthly view and downloads cover update submissions." },
          { t: "general", text: "A business with a biometric or app-based attendance system could combine its export with approved leave each night, so that HR reviews a short list of mismatches instead of a full month of entries." },

          { t: "h3", id: "monthly-shift-scheduling", n: 3, text: "Monthly employee shift scheduling" },
          { t: "p", text: "Teams that cover evenings, nights or weekends need a roster people see as fair. Building one by hand means holding dozens of constraints in mind at once, then defending the result." },
          { t: "project", name: "Roster Shift", does: [
            "Generates monthly support roster drafts using predefined rules",
            "Allows administrators to edit and publish the roster",
            "Helps identify fair replacements for absent employees",
            "Stores its data in the team’s Google Sheet",
          ], status: { label: "Version 1", live: true, text: "Version 1 is complete and approved." } },
          { t: "p", text: "Keeping the data in a Google Sheet is a practical choice. The team can open the roster in a tool it already knows." },

          { t: "h3", id: "leave-and-absence", n: 4, text: "Employee leave and absence coordination" },
          { t: "p", text: "Approving leave is quick. The work comes afterwards: updating the calendar, telling the team, adjusting the roster and finding cover. Absences on the day are harder, because the same steps have to happen in minutes." },
          { t: "p", text: "The two projects above each handle part of this. HR Management accounts for leave and holidays when it classifies updates, and Roster Shift helps an administrator find a fair replacement. Neither one approves leave. That remains a decision for a manager." },
          { t: "general", text: "When a leave request is approved, a workflow could add it to the shared calendar, notify the team lead and flag any shift left without cover." },

          { t: "h3", id: "hr-requests", n: 5, text: "HR request management" },
          { t: "p", text: "Requests for letters, corrections and policy answers often arrive as ordinary emails. Someone reads each one, works out what is being asked and enters it into the HR system. It is repetitive, but the wording is different every time, which makes it a reasonable place to use AI." },
          { t: "project", name: "HR Management: email-to-Keka request agent", does: [
            "An additional agent designed to take HR requests from email to Keka, the HR platform",
          ], status: { label: "Built, not live", live: false, text: "This agent has been built but is not live. It is not in daily use, so we make no claims about its results." } },
          { t: "general", text: "Many companies start with a simpler step: a shared HR inbox where each message is sorted by topic and assigned to an owner, with a person writing every reply." },
        ],
      },
      {
        id: "slack-update-automation",
        heading: "How a Slack-based employee update system works",
        blocks: [
          { t: "p", text: "The appeal of this approach is that employees do nothing new. They post in the channel they already use, and the system does the checking. In general terms, the sequence is:" },
          { t: "list", ordered: true, items: [
            ["Collect.", "The system reads the messages posted in the agreed Slack channels."],
            ["Match.", "Each message is linked to an employee and a working day."],
            ["Apply context.", "Leave and public holidays are taken into account, so nobody is marked as missing on a day off."],
            ["Classify.", "The posting time is compared with the cut-off, giving on time, late or missed."],
            ["Report.", "Results appear in a daily and a monthly view that HR can download."],
          ] },
          { t: "diagram", id: "updates", caption: "How one day of updates could be classified. Illustrative names and times." },
          { t: "p", text: "Two decisions matter more than the technology. The first is the cut-off itself, which should be written down and known to everyone. The second is what a “missed” update leads to. A friendly question from a manager is usually right, because one missed post says very little and a pattern over a month may be worth a conversation." },
          { t: "insight", text: "Tell people what is being tracked and why. Update tracking works as a way to spot who might need help, and fails when it feels like surveillance." },
        ],
      },
      {
        id: "shift-scheduling-workforce-planning",
        heading: "How a rostering mini app improves workforce planning",
        blocks: [
          { t: "p", text: "A roster built by hand tends to be judged on one question: is every shift covered? When a first draft takes far less effort, managers have room for better questions. Who has worked the most weekends? Which shifts depend on one person? What happens if two people are away in the same week?" },
          { t: "diagram", id: "roster", caption: "From rules to a published roster, with cover for an absence. Illustrative names and shifts." },
          { t: "p", text: "Written rules also change the conversation about fairness. If someone asks why they have a night shift, the answer is a rule that applies to everybody. If the rule turns out to be wrong, it can be corrected once and applied to every future month." },
          { t: "p", text: "The human step in the middle is essential. An administrator knows that two people work better apart, or that someone has an exam on Thursday. In Roster Shift, the system proposes a draft, and an administrator edits and publishes it." },
        ],
      },
      {
        id: "ai-agents-in-hr",
        heading: "The role of AI agents in HR operations",
        blocks: [
          { t: "p", text: "An AI agent is software that can read a request in everyday language, decide which of its permitted actions fits, and carry it out in another system. It differs from a fixed rule because it can cope with wording it has not seen before. It can also be wrong, which a fixed rule rarely is." },
          { t: "p", text: "That suggests a simple division of work:" },
          { t: "table", caption: "Who should do what in HR", head: ["Kind of work", "Best handled by", "Example"], rows: [
            ["Clear rules, structured data", "Rule-based system", "Marking an update as late after the cut-off"],
            ["Free text, limited consequences", "AI agent, with checks", "Reading an email and preparing a request"],
            ["Decisions that affect a person", "People", "Approving leave, performance, pay, discipline"],
          ] },
          { t: "p", text: "If you are considering an agent, start with one that prepares work for approval. It can earn more independence as you see how often its suggestions are accepted unchanged. Our guide on whether to [build or buy an AI agent](/insights/build-vs-buy-ai-agents) covers the choices in more depth." },
        ],
      },
      {
        id: "benefits",
        heading: "Benefits of a complete HR system for growing businesses",
        blocks: [
          { t: "p", text: "The strongest case for a system like this is in companies that are growing, where the workload rises before the HR team does." },
          { t: "list", items: [
            ["More time for people.", "Hours spent on checking can go to onboarding, coaching and difficult conversations."],
            ["Consistent treatment.", "The same rules apply to every team, whoever their manager is."],
            ["Earlier signals.", "A change in someone’s pattern can be noticed during the month, not after it."],
            ["Less dependence on memory.", "Processes keep running when the person who usually handles them is away."],
            ["Reports that are ready when needed.", "Information is organised as it arrives, not reconstructed at month end."],
          ] },
        ],
      },
      {
        id: "challenges-and-oversight",
        heading: "Implementation challenges and human oversight",
        blocks: [
          { t: "p", text: "HR data is personal, so mistakes cost more than time. Four areas deserve attention before anything goes live:" },
          { t: "list", items: [
            ["Privacy.", "Collect only what the process needs, limit who can see it and decide how long it is kept. Check the employment and data protection rules that apply where your people work."],
            ["Accuracy.", "Run the system beside your current process for a few weeks. Give employees an easy way to correct a record that is wrong."],
            ["Edge cases.", "Half days, time zones, shift swaps and new joiners are where simple rules fail. List them before you start."],
            ["Accountability.", "Name one person who owns the rules and reviews exceptions. No result from the system should lead directly to a consequence for an employee."],
          ] },
          { t: "photo", image: {
            src: "/blog/hr-manager-review.jpg", width: 2200, height: 1467,
            alt: "Woman in glasses and a white blouse reviewing information on a desktop monitor in an open-plan office",
            credit: { name: "Flipsnack", href: "https://unsplash.com/photos/CLg4D5Gewps" },
          } },
          { t: "p", text: "It also helps to be honest about what is finished. A working prototype and a dependable daily tool are different things, and treating the first as the second is how trust is lost." },
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        blocks: [
          { t: "p", text: "An HR system works best when each part is modest: read the updates, apply the rules, draft the roster, prepare the report. The people in HR then have more time for the work that needs them." },
          { t: "p", text: "Choose one task that takes up time every week, agree the rules with the people affected, and keep a person in charge of the outcome. For examples from finance, projects and compliance, read our companion article on [end-to-end business systems](/blog/business-process-automation-examples), or see how we approach [AI agent development](/services/ai-agent-development)." },
        ],
      },
    ],
    faqs: [
      { q: "What does an HR system like this do?", a: "It handles recurring HR administration, such as tracking updates, preparing rosters and building reports. Decisions about people stay with HR and managers." },
      { q: "Which HR tasks are easiest to start with?", a: "Tasks with clear rules and digital information, such as daily update tracking, shift roster drafts and recurring reports. They are frequent, easy to check and carry limited risk." },
      { q: "Can Slack be used to track daily employee updates?", a: "Yes. A system can read the updates posted in agreed channels and compare the posting time with a cut-off. Our HR Management project classifies updates as on time, late or missed, and accounts for leaves and holidays." },
      { q: "Will AI replace HR teams?", a: "It is better suited to supporting them. Software can collect, sort and draft. Hiring, performance, pay and personal matters need human judgement and accountability." },
      { q: "Is it safe to use AI with employee data?", a: "It can be, with the right controls: limited access, a clear purpose, a set retention period and human review. Check local data protection and employment law before you begin." },
      { q: "Does a rostering mini app remove the need for a manager?", a: "No. In our Roster Shift project the system creates a draft from predefined rules, and an administrator edits and publishes it." },
    ],
  },
  {
    slug: "hr-management-automation",
    title: "HR Management Mini App: Employee Updates, Attendance Tracking and Reporting in One Place",
    metaTitle: "HR Management Mini App: Updates, Attendance, Reports",
    description: "Meet the HR mini app that takes a daily update from Slack all the way to a report managers can view and download.",
    metaDescription: "See how an HR management mini app handles daily employee updates, attendance tracking and reporting from start to finish, with less repetitive admin work.",
    category: "HR Systems",
    keywords: ["HR management mini app", "HR management system", "employee attendance tracking", "HR reporting", "employee daily updates", "HR management automation", "employee management system"],
    published: "2026-12-23",
    image: {
      src: "/blog/hr-management-automation.png", width: 1600, height: 1000,
      alt: "Illustration of daily updates in a chat channel filling a team board with on-time, late, missed and leave marks",
    },
    visual: { scene: "hr", caption: "Daily updates become a team record that managers can download. Illustrative names and times." },
    ogImage: "/blog/hr-management-automation-og.png",
    cta: projectCta,
    relatedPosts: ["business-process-automation-examples"],
    relatedGuides: ["how-to-automate-repetitive-tasks-in-a-business", "how-to-connect-different-business-applications"],
    sections: [
      {
        id: "introduction",
        heading: "Why HR teams need one complete system",
        blocks: [
          { t: "p", text: "Every growing company reaches a point where nobody can say, without checking, who has reported on their day and who has not. The information exists. It is spread across chat messages, a leave calendar and somebody’s memory, and it falls to HR to put it together." },
          { t: "p", text: "That work is steady, repetitive and easy to underestimate. It also has clear rules, which makes it a good candidate for software. This article looks at one project our team has built, an HR Management mini app that tracks daily employee updates in Slack and turns them into reports. It explains how the app works, what it does not do, and what to consider before trying something similar." },
        ],
      },
      {
        id: "manual-hr-challenges",
        heading: "Common challenges in manual HR management",
        blocks: [
          { t: "p", text: "Checking updates by hand looks simple from outside: open the channel, read the messages, note who is missing. The difficulty is doing it every working day, for every team, and getting the same answer each time." },
          { t: "list", items: [
            ["Following up takes longer than the update.", "Writing an update takes an employee a minute or two. Finding the people who did not write one can take HR much longer."],
            ["Late is hard to see.", "A message is either there or not when someone looks. Whether it arrived on time is often lost."],
            ["Absence needs context.", "A silent employee may have forgotten, may be on approved leave, or may be observing a public holiday."],
            ["Month end means starting again.", "If nobody kept a daily record, the monthly summary has to be rebuilt from old messages."],
          ] },
          { t: "p", text: "None of these is a failure of effort. They are what happens when a routine check depends on a person remembering to do it." },
        ],
      },
      {
        id: "what-is-hr-management-automation",
        heading: "What is an HR management mini app?",
        blocks: [
          { t: "p", text: "An HR management mini app is a small, focused application that carries out recurring HR administration, such as collecting information, checking it against agreed rules and preparing reports. People still make the decisions. The software makes sure that the facts are ready when they do." },
          { t: "p", text: "HR software covers a wide range of products, so it is worth being exact about ours. It handles one process well: daily employee updates, their status and the reports that follow." },
          { t: "project", name: "HR Management", does: [
            "Employees submit daily updates through Slack",
            "Each update is tracked as on time, late or missed",
            "Leaves and holidays are considered in the tracking",
            "Managers can view daily and monthly reports",
            "Reports can be downloaded for review and record-keeping",
          ] },
          { t: "p", text: "It does not run payroll, recruitment, performance reviews or onboarding. For a wider view of what software can take on in HR, see our article on [AI in HR operations](/blog/ai-automation-hr-operations)." },
        ],
      },
      {
        id: "how-update-tracking-works",
        heading: "How employee update tracking works from start to finish",
        blocks: [
          { t: "p", text: "The process has five steps. Only the first involves the employee." },
          { t: "diagram", id: "hr-flow", caption: "From a Slack message to a report. Only the first step needs the employee." },
          { t: "h3", id: "slack-updates", text: "Daily employee updates through Slack" },
          { t: "p", text: "Employees submit their daily update in Slack. For a team that already uses Slack for conversation, there is no extra website to open and no separate form to remember. This matters more than it sounds, because a tracking process only works if people keep taking part in it." },
          { t: "p", text: "The update itself can stay short: what was finished, what comes next, and anything that is blocking progress. The system is concerned with whether the update arrived and when. Reading it, and responding to a problem raised in it, is still the manager’s job." },
          { t: "h3", id: "on-time-late-missed", text: "Identifying on-time, late and missed updates" },
          { t: "p", text: "Once an update is expected at a certain time, each person’s day has a simple outcome. The update arrived in time, it arrived late, or it did not arrive. The system records which of the three applies, so nobody has to scroll through a channel to work it out." },
          { t: "diagram", id: "hr-status", caption: "One day of updates against a cut-off time. Illustrative names, times and cut-off." },
          { t: "p", text: "Keeping “late” separate from “missed” is useful. Someone who posts at 11 every morning may have a school run or a clash with another meeting, and the answer may be a different cut-off. Someone who stops posting altogether may need a different kind of conversation." },
          { t: "h3", id: "leave-and-holidays", text: "How leave and holidays are considered" },
          { t: "p", text: "An empty space in a report has more than one meaning. If the system treated every missing update as a missed one, people on approved leave would appear in the same list as people who forgot, and HR would be back to checking each name." },
          { t: "diagram", id: "hr-context", caption: "The same silence can mean three different things. Simplified illustration." },
          { t: "p", text: "Our solution considers leaves and holidays, so the status reflects days when an update was actually expected. The practical requirement is that leave and holiday information is kept up to date. If approved leave is recorded late, the report will be wrong until it is." },
        ],
      },
      {
        id: "reports",
        heading: "Daily and monthly employee reports",
        blocks: [
          { t: "p", text: "Managers can look at the same information over two periods, and each answers a different question. The daily report is about today: who has posted, who was late and who might need a message. The monthly report is about patterns: whether a team’s habit is improving, or whether one person’s updates have dropped off." },
          { t: "diagram", id: "hr-reports", caption: "A daily view for follow-up and a monthly view for patterns. Illustrative data." },
          { t: "h3", id: "downloads-and-visibility", text: "Downloadable reports and management visibility" },
          { t: "p", text: "Reports can be downloaded, which helps in ordinary ways. A manager can bring one to a review meeting, and HR can keep a copy for its records without rebuilding it from messages." },
          { t: "p", text: "Shared visibility also changes the tone of a discussion. When the manager and HR look at the same record, they can talk about what to do instead of whose list is right." },
          { t: "insight", text: "An update shows that someone reported on their day. It does not measure hours worked, so treat it as one view of attendance and not as a timesheet." },
        ],
      },
      {
        id: "keka-agent",
        heading: "A separate project: the email-to-Keka request agent",
        blocks: [
          { t: "p", text: "We have also built a second, separate HR tool. It is an agent for HR requests that arrive by email and need to reach Keka, the HR platform. It is mentioned here only to keep the two apart, because it is at a different stage." },
          { t: "project", name: "Email-to-Keka HR request agent", does: [
            "Designed to take HR requests from email to Keka",
          ], status: { label: "Built, not live", live: false, text: "This agent is not live yet. It is not part of the employee update tracking described in this article, and we make no claims about its results." } },
        ],
      },
      {
        id: "benefits",
        heading: "Benefits of running it as one system",
        blocks: [
          { t: "p", text: "How much a company gains depends on its size and on how updates are checked today, so we do not quote a figure. These are the changes to expect:" },
          { t: "list", items: [
            ["Less repetitive checking.", "HR starts the day with a list of exceptions instead of a channel to read."],
            ["One rule for everyone.", "Each update is judged in the same way, whichever team the person belongs to."],
            ["Fairer records.", "Leave and holidays are considered before anything is marked as missed."],
            ["Reports that are ready.", "Daily and monthly views use information that was organised as it arrived."],
            ["Earlier conversations.", "A manager can notice a change in the second week of a month, not after it ends."],
          ] },
        ],
      },
      {
        id: "human-oversight",
        heading: "Human oversight and implementation considerations",
        blocks: [
          { t: "p", text: "Tracking people’s activity deserves more care than tracking invoices. Before introducing a system like this, settle four things." },
          { t: "list", ordered: true, items: [
            ["Explain it.", "Tell employees what is recorded, why, and who can see it. Tracking that people discover by accident damages trust."],
            ["Agree the rules.", "Write down when an update is expected and what happens with half days, different time zones and new joiners."],
            ["Allow corrections.", "Give people a simple way to say that a record is wrong, and someone to fix it."],
            ["Keep decisions with people.", "A missed update should start a question. It should never lead to a penalty on its own."],
          ] },
          { t: "p", text: "It also helps to run the system beside your current method for a few weeks. Compare the two lists, look at each difference and adjust the rules. Check the privacy and employment law that applies in the places where your people work." },
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        blocks: [
          { t: "p", text: "An HR system does not need to be a large programme. Here it means one daily routine handled consistently: updates arrive in Slack, their status is recorded, leave and holidays are considered, and reports are ready to view or download." },
          { t: "p", text: "If your HR team spends its mornings working out who has not posted yet, that is a sensible place to begin. Our [workflow service](/services/workflow-automation) starts with the process you already have." },
        ],
      },
    ],
    faqs: [
      { q: "What is an HR management mini app?", a: "It is a small application for recurring HR administration, such as collecting employee updates, checking them against agreed rules and preparing reports. Decisions about people stay with HR and managers." },
      { q: "How do employees submit their daily updates?", a: "They submit them through Slack. The system then tracks whether each update was on time, late or missed." },
      { q: "Will someone on leave be marked as having missed an update?", a: "The tracking considers leaves and holidays, so a day off is not treated like a forgotten update. This depends on leave and holiday information being kept current." },
      { q: "Can managers download the reports?", a: "Yes. Managers can view daily and monthly reports, and the reports can be downloaded for review and record-keeping." },
      { q: "Does this replace an attendance or payroll system?", a: "No. It tracks daily updates. It does not measure working hours, calculate pay or handle recruitment, onboarding or performance reviews." },
      { q: "Is the Keka integration available?", a: "Not yet. We have built a separate agent for email requests to Keka, but it is not live and is not part of this solution." },
    ],
  },
  {
    slug: "clickup-task-reminder-automation",
    title: "ClickUp Task Reminder System: Never Miss Overdue Tasks or Important Deadlines",
    metaTitle: "ClickUp Task Reminder System for Overdue Tasks",
    description: "Keep projects on track with one end-to-end system that checks every task, spots what is late or incomplete, and tells the right people.",
    metaDescription: "See how an end-to-end ClickUp reminder system finds overdue tasks, missing deadlines and incomplete details, then notifies people in Slack and by email.",
    category: "Project Systems",
    keywords: ["ClickUp task reminder system", "ClickUp automation", "ClickUp task reminders", "project management system", "overdue task notifications", "Slack task reminders", "task monitoring"],
    published: "2026-12-23",
    image: {
      src: "/blog/clickup-task-reminder-automation.png", width: 1600, height: 1000,
      alt: "Illustration of a five-minute clock beside a task list, with overdue and incomplete tasks flagged and sent to Slack, a comment and email",
    },
    visual: { scene: "clickup", caption: "Every five minutes the task list is checked, and problems are flagged and sent out. Illustrative tasks." },
    ogImage: "/blog/clickup-task-reminder-automation-og.png",
    cta: projectCta,
    relatedPosts: ["business-process-automation-examples"],
    relatedGuides: ["how-to-connect-different-business-applications", "zapier-vs-make-vs-n8n-vs-custom-code"],
    sections: [
      {
        id: "introduction",
        heading: "Why teams miss important tasks and deadlines",
        blocks: [
          { t: "p", text: "Most missed deadlines are not a surprise to everyone. Somebody knew the task was slipping, or would have known if they had looked. The task was in the project tool, the date was visible, and it stayed there quietly until a client or a colleague asked about it." },
          { t: "p", text: "A project tool stores information, but it still relies on people to look at it. When a team is busy, looking is the first habit to go. The task with no due date is even easier to miss, because it can never appear on a list of late work." },
          { t: "p", text: "This article describes an end-to-end ClickUp reminder system our team has built to deal with both problems. It checks tasks every five minutes, finds the ones that need attention and tells people through Slack, a ClickUp comment and email." },
        ],
      },
      {
        id: "manual-follow-up-problems",
        heading: "Common problems with manual task follow-ups",
        blocks: [
          { t: "p", text: "In many teams, one person becomes the reminder system. It is usually a project manager, who opens each list, filters by date, writes to the people responsible and repeats the exercise later in the week. The approach has predictable weaknesses." },
          { t: "list", items: [
            ["It happens in batches.", "If the review is on Monday, a task that becomes overdue on Tuesday may wait most of a week."],
            ["Incomplete tasks stay invisible.", "A filter for late work does not show the tasks where nobody entered a date."],
            ["Reminders feel personal.", "Being chased by a colleague can feel like criticism, so people put off sending the message."],
            ["There is no trace on the task.", "If the follow-up happened in a private chat, the next person to open the task cannot see it."],
            ["It stops when the manager is away.", "The check depends on one person’s time and attention."],
          ] },
          { t: "p", text: "It is also a poor use of an experienced person. Deciding what matters most takes judgement. Noticing that a date has passed does not." },
        ],
      },
      {
        id: "what-is-clickup-reminder-automation",
        heading: "What is a ClickUp task reminder system?",
        blocks: [
          { t: "p", text: "A ClickUp task reminder system monitors tasks in ClickUp, compares them with a set of rules and notifies people when a task breaks one. The rules are simple questions. Is it overdue? Does it have an owner, a due date and a priority?" },
          { t: "p", text: "The difference from a calendar reminder is that nobody has to set it up for each task. The rules apply to every task being monitored, including one that was created in a hurry a few minutes ago." },
          { t: "project", name: "ClickUp Reminder", does: [
            "Connects ClickUp, Slack and Gmail",
            "Checks ClickUp tasks every five minutes",
            "Finds overdue tasks and tasks with no assigned owner",
            "Finds tasks missing a due date or a priority",
            "Notifies through Slack, then a ClickUp comment, then email",
            "Updates a priority tracking sheet using links from ClickUp",
          ] },
        ],
      },
      {
        id: "how-monitoring-works",
        heading: "How the task monitoring works",
        blocks: [
          { t: "p", text: "Task monitoring is a loop. The system reads the tasks, applies the rules, sends notifications for anything that fails a rule, and starts again a few minutes later." },
          { t: "h3", id: "every-five-minutes", text: "Checking ClickUp tasks every five minutes" },
          { t: "p", text: "It checks ClickUp every five minutes. A task that becomes overdue, or that is created without an owner, can be picked up at the next check. It does not have to wait for a weekly review." },
          { t: "diagram", id: "cu-cycle", caption: "The check repeats every five minutes. Illustrative times and findings." },
          { t: "p", text: "Frequent checks are most useful for tasks that are incomplete. The person who created the task still remembers what it was about, so adding a due date takes seconds. A week later, the same gap may need a conversation." },
          { t: "h3", id: "four-checks", text: "What the system looks for" },
          { t: "p", text: "Four conditions are checked. The first is about time. The other three are about information that a task needs before anyone can manage it." },
          { t: "diagram", id: "cu-checks", caption: "One example of each condition. Illustrative tasks and names." },
        ],
      },
      {
        id: "four-conditions",
        heading: "The four conditions in detail",
        blocks: [
          { t: "h3", id: "overdue-tasks", n: 1, text: "Overdue tasks" },
          { t: "p", text: "A task is overdue when its due date has passed and it is not finished. The reminder does not judge why. The work may be late, or it may be done and nobody closed the task. Both are worth knowing, because a list full of finished tasks that still look open is hard to trust." },
          { t: "h3", id: "no-owner", n: 2, text: "Tasks without an assigned owner" },
          { t: "p", text: "A task with no owner belongs to everyone, which in practice means no one. These tasks are often created in meetings, when each person assumes that somebody else will take the work. Flagging the gap prompts the team to choose a name." },
          { t: "h3", id: "no-due-date", n: 3, text: "Missing due dates" },
          { t: "p", text: "Without a due date, a task cannot become overdue, so it will never appear in a report of late work. This makes missing dates one of the most useful things to detect. They are the tasks a team is most likely to forget." },
          { t: "h3", id: "no-priority", n: 4, text: "Missing priority information" },
          { t: "p", text: "Priority tells people what to do first when they cannot do everything. If half the tasks have no priority, the field stops meaning anything and people choose by instinct. Finding the empty ones keeps the field useful for planning. It also prompts a short but valuable conversation, because two people often discover that they had different ideas about how urgent the same task was." },
          { t: "insight", text: "A reminder about a late task fixes one task. A reminder about a missing owner, date or priority prevents the next late one." },
        ],
      },
      {
        id: "notification-workflow",
        heading: "How people are notified",
        blocks: [
          { t: "p", text: "When the system finds an issue, it sends notifications in a fixed order. Each channel has a different purpose, so together they cover more than any one of them could." },
          { t: "diagram", id: "cu-notify", caption: "One finding, three notifications, always in the same order. Illustrative messages." },
          { t: "h3", id: "slack-notifications", text: "First, a Slack notification" },
          { t: "p", text: "Slack comes first because that is where many teams are already talking. A message there is likely to be seen during the working day, and a quick reply such as “I’ll take it” can settle the matter immediately." },
          { t: "h3", id: "clickup-comments", text: "Second, a comment on the ClickUp task" },
          { t: "p", text: "Next, it adds a comment to the relevant task. Chat messages scroll away, but a comment stays with the work. Anyone who opens the task later can see that the issue was raised." },
          { t: "h3", id: "gmail-notifications", text: "Third, an email through Gmail" },
          { t: "p", text: "Finally, an email is sent through Gmail. Email reaches people who are not watching Slack, and it is easy to keep, search and return to at the end of the day." },
        ],
      },
      {
        id: "priority-sheet",
        heading: "How the priority tracking sheet stays up to date",
        blocks: [
          { t: "p", text: "Many teams keep a separate sheet of their most important work, because it is easier to discuss in a meeting than a full project board. The trouble is that somebody has to maintain it, and it starts to go out of date as soon as the meeting ends." },
          { t: "p", text: "In this project, a priority tracking sheet stays up to date using links from ClickUp. The link connects a row in the sheet to its task, so nobody has to copy the details across by hand." },
          { t: "diagram", id: "cu-sheet", caption: "ClickUp links keep the priority sheet current. Simplified illustration." },
        ],
      },
      {
        id: "benefits",
        heading: "Benefits for project managers and teams",
        blocks: [
          { t: "p", text: "We do not publish a time-saving figure, because the result depends on how a team works today. The practical benefits are easier to describe:" },
          { t: "list", items: [
            ["Fewer manual follow-ups.", "Project managers no longer need to search for late tasks before they can talk about them."],
            ["Better visibility.", "Problems appear in Slack, on the task and in email, and not only in the project board."],
            ["Clearer accountability.", "Tasks with no owner are flagged, so responsibility is settled earlier."],
            ["More reliable data.", "Complete dates and priorities make every other ClickUp view more useful."],
            ["Neutral reminders.", "The same rule applies to everyone, so a reminder is less likely to feel like criticism."],
          ] },
          { t: "h3", id: "limits", text: "What still needs a person" },
          { t: "p", text: "The system can show that a deadline has passed. It cannot decide whether to extend it, move people between projects or tell a client. It also depends on the team agreeing that every task should have an owner, a date and a priority." },
          { t: "h3", id: "before-you-start", text: "Before you switch it on" },
          { t: "p", text: "A reminder is only useful while people still read it. Four preparations make that more likely:" },
          { t: "list", ordered: true, items: [
            ["Tidy the workspace.", "Close finished tasks and archive old lists. Otherwise the first day produces a long list of findings that nobody needs."],
            ["Choose what to monitor.", "Active client work probably belongs in the check. A list of ideas for next year probably does not."],
            ["Agree what complete means.", "Tell the team that every task needs an owner, a due date and a priority, and explain why, before the first reminder arrives."],
            ["Review it after two weeks.", "Ask which messages led to action and which were ignored, then adjust the rules. If a reminder never changes anything, stop sending it."],
          ] },
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        blocks: [
          { t: "p", text: "A ClickUp reminder system takes over the part of project management that is only checking. It looks at tasks every five minutes, finds what is late or incomplete, and raises it in Slack, on the task and by email. People are left with the part that needs them: deciding what to do about it." },
          { t: "p", text: "If follow-ups take up your project manager’s week, start by counting how many tasks have no owner or no date. The answer often shows where to begin. Our [system integration service](/services/system-integration) connects tools like these, and the wider subject is covered in our article on [end-to-end business systems](/blog/business-process-automation-examples)." },
        ],
      },
    ],
    faqs: [
      { q: "What is a ClickUp task reminder system?", a: "It is a system that checks ClickUp tasks against set rules and notifies people when a task is overdue or has no owner, due date or priority." },
      { q: "How often are ClickUp tasks checked?", a: "Our system checks them every five minutes, so an issue can be picked up at the next check." },
      { q: "Which tools does the system connect?", a: "It connects ClickUp, Slack and Gmail. A priority tracking sheet is also updated using links from ClickUp." },
      { q: "In what order are notifications sent?", a: "A Slack notification is sent first, then a comment is added to the ClickUp task, and then an email is sent through Gmail." },
      { q: "Can it find tasks that have no due date?", a: "Yes. It identifies missing due dates, missing priorities and missing owners, as well as overdue tasks." },
      { q: "Does it replace a project manager?", a: "No. It takes over checking and reminding. Priorities, deadlines and trade-offs are still decided by people." },
    ],
  },
  {
    slug: "automated-ledger-reconciliation",
    title: "Ledger Reconciliation Mini App: Match Two Ledgers and Trace Every Payment Difference",
    metaTitle: "Ledger Reconciliation Mini App: Find Payment Differences",
    description: "A focused mini app that compares two ledgers, finds the invoices that differ and helps explain each payment gap.",
    metaDescription: "See how a ledger reconciliation mini app compares financial records, identifies invoice-level differences and helps your team investigate payment gaps.",
    category: "Finance Systems",
    keywords: ["ledger reconciliation mini app", "automated ledger reconciliation", "ledger reconciliation software", "accounting reconciliation", "invoice reconciliation", "payment discrepancy detection", "accounts reconciliation", "financial matching"],
    published: "2026-12-23",
    image: {
      src: "/blog/automated-ledger-reconciliation.png", width: 1600, height: 1000,
      alt: "Illustration of two ledgers with lines joining matching invoices, and two differences labelled as TDS and a short payment",
    },
    visual: { scene: "ledger", caption: "Matching two ledgers invoice by invoice, until the difference is explained. Illustrative figures." },
    ogImage: "/blog/automated-ledger-reconciliation-og.png",
    cta: projectCta,
    relatedPosts: ["business-process-automation-examples", "hr-management-automation"],
    relatedGuides: ["ai-agents-vs-rpa-vs-workflow-automation"],
    sections: [
      {
        id: "introduction",
        heading: "Why accurate ledger reconciliation matters",
        blocks: [
          { t: "p", text: "Two businesses trade with each other for a year. Both keep careful accounts. At the end of the year their totals do not agree. Neither has done anything wrong on purpose, but one of them now has to find out why, and the answer is somewhere inside hundreds of entries." },
          { t: "p", text: "Ledger reconciliation is the work of finding it. It matters because a difference that nobody can explain is hard to act on. You cannot ask a customer to pay an amount you cannot trace, and you cannot close your books with confidence while the question is open." },
          { t: "p", text: "This article explains how such a comparison works, using a mini app our team has built. All the invoices and amounts shown are made up for illustration." },
        ],
      },
      {
        id: "manual-reconciliation-challenges",
        heading: "Challenges in manual financial reconciliation",
        blocks: [
          { t: "p", text: "Reconciling by hand usually means two files open side by side, a highlighter colour for each kind of problem and a great deal of patience. The work is not complicated, but several things make it slow." },
          { t: "list", items: [
            ["The files do not look alike.", "One party sends a spreadsheet and the other sends a PDF, with different columns, orders and date styles."],
            ["Totals hide the cause.", "A total shows that something is wrong, not which invoice is responsible."],
            ["Differences can cancel out.", "One entry that is too high and another that is too low can make two totals look closer than they are."],
            ["Similar amounts have different reasons.", "A payment that is 2,000 lower could be a tax deduction, a dispute or a mistake."],
            ["Attention fades.", "The two-hundredth line gets a shorter look than the second."],
          ] },
          { t: "p", text: "The work also tends to arrive all at once, at month end or year end, when the finance team has the least time for it." },
        ],
      },
      {
        id: "what-is-automated-ledger-reconciliation",
        heading: "What is a ledger reconciliation mini app?",
        blocks: [
          { t: "p", text: "A ledger reconciliation mini app is a small application with one job: it compares two sets of financial records, matches the entries that belong together and lists the ones that do not agree. A good result goes further than a list. It helps to explain each difference, so that somebody can decide what to do about it." },
          { t: "p", text: "Our solution was built for a specific need: comparing the ledger of our parent company, Walkover, with the ledgers of its customers." },
          { t: "project", name: "Ledger Reconciliation", does: [
            "Compares Walkover’s ledger with customer ledgers",
            "Supports Excel, CSV, PDF and Google Sheets",
            "Identifies differences between the two ledgers",
            "Explains discrepancies down to individual invoices",
            "Identifies short payments",
            "Identifies payments reduced because of TDS",
          ], status: { label: "Version 1, team tested", live: false, text: "Version 1 has been completed and tested by our team. It is not presented here as a publicly launched product." } },
        ],
      },
      {
        id: "how-ledger-comparison-works",
        heading: "How ledger comparison works",
        blocks: [
          { t: "p", text: "The workflow follows the same steps a careful accountant would. The difference is that software does the line-by-line part, and a person starts with the results." },
          { t: "diagram", id: "ld-flow", caption: "Four file types in, one explained result out, with a person making the final decision." },
          { t: "h3", id: "business-and-customer-ledgers", text: "Comparing business and customer ledgers" },
          { t: "p", text: "Your ledger and your customer’s ledger describe the same relationship from two sides. An invoice you issued should appear in their records as an invoice received. A payment they made should appear in yours as money that arrived. When both sides have recorded everything in the same way, each entry has a partner." },
          { t: "p", text: "Reconciliation looks for those partners. Entries that agree can be set aside. What remains is a much shorter list: amounts that differ, and items that appear on one side only." },
          { t: "h3", id: "file-formats", text: "Supported financial file formats" },
          { t: "p", text: "The solution supports Excel files, CSV files, PDF files and Google Sheets. This matters because you rarely control what the other party sends. A large customer may export a CSV from its accounting system, while a small one may send a PDF statement." },
          { t: "p", text: "Whatever the format, the quality of the source still counts. A little preparation avoids differences that are not real:" },
          { t: "list", items: [
            ["Use the same period.", "If one ledger ends on 31 March and the other on 15 April, the later entries will look as if they are missing."],
            ["Ask for the full ledger.", "A statement that lists only open invoices leaves out the payments you need to compare."],
            ["Look for invoice numbers.", "They are the clearest link between two sets of records. A payment entered without one is harder to place."],
            ["Prefer a spreadsheet when you have the choice.", "A PDF is made for reading, while a spreadsheet already keeps each value in its own cell."],
            ["Check the opening balance.", "If the two ledgers began the period apart, that gap will still be there at the end."],
          ] },
        ],
      },
      {
        id: "invoice-level-differences",
        heading: "Identifying differences at the invoice level",
        blocks: [
          { t: "p", text: "Suppose your ledger shows 77,500 for a customer and theirs shows 74,000. The gap is 3,500. On its own, that number tells you nothing about what to do next." },
          { t: "diagram", id: "ld-match", caption: "The same 3,500 gap, traced to two of five invoices. Illustrative figures." },
          { t: "p", text: "At invoice level the picture changes. Three of the five invoices agree completely. One is lower by 2,000 and another by 1,500. The question is no longer “why are we 3,500 apart?” It is “what happened with INV-3102 and INV-3105?”, and somebody can answer that." },
          { t: "insight", text: "A total tells you that there is a problem. An invoice number tells you who to ask and what to ask them." },
        ],
      },
      {
        id: "payment-differences",
        heading: "Finding the reason behind a lower payment",
        blocks: [
          { t: "p", text: "When a customer pays less than the invoice amount, the reason decides the next step. The solution helps to identify two common ones, which look the same in a bank statement but need different handling." },
          { t: "h3", id: "short-payments", text: "Detecting short payments" },
          { t: "p", text: "A short payment is one that is lower than the amount due. There may be a dispute about part of the order, an agreed discount that was never recorded, or a simple typing error. In our example, INV-3105 was billed at 15,000 and 13,500 was received. The remaining 1,500 needs a follow-up." },
          { t: "h3", id: "tds-reductions", text: "Identifying TDS-related payment reductions" },
          { t: "p", text: "TDS stands for Tax Deducted at Source, a system used in India. For certain payments, the customer deducts tax before paying the supplier and deposits it with the government. The supplier receives less than the invoice amount, but the difference is not an unpaid balance." },
          { t: "p", text: "In our example, INV-3102 was billed at 20,000, and the customer withheld 2,000 and paid 18,000. Chasing that customer for 2,000 would be a mistake. The right step is to check that the deduction is correct and properly recorded." },
          { t: "diagram", id: "ld-reasons", caption: "Two payments arrive short for two different reasons. Illustrative figures, not drawn to scale." },
        ],
      },
      {
        id: "understanding-results",
        heading: "Understanding reconciliation results and explanations",
        blocks: [
          { t: "p", text: "A result is useful when someone who did not do the comparison can read it and act. For each difference, that means knowing the invoice, the two amounts, the likely reason and the next step. The table shows how our example could be read." },
          { t: "table", caption: "Reading the results (illustrative figures)", head: ["Invoice", "Our ledger and theirs", "Explanation", "Next step"], rows: [
            ["INV-3101", "10,000 and 10,000", "The entries match", "None"],
            ["INV-3102", "20,000 and 18,000", "Payment reduced by TDS of 2,000", "Check the tax record"],
            ["INV-3105", "15,000 and 13,500", "Short payment of 1,500", "Ask the customer"],
          ] },
          { t: "p", text: "Written explanations also help the next person. If the same customer raises the same question in six months, the reason is already on record." },
        ],
      },
      {
        id: "benefits",
        heading: "Benefits of a dedicated reconciliation app",
        blocks: [
          { t: "list", items: [
            ["Attention goes to the exceptions.", "Finance staff spend less time confirming entries that agree and more on those that do not."],
            ["Every line gets the same check.", "Software compares the last entry in the same way as the first."],
            ["Customer conversations are clearer.", "An email about one invoice is easier to answer than an email about a balance."],
            ["Fewer wrong reminders.", "Separating TDS from short payments helps you avoid chasing money that is not owed."],
            ["Reviews can happen more often.", "When a comparison takes less effort, there is less reason to leave it until year end."],
          ] },
          { t: "p", text: "We have not published accuracy or savings figures for this project, and we would treat a general promise from any supplier with caution. Test with your own ledgers, including the untidy ones." },
        ],
      },
      {
        id: "human-verification",
        heading: "Why human verification remains important",
        blocks: [
          { t: "p", text: "Software can point out that two numbers differ and suggest why. It does not know that a discount was agreed by telephone, or that a customer is in the middle of a dispute. Those facts live with people." },
          { t: "p", text: "Keep three steps with your finance team: confirming the reason for each difference, approving any change to the books, and deciding how to approach the customer. Tax treatment in particular should be checked by someone qualified, because the rules depend on the type of payment and can change." },
          { t: "p", text: "Financial records are also sensitive. Before you begin, agree who may upload ledgers, who can see the results and how long the files are kept." },
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        blocks: [
          { t: "p", text: "Reconciling at invoice level turns one large question into several small ones. The app compares two ledgers, sets aside what agrees and traces each difference to an invoice, with short payments and TDS reductions identified separately. A person then checks the findings and decides what happens next." },
          { t: "p", text: "A good first test is one customer whose balance has never quite matched. If you have documents in several formats to compare, our [data and document service](/services/data-document-automation) covers this kind of work." },
        ],
      },
    ],
    faqs: [
      { q: "What does the ledger reconciliation app do?", a: "It uses software to compare two sets of financial records, match the entries that agree and identify the ones that differ, so that a person can review and resolve them." },
      { q: "Which file formats are supported?", a: "Our solution supports Excel files, CSV files, PDF files and Google Sheets." },
      { q: "Can it show which invoice caused a difference?", a: "Yes. It explains discrepancies down to individual invoices, so you can see where two ledgers stop agreeing." },
      { q: "What is the difference between a short payment and a TDS reduction?", a: "A short payment leaves part of the invoice unpaid. With TDS, the customer deducts tax before paying and deposits it with the government, so the lower amount is not an unpaid balance." },
      { q: "Is the solution publicly available?", a: "Version 1 has been completed and tested by our team. We do not present it as a publicly launched product. Contact us if you have a similar requirement." },
      { q: "Does the app replace an accountant?", a: "No. It handles the comparison. Confirming reasons, approving corrections and checking tax treatment still need a qualified person." },
    ],
  },
  {
    slug: "security-compliance-faq-platform",
    title: "Security and Compliance FAQ Platform: Making Business Compliance Information Easier to Access",
    metaTitle: "Security and Compliance FAQ Platform for Businesses",
    description: "Make security and compliance information easier to discover through a searchable FAQ platform with evidence and applicability details.",
    metaDescription: "See how a security and compliance FAQ platform gives customers and teams searchable answers, with applicability details and supporting evidence attached.",
    category: "Security & Compliance",
    keywords: ["security and compliance FAQ platform", "security FAQ", "compliance FAQ", "compliance information management", "security questionnaire answers", "compliance evidence", "business compliance information"],
    published: "2026-12-23",
    image: {
      src: "/blog/security-compliance-faq-platform.png", width: 1600, height: 1000,
      alt: "Illustration of a search finding one card in a drawer of topics, opened to show an answer, its applicability and an attached evidence document",
    },
    visual: { scene: "faq", caption: "A search pulls one card from the drawer and opens the answer, with its evidence attached. Illustrative content." },
    ogImage: "/blog/security-compliance-faq-platform-og.png",
    cta: projectCta,
    relatedPosts: ["business-process-automation-examples", "partner-dashboard-automation"],
    relatedGuides: ["how-to-connect-different-business-applications"],
    sections: [
      {
        id: "introduction",
        heading: "Why compliance answers are hard to find",
        blocks: [
          { t: "p", text: "A customer is ready to buy, and then their security team sends a list of questions. How is data stored? Who can see it? What happens when an account is closed? Your company has answered all of this before. The difficulty is finding the answer, confirming that it is still correct and locating the document that supports it." },
          { t: "p", text: "Security and compliance information tends to spread out. Part of it is in policy documents, part in old email threads and part in the heads of two or three experienced people. This article looks at the MSG Security and Compliance FAQ platform, which our team built to bring those answers into one searchable place. It covers what the platform does, how people use it and where a person is still needed." },
        ],
      },
      {
        id: "the-challenge",
        heading: "The challenge of finding security and compliance information",
        blocks: [
          { t: "p", text: "Most companies do not lack the information. They lack a dependable way to reach it. The same problems come up again and again:" },
          { t: "list", items: [
            ["The same question is answered many times.", "Each new customer asks in slightly different words, and somebody writes the reply from the beginning."],
            ["Answers drift apart.", "Two colleagues reply to two customers, and the two replies do not quite agree."],
            ["The proof is stored elsewhere.", "A sentence says that a policy exists. The policy itself is in a folder that the reader cannot open."],
            ["Context goes missing.", "An answer that is right for one product or situation is copied into a reply about another."],
            ["A few people become the search engine.", "Everyone asks the same specialist, who then has less time for security work."],
          ] },
          { t: "p", text: "The cost shows up on both sides. The customer waits, and the team interrupts its real work to look for a paragraph it has already written." },
        ],
      },
      {
        id: "the-platform",
        heading: "Introducing the FAQ platform",
        blocks: [
          { t: "p", text: "The platform takes a familiar format, the FAQ, and gives it the detail that compliance questions need. Every entry starts with a question and an answer. Around that sit two things an ordinary FAQ page leaves out: information about when the answer applies, and the evidence behind it." },
          { t: "project", name: "MSG Security and Compliance FAQ", does: [
            "Security and compliance questions can be searched",
            "The same questions can be browsed",
            "Applicability information is shown for questions",
            "Supporting evidence is attached to answers",
            "Admins can edit the answers",
          ] },
          { t: "p", text: "It is a place to publish and find information. It does not audit a company, grant a certification or check by itself that a statement is true. People write the answers, and people remain responsible for them." },
        ],
      },
      {
        id: "finding-answers",
        heading: "How users find the right answer",
        blocks: [
          { t: "p", text: "People arrive with different levels of knowledge, so there are two ways in. Both lead to the same answer." },
          { t: "h3", id: "search", text: "Searching for a specific question" },
          { t: "p", text: "Search suits a visitor who knows what they need. Someone completing a supplier form can type a word or two from the question in front of them and go straight to the matching entries, without learning how the information has been organised." },
          { t: "diagram", id: "fq-search", caption: "Typing two words narrows a long list to the entries that matter. Illustrative questions." },
          { t: "h3", id: "browse", text: "Browsing the available questions" },
          { t: "p", text: "Browsing suits a visitor who does not know the right word yet. A buyer at an early stage may simply want to see what is covered. Reading through the questions gives them that picture, and it often reveals something they would not have thought to ask." },
          { t: "p", text: "Offering both matters because compliance language is not shared by everybody. One person says “data retention” and another says “how long do you keep our records?” If the search box does not recognise a phrase, the list is still there." },
          { t: "diagram", id: "fq-flow", caption: "Two ways in, one answer out. Simplified illustration of how a visitor moves through the FAQ." },
        ],
      },
      {
        id: "inside-an-answer",
        heading: "What a complete answer contains",
        blocks: [
          { t: "p", text: "A short reply such as “yes, we do that” is easy to write and hard to rely on. The reader’s next two questions are predictable. Does this apply to me? Can you show me? The platform is arranged around those two follow-ups." },
          { t: "diagram", id: "fq-answer", caption: "One entry, read from top to bottom: question, answer, applicability, evidence. Illustrative content." },
          { t: "h3", id: "applicability", text: "Applicability: does this answer cover my case?" },
          { t: "p", text: "Not every security question is relevant to every situation. Applicability information tells the reader how a question relates to what they are looking at, so that they do not have to guess. It also protects the company, because an answer with a clear scope is less likely to be quoted where it does not belong." },
          { t: "general", text: "Imagine a question about card payments. For a service that never handles card details, the most useful reply is that the question does not apply, along with the reason. Leaving it blank would look like an oversight." },
          { t: "h3", id: "evidence", text: "Evidence: what supports this answer?" },
          { t: "p", text: "Supporting evidence is attached to the answer itself. The reader sees the claim and its basis together, and does not need to send another email to ask for the document. For the person who has to approve a supplier, this is often the part they need most." },
          { t: "insight", text: "An answer tells people what you say. Evidence lets them check it for themselves." },
        ],
      },
      {
        id: "admin-editing",
        heading: "Keeping answers current through admin editing",
        blocks: [
          { t: "p", text: "Compliance information ages. A policy is revised, a process changes or a clearer explanation becomes available. Admins can edit the answers in the platform, so a correction is made once, in the place where everybody reads it." },
          { t: "p", text: "Compare that with a document that has been emailed to forty customers. Correcting the original does nothing for the forty copies. With one central entry, the next visitor sees the corrected answer." },
          { t: "p", text: "The ability to edit is only half of the job. The other half is a habit, and it belongs to people. We suggest agreeing on three points:" },
          { t: "list", ordered: true, items: [
            ["Give each topic an owner.", "Somebody should know that the answers about access, for example, are theirs to maintain."],
            ["Review on a schedule.", "Reading every answer once or twice a year finds the ones that nobody has questioned."],
            ["Update the evidence with the answer.", "A new answer supported by an old document creates more doubt than it removes."],
          ] },
        ],
      },
      {
        id: "benefits",
        heading: "Benefits of centralised, accessible information",
        blocks: [
          { t: "p", text: "We have not measured the time saved by this project, so we will not quote a number. The practical changes are easier to describe:" },
          { t: "list", items: [
            ["Customers can help themselves.", "They can look for an answer at the moment they need it, not when somebody is free to reply."],
            ["There is one version to agree on.", "Sales, support and security staff can point to the same wording."],
            ["Trust is easier to build.", "Showing the evidence beside the answer is more convincing than a promise to send it later."],
            ["Specialists get fewer repeat questions.", "Their attention can go to the unusual cases that do need an expert."],
          ] },
        ],
      },
      {
        id: "use-cases",
        heading: "Potential use cases",
        blocks: [
          { t: "p", text: "The same set of answers can serve people outside and inside the company. The situations below are examples of where a platform like this could help." },
          { t: "table", caption: "Who might use a compliance FAQ, and why", head: ["Reader", "Typical situation", "What helps them"], rows: [
            ["A customer’s security team", "Reviewing a supplier before signing", "Answers with evidence attached"],
            ["A buyer or project lead", "Checking early whether a service is suitable", "Browsing the questions"],
            ["Sales staff", "Replying to a question during a call", "Searching for the agreed wording"],
            ["Support staff", "Explaining how something is handled", "A clear answer to share"],
            ["New employees", "Learning the company’s position", "Reading by topic"],
          ] },
          { t: "p", text: "A company with several scattered documents can start small. Collect the twenty questions that customers ask most, write one careful answer for each and attach the proof. If the need is broader, a [custom business application](/services/custom-business-applications) can be shaped around the way your team works. For the deadlines that come with compliance work, see the fifth example in our article on [end-to-end business systems](/blog/business-process-automation-examples)." },
        ],
      },
      {
        id: "limits",
        heading: "What a compliance FAQ cannot do",
        blocks: [
          { t: "p", text: "A well-organised FAQ makes information easier to reach. It does not make a company compliant, and it does not replace a contract, a formal audit or legal advice. If a customer’s question carries legal weight, a qualified person should answer it." },
          { t: "p", text: "Think too about what should be public. Some evidence is safe to share with anyone, while other documents describe internal controls in detail and should be handled more carefully. Decide who may see each item before you attach it." },
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        blocks: [
          { t: "p", text: "The MSG Security and Compliance FAQ platform rests on a simple idea. Put the questions in one place, let people search or browse them, show when each answer applies and attach the evidence. Admins keep the answers up to date, and everyone reads the same version." },
          { t: "p", text: "If your team keeps writing the same security reply, that reply is a good first entry. Our [process assessment](/services/process-assessment) can help you decide what to gather first." },
        ],
      },
    ],
    faqs: [
      { q: "What is a security and compliance FAQ platform?", a: "It is a central place where a company publishes answers to common security and compliance questions. In our platform, people can search or browse the questions, see applicability information and view the evidence attached to answers." },
      { q: "How do users find an answer?", a: "They can search with words from their question, or browse the questions when they are not sure what to search for." },
      { q: "What does applicability mean?", a: "It describes how a question relates to a particular situation, so the reader knows whether the answer is relevant to them." },
      { q: "Can answers be changed after they are published?", a: "Yes. Admins can edit the answers, so corrections are made in one place." },
      { q: "Does the platform verify compliance by itself?", a: "No. It organises and presents information. People write the answers, attach the evidence and remain responsible for both." },
      { q: "Does it replace a security audit or certification?", a: "No. It can make existing information easier to find, but it does not perform audits or grant certifications." },
    ],
  },
  {
    slug: "partner-dashboard-automation",
    title: "Partner Dashboard: An End-to-End System for Partner Listings, Offers and Approvals",
    metaTitle: "Partner Dashboard: Directory, Offers and Approvals",
    description: "One complete system for the whole partner journey: a public directory, offers customers can claim, partner-managed pages and admin approval.",
    metaDescription: "See how the MSG91 Partners Dashboard brings a public partner directory, customer offers, partner-managed pages and admin approval together in one place.",
    category: "Partner Management",
    keywords: ["partner dashboard", "partner directory", "partner management dashboard", "partner offers platform", "partner portal", "MSG91 partners", "partner listings"],
    published: "2026-12-23",
    image: {
      src: "/blog/partner-dashboard-automation.png", width: 1600, height: 1000,
      alt: "Illustration of a wall of partner tiles, with one partner selected and its offer shown as a ticket whose stub has been claimed",
    },
    visual: { scene: "partners", caption: "A customer picks a partner from the directory and claims its offer. Illustrative partners and offer." },
    ogImage: "/blog/partner-dashboard-automation-og.png",
    cta: projectCta,
    relatedPosts: ["security-compliance-faq-platform", "business-process-automation-examples"],
    relatedGuides: ["build-vs-buy-ai-agents"],
    sections: [
      {
        id: "introduction",
        heading: "When a partner list outgrows its spreadsheet",
        blocks: [
          { t: "p", text: "A partner programme usually begins with a short list. Ten companies, one spreadsheet and one person who knows them all. Then the programme grows. Logos change, offers expire, contacts move on, and customers have no practical way to learn that a useful partner exists." },
          { t: "p", text: "The MSG91 Partners Dashboard was built for the stage after the spreadsheet. It gives customers a public directory to explore, gives partners a way to look after their own pages and deals, and gives the internal team an approval step. This article explains how those three parts fit together, and what to consider if you are planning something similar." },
        ],
      },
      {
        id: "challenges",
        heading: "Challenges of managing partner information",
        blocks: [
          { t: "p", text: "Partner information is awkward because it belongs to one company and is published by another. The partner knows when something changes. The host has the page where the change needs to appear. Everything in between is email." },
          { t: "list", items: [
            ["Details go out of date quietly.", "Nobody sends a notice when a description stops being accurate."],
            ["Every small edit becomes a request.", "The partner writes an email, somebody copies the text and somebody else checks it."],
            ["Offers are hard to discover.", "A discount mentioned in one newsletter is forgotten by the time a customer needs it."],
            ["Nobody is certain what is current.", "The spreadsheet, the website and the sales presentation each show a different list."],
            ["Open editing feels risky.", "Letting outside companies publish directly to your site needs some form of control."],
          ] },
          { t: "p", text: "Adding another person to manage the list helps for a while. The number of partners grows, though, and the number of updates grows with it." },
        ],
      },
      {
        id: "the-dashboard",
        heading: "Introducing the partner dashboard",
        blocks: [
          { t: "p", text: "The dashboard gives each group the part of the work that suits it. Partners maintain what they know best, customers browse and claim, and admins decide what is approved." },
          { t: "project", name: "MSG91 Partners Dashboard", does: [
            "A public directory of partners",
            "Partner listings with their offers",
            "Customers can discover and claim offers",
            "Partners can manage their pages and deals",
            "An admin approval workflow",
          ] },
          { t: "p", text: "To give a sense of scale, the December 18 release included 861 partners. That figure belongs to that release. The directory changes, so please do not read it as the number of partners today." },
          { t: "p", text: "It is equally useful to say what this article does not claim. We describe a directory, offers, partner-managed content and approval. We do not describe payments, commission tracking or performance analytics, because those are not part of what we are presenting here." },
        ],
      },
      {
        id: "directory",
        heading: "A public directory that customers can explore",
        blocks: [
          { t: "p", text: "The directory is the part everybody sees. Because it is public, a visitor can look through the partners without asking the team for a list. For a customer who is trying to solve a problem, that can be the difference between finding a partner and never knowing one was available." },
          { t: "diagram", id: "pt-directory", caption: "Each partner has a listing, and a listing can carry an offer. Illustrative partners." },
          { t: "h3", id: "listings-and-offers", text: "Partner listings and their offers" },
          { t: "p", text: "A listing answers the question “who is this company?” An offer answers “why should I look at it now?” Keeping them together means that the customer reads both in the same moment." },
          { t: "p", text: "The quality of a listing depends on what is written in it. These points make one more useful:" },
          { t: "list", items: [
            ["Lead with the problem solved.", "“Helps clinics send appointment reminders” says more than “a leading solutions provider”."],
            ["State who the offer is for.", "New customers, existing customers or both."],
            ["Include any conditions.", "An end date or a minimum order should be visible before somebody claims the offer."],
            ["Keep the text short.", "People compare several listings, and few of them read long paragraphs."],
          ] },
        ],
      },
      {
        id: "claiming-offers",
        heading: "How customers discover and claim offers",
        blocks: [
          { t: "p", text: "From the customer’s side the journey is short. They look through the directory, open a partner that seems relevant, read the offer and claim it." },
          { t: "diagram", id: "pt-claim", caption: "Four screens from browsing to a claimed offer. Simplified illustration, not the actual interface." },
          { t: "p", text: "Claiming is a clear action, and that is helpful for everyone. A customer who reads about a deal may or may not be interested. A customer who claims one has made a choice. What happens afterwards, such as setting up the partner’s service, depends on the partner and the terms of its offer." },
          { t: "insight", text: "An offer only has value if a customer can find it at the moment they need it. A directory keeps it in view after the newsletter has been forgotten." },
        ],
      },
      {
        id: "partner-editing",
        heading: "How partners manage their pages and deals",
        blocks: [
          { t: "p", text: "Partners can manage their own pages and deals. This is the change that lets a directory grow without the internal team’s workload growing at the same rate. The company that knows the facts is the one that writes them down." },
          { t: "p", text: "It also changes the relationship. A partner who has to ask for every correction will stop asking after a while. A partner who can update a page directly has a reason to keep it accurate, because it is the page their next customer may read." },
          { t: "general", text: "Suppose a partner launches a new service in March and wants to replace last season’s deal. With a shared spreadsheet, that means an email, a reply and a wait. With a page they manage, they make the change themselves and it goes forward for approval." },
        ],
      },
      {
        id: "approval",
        heading: "The admin approval workflow",
        blocks: [
          { t: "p", text: "The directory carries the host’s name, so the host needs a say in what it contains. The dashboard includes an admin approval workflow, which puts a person between a submission and the public page." },
          { t: "diagram", id: "pt-approve", caption: "The partner writes, an admin decides. Simplified illustration of the approval step." },
          { t: "p", text: "An approval step works best when the rules are written down. If one admin accepts a wording that another rejects, partners will see it as unfair. A short checklist is usually enough:" },
          { t: "list", ordered: true, items: [
            ["Is it accurate?", "The company name, links and description should match reality."],
            ["Is the offer clear?", "A customer should understand what they receive and on what terms."],
            ["Is it appropriate?", "Claims that cannot be supported should be changed before they are published."],
            ["Is there a reason for a refusal?", "A partner who knows what to fix can fix it."],
          ] },
          { t: "p", text: "Speed matters as well. If approval takes three weeks, partners will go back to sending emails. Agree who reviews submissions and how quickly, and choose somebody to cover when that person is away." },
        ],
      },
      {
        id: "benefits",
        heading: "Benefits of centralised partner information",
        blocks: [
          { t: "list", items: [
            ["One place to look.", "Customers, partners and staff refer to the same directory."],
            ["Less copying and pasting.", "Partners enter their own information, and admins review it."],
            ["Offers stay visible.", "A deal sits beside the partner that provides it for as long as it is listed."],
            ["Control is kept.", "Partners can contribute without publishing whatever they like."],
            ["Growth is manageable.", "Another partner is another listing, not another row that one person has to maintain."],
          ] },
          { t: "p", text: "We have not published figures for claims or revenue, and this article does not suggest any. What a directory earns depends on the partners, the offers and the audience." },
        ],
      },
      {
        id: "use-cases",
        heading: "Practical business use cases",
        blocks: [
          { t: "p", text: "The pattern is wider than one company’s programme. It suits any situation in which many outside organisations need to be presented in a consistent way. The rows below are ideas, not descriptions of customers." },
          { t: "table", caption: "Where a partner directory could help (examples)", head: ["Business", "Who is listed", "What visitors could claim"], rows: [
            ["Software company", "Agencies and complementary tools", "A trial or an introductory price"],
            ["Bank or lender", "Merchants", "Cardholder offers"],
            ["Industry association", "Member firms", "A first consultation"],
            ["Shopping centre", "Shops and restaurants", "Seasonal deals"],
          ] },
          { t: "p", text: "In each case the building blocks are the same: a public list, pages that partners maintain, offers and approval. The details differ, which is why this is often a [custom business application](/services/custom-business-applications) and not a purchased template. You can read more about MSG91 and our other products on the [technology page](/technology#msg91)." },
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        blocks: [
          { t: "p", text: "The MSG91 Partners Dashboard replaces a chain of emails with three clear roles. Partners manage their pages and deals, admins approve, and customers explore a public directory and claim offers." },
          { t: "p", text: "If you manage partners in a spreadsheet, try counting the update requests you received last month. That number will tell you whether a dashboard is worth planning. Our [custom software team](/services/custom-software-development) can help you decide." },
        ],
      },
    ],
    faqs: [
      { q: "What is a partner dashboard?", a: "It is a central system for managing partner information. The MSG91 Partners Dashboard includes a public directory, partner listings and offers, pages that partners manage and an admin approval workflow." },
      { q: "How do customers claim an offer?", a: "They explore the public directory, open a partner’s listing, read the offer and claim it." },
      { q: "Can partners update their own information?", a: "Yes. Partners can manage their pages and deals, and there is an admin approval workflow." },
      { q: "How many partners are listed?", a: "The December 18 release included 861 partners. This is a figure for that release and not a current count." },
      { q: "Does the dashboard handle payments or commissions?", a: "We make no such claim. This article covers the directory, offers, partner-managed pages and approval only." },
      { q: "Why is approval needed if partners write their own pages?", a: "The directory is public and carries the host company’s name. Approval gives an admin the chance to check that information is accurate and suitable." },
    ],
  },
  {
    slug: "linkedin-outreach-automation",
    title: "LinkedIn Outreach System: One 18-Day Journey Across LinkedIn and Email",
    metaTitle: "LinkedIn Outreach System: An 18-Day Workflow",
    description: "An end-to-end outreach system that coordinates connection requests, messages and emails, stops when someone replies and records every step.",
    metaDescription: "How an 18-day outreach workflow combines LinkedIn requests, messages and email, stops when a prospect replies, handles opt-outs and logs to Google Sheets.",
    category: "Sales Systems",
    keywords: ["LinkedIn outreach system", "LinkedIn outreach automation", "multichannel outreach", "prospect outreach workflow", "outreach sequence", "sales outreach system", "email outreach", "outreach tracking Google Sheets"],
    published: "2026-12-23",
    image: {
      src: "/blog/linkedin-outreach-automation.png", width: 1600, height: 1000,
      alt: "Illustration of a winding 18-day path with connection, message and email stops, ending early where a prospect replies",
    },
    visual: { scene: "outreach", caption: "An 18-day path that ends the moment somebody replies. The days shown for each step are illustrative." },
    ogImage: "/blog/linkedin-outreach-automation-og.png",
    cta: projectCta,
    relatedPosts: ["clickup-task-reminder-automation", "ai-browser-agent-manager"],
    relatedGuides: ["how-to-automate-repetitive-tasks-in-a-business"],
    sections: [
      {
        id: "introduction",
        heading: "The difficult part of outreach is remembering",
        blocks: [
          { t: "p", text: "Writing to one prospect is easy. Writing to thirty, in the right order, across two channels, while noticing who has already answered, is a different task. People rarely fail at outreach because they cannot write a message. They fail because on day nine nobody remembers what was sent on day four." },
          { t: "p", text: "This article describes a prospect outreach workflow our team has built. It runs for 18 days and combines LinkedIn connection requests, LinkedIn private messages and email. We explain how the steps are coordinated, what happens when a person replies or opts out, and why the rules of each platform should shape what you hand to software." },
        ],
      },
      {
        id: "challenges",
        heading: "Challenges of managing outreach by hand",
        blocks: [
          { t: "p", text: "Manual outreach works well for a handful of people. As the list grows, the weak points are nearly always about coordination:" },
          { t: "list", items: [
            ["Follow-ups are forgotten.", "The first message goes out on time. The second depends on a busy person’s memory."],
            ["Channels do not know about each other.", "Somebody replies by email and still receives a LinkedIn message the next morning."],
            ["Nobody has the full history.", "Each colleague can see their own messages, and no one can see the whole conversation."],
            ["Opt-outs get lost.", "A request to stop is read by one person and never reaches the list."],
            ["Quality falls with volume.", "The twentieth message of the afternoon is rarely as thoughtful as the first."],
          ] },
          { t: "p", text: "Two of these are more than inefficient. Writing to someone who has replied, or who has asked you to stop, damages the impression you were trying to make." },
        ],
      },
      {
        id: "the-sequence",
        heading: "Introducing the 18-day outreach sequence",
        blocks: [
          { t: "p", text: "A sequence is a planned set of contacts with time between them. Ours covers 18 days and uses two channels. Each contact has a place in the plan, so the next step does not depend on anyone’s memory." },
          { t: "project", name: "LinkedIn Outreach", does: [
            "An 18-day outreach sequence",
            "LinkedIn connection requests",
            "LinkedIn private messages",
            "Email communication",
            "Stops or pauses when a prospect replies",
            "Opt-out handling",
            "Activity tracking in Google Sheets",
            "A Grok bot that follows the outbound playbook",
          ] },
          { t: "diagram", id: "ln-timeline", caption: "Contacts spread over 18 days, with quiet days between them. The exact days are illustrative." },
          { t: "p", text: "The quiet days are part of the design. A person who has not answered by Tuesday may be travelling, busy or uninterested, and a second message on Wednesday helps with none of those." },
        ],
      },
      {
        id: "channels",
        heading: "What each channel contributes",
        blocks: [
          { t: "p", text: "The three kinds of contact do different jobs. Treating them as three copies of one message wastes the advantage of having them." },
          { t: "h3", id: "connection-requests", text: "LinkedIn connection requests" },
          { t: "p", text: "A connection request is an introduction. It shows the prospect who is writing and lets them decide whether to accept. At this point the most persuasive thing you have is relevance: a clear reason for contacting this person and not a hundred others." },
          { t: "h3", id: "private-messages", text: "LinkedIn private messages" },
          { t: "p", text: "A private message belongs to a conversation, so it should read like one. Short sentences, one idea and a question that is easy to answer work better than a product description. If the message would sound odd when spoken aloud, rewrite it." },
          { t: "h3", id: "email", text: "Email communication" },
          { t: "p", text: "Email has room for detail. It is a better place for a longer explanation, a document or information that the reader may want to forward to a colleague. It also reaches people who seldom open LinkedIn." },
          { t: "diagram", id: "ln-channels", caption: "Two channels working from one shared state, so neither writes without knowing about the other." },
        ],
      },
      {
        id: "replies-and-opt-outs",
        heading: "What happens when someone responds",
        blocks: [
          { t: "p", text: "The most important feature of a sequence is its ability to stop. Once a person has answered, a scheduled message is no longer helpful, however well it is written." },
          { t: "diagram", id: "ln-reply", caption: "Before each step there is one question: has this person responded? Simplified illustration." },
          { t: "h3", id: "replies", text: "Stopping or pausing after a reply" },
          { t: "p", text: "When a prospect replies, the workflow stops or pauses for that person. From here a human takes over, reads the reply and answers it properly. This applies to every kind of reply. “Not now, ask me in spring” deserves a personal response as much as “tell me more” does." },
          { t: "h3", id: "opt-outs", text: "Respecting an opt-out" },
          { t: "p", text: "Opt-out handling is built into the workflow. A person who does not want to be contacted should not have to explain why or ask twice. Good practice is to act on the request in every channel, and to keep a record so that the same person is not added again from a different list next month." },
          { t: "insight", text: "A sequence should be judged by how well it stops, not by how many messages it can send." },
        ],
      },
      {
        id: "tracking",
        heading: "Tracking activity in Google Sheets",
        blocks: [
          { t: "p", text: "Activity is tracked in Google Sheets. A spreadsheet is a modest choice, and it has real advantages: most teams already know how to use one, it is easy to share, and anyone can read a row without training." },
          { t: "diagram", id: "ln-sheet", caption: "One row for each prospect, updated as the sequence moves. Illustrative columns and names." },
          { t: "p", text: "A shared record answers the questions that otherwise turn into meetings. Who has been contacted? Who has replied and needs a person today? Who has opted out? Because the sheet holds personal information, restrict access to the people who need it and delete rows that you no longer have a reason to keep." },
        ],
      },
      {
        id: "grok-bot",
        heading: "The role of the Grok bot",
        blocks: [
          { t: "p", text: "The workflow uses a Grok bot to follow the outbound playbook. A playbook is the written set of rules for outreach: whom to contact, in what order, in what tone and when to stop. The team decides what goes in it, and the bot works from it." },
          { t: "p", text: "This division matters. AI is useful for following a detailed process consistently. It should not be the one that decides who is a fair person to contact, or what your company is willing to promise. If the playbook is vague, the results will be vague as well, so the time spent on writing it is well used." },
          { t: "general", text: "A useful playbook line is specific: “If the person works in healthcare, do not mention pricing before they ask.” A line such as “be professional” leaves too much to interpretation." },
        ],
      },
      {
        id: "responsible-outreach",
        heading: "Responsible outreach: consent, platform terms and the law",
        blocks: [
          { t: "p", text: "Being able to schedule a message does not mean that you are allowed to send it. Three separate sets of rules apply, and a workflow does not satisfy them for you." },
          { t: "h3", id: "linkedin-terms", text: "LinkedIn’s own rules" },
          { t: "p", text: "This point deserves plain language. [LinkedIn’s User Agreement](https://www.linkedin.com/legal/user-agreement) says that members may not use bots or other unauthorised automated methods to add contacts or send messages. Its [help page on prohibited software](https://www.linkedin.com/help/linkedin/answer/a1341387) says that tools which automate activity without authorisation may lead to an account being restricted, and that approved tools and official APIs are permitted within its policies." },
          { t: "p", text: "Before handing any LinkedIn step to software, check the current terms and whether your method is authorised. If it is not, keep that step manual. A workflow can still remind a person that it is time to send a request, and record that it was done." },
          { t: "h3", id: "consent-and-law", text: "Consent and email law" },
          { t: "p", text: "Rules on business email and personal data differ between countries. Some require permission before the first message, and many require a clear way to opt out. Find out which rules apply where your prospects live, and ask a qualified adviser if you are unsure. We do not claim that this workflow, or any other, guarantees compliance." },
          { t: "h3", id: "good-practice", text: "Habits worth keeping" },
          { t: "list", items: [
            ["Choose people carefully.", "A short list of relevant contacts is kinder to everyone than a long list of strangers."],
            ["Say who you are.", "Use a real name, a real company and an honest reason for writing."],
            ["Make stopping easy.", "Tell people how to opt out, and act on it promptly."],
            ["Review before sending.", "Have a person read the messages, especially when the audience or the offer changes."],
          ] },
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        blocks: [
          { t: "p", text: "This outreach workflow coordinates connection requests, private messages and email over 18 days. It stops or pauses when a prospect replies, handles opt-outs, records activity in Google Sheets and uses a Grok bot to follow a playbook that people have written. We publish no reply rates, because results depend on your audience, your offer and your message." },
          { t: "p", text: "Coordination is the part worth giving to a system. Judgement, permission and conversation stay with people. If your follow-ups live in somebody’s memory, our [sales operations service](/services/sales-operations-automation) is a sensible place to start." },
        ],
      },
    ],
    faqs: [
      { q: "What is a LinkedIn outreach system?", a: "It is software that coordinates contact with prospects. The workflow described here covers LinkedIn connection requests, LinkedIn private messages and email over 18 days." },
      { q: "What happens when a prospect replies?", a: "The workflow stops or pauses for that person, so a member of the team can continue the conversation." },
      { q: "Does LinkedIn allow automated outreach?", a: "LinkedIn’s User Agreement prohibits bots and other unauthorised automated methods for adding contacts or sending messages, and accounts can be restricted. Check the current terms, and keep a step manual if your method is not authorised." },
      { q: "How are opt-outs handled?", a: "Opt-out handling is part of the workflow. A person who asks not to be contacted should be removed from outreach in every channel." },
      { q: "Where is the activity recorded?", a: "In Google Sheets, so the team can see the progress of the outreach in one shared place." },
      { q: "What reply rate can we expect?", a: "We do not publish or promise a reply rate. It depends on who you contact, what you offer and how relevant your message is." },
    ],
  },
  {
    slug: "ai-browser-agent-manager",
    title: "AI Browser Agent Manager: Managing Multiple E-commerce Browser Agents from One Dashboard",
    metaTitle: "AI Browser Agent Manager for E-commerce Platforms",
    description: "One app for running five e-commerce browser agents: see every status, get updates in Slack and sign in when a person is needed.",
    metaDescription: "One dashboard for five e-commerce browser agents: Amazon, Flipkart, Myntra, Meesho and Ajio, run through GTWY with Slack updates and login links.",
    category: "AI Agents",
    keywords: ["AI browser agent manager", "browser agents", "browser agent dashboard", "e-commerce browser agents", "AI agent management", "GTWY agents", "Slack agent notifications"],
    published: "2026-12-23",
    image: {
      src: "/blog/ai-browser-agent-manager.png", width: 1600, height: 1000,
      alt: "Illustration of five browser windows for Amazon, Flipkart, Myntra, Meesho and Ajio wired to one dashboard, with a Slack update and a login link",
    },
    visual: { scene: "agents", caption: "Five browser agents, one dashboard, and a login link when a person is needed. Illustrative statuses." },
    ogImage: "/blog/ai-browser-agent-manager-og.png",
    cta: projectCta,
    relatedPosts: ["alexa-viasocket-automation", "linkedin-outreach-automation"],
    relatedGuides: ["ai-agents-vs-rpa-vs-workflow-automation", "build-vs-buy-ai-agents"],
    sections: [
      {
        id: "introduction",
        heading: "One agent is a tool, five are a team",
        blocks: [
          { t: "p", text: "The first browser agent is exciting. You watch a page open and move without anybody touching the mouse. By the fifth agent the excitement has turned into questions. Which one ran this morning? Did the third one finish? Why has the second one been quiet since yesterday?" },
          { t: "p", text: "The AI Browser Agent Manager was built to answer those questions. It is a dashboard for managing browser agents on five e-commerce platforms, with updates sent to Slack. This article explains how the pieces work together. It concentrates on management and reporting, because that is what the project does." },
        ],
      },
      {
        id: "what-are-browser-agents",
        heading: "What are browser agents?",
        blocks: [
          { t: "p", text: "A browser agent is software that works in a website through a web browser, as a person would. It opens a page, reads what is there and decides on its next step. It is useful when a website offers no practical connection for other software." },
          { t: "p", text: "This differs from older screen-recording tools, which repeat a fixed list of clicks. An AI agent reads the page and can cope with small changes in layout. In exchange it is usually slower than a direct connection, and it needs supervision. Our guide to [AI agents, RPA and workflows](/insights/ai-agents-vs-rpa-vs-workflow-automation) compares the options in more detail." },
        ],
      },
      {
        id: "challenges",
        heading: "Challenges of managing several browser agents",
        blocks: [
          { t: "p", text: "An agent works out of sight, and that is both its purpose and its weakness. With several of them, the lack of visibility becomes the main problem." },
          { t: "list", items: [
            ["Silence is ambiguous.", "An agent that reports nothing may have finished, failed or never started."],
            ["Each website behaves differently.", "Pages, layouts and sign-in methods vary, so the agents run into different problems."],
            ["Sign-ins expire.", "A website asks for a login, and the agent has to wait until a person helps."],
            ["Checking takes time.", "Opening five separate places to read five statuses is manual work of its own."],
            ["Problems are found late.", "Without an alert, a stopped agent is noticed only when somebody misses its work."],
          ] },
          { t: "p", text: "None of this is an argument against browser agents. It is an argument for planning how you will look after them before you build the second one. A useful test is to imagine that the person who created an agent is on holiday. Could a colleague tell whether it is healthy, and would they know what to do if it were not?" },
        ],
      },
      {
        id: "the-dashboard",
        heading: "Introducing the centralised dashboard",
        blocks: [
          { t: "p", text: "The manager brings the agents into one dashboard. Instead of treating each one as a separate experiment, the team sees them as a group." },
          { t: "project", name: "AI Browser Agent Manager", does: [
            "One dashboard for managing multiple browser agents",
            "Five platform agents: Amazon, Flipkart, Myntra, Meesho and Ajio",
            "Agents run through GTWY",
            "Reports and status updates in Slack",
            "Login links when a user needs to sign in",
          ] },
          { t: "diagram", id: "ba-board", caption: "Five agents side by side, each with its own status. Illustrative statuses, not the actual interface." },
          { t: "h3", id: "five-platforms", text: "The five platform agents" },
          { t: "p", text: "There is one agent for each platform: Amazon, Flipkart, Myntra, Meesho and Ajio. Giving each website its own agent keeps problems contained. If one platform changes a page, that agent can be examined while attention to the others continues as normal." },
          { t: "p", text: "We want to be precise about scope. This article does not claim that the agents place orders, compare prices, track stock or complete a checkout. The project described here manages the agents and reports on them. The platform names belong to their owners, and mentioning them does not suggest a partnership or an endorsement." },
        ],
      },
      {
        id: "gtwy",
        heading: "How the agents run through GTWY",
        blocks: [
          { t: "p", text: "The agents run through [GTWY](/technology#gtwy), Walkover’s platform for AI agents. In simple terms, GTWY is where the agents run, and the dashboard is where people manage them." },
          { t: "p", text: "Keeping those two jobs apart is a sound habit in any agent project. The part that does the work and the part that shows the work have different needs. A person looking at the dashboard should not have to understand how an agent is built in order to see whether it needs help." },
          { t: "general", text: "Think of a taxi office. The drivers are on the road, and the dispatcher looks at a board. The board does not drive the cars, but without it nobody would know which one had stopped." },
        ],
      },
      {
        id: "slack-updates",
        heading: "Slack reporting and status updates",
        blocks: [
          { t: "p", text: "A dashboard helps when somebody opens it. Slack helps during the rest of the day. The manager sends reports and status updates to Slack, so that the team hears from its agents in a place it already reads." },
          { t: "diagram", id: "ba-slack", caption: "Updates arrive in a channel the team already follows. Illustrative messages." },
          { t: "p", text: "Notifications need some restraint. If every small event creates a message, people mute the channel, and then the important message is missed too. When you plan updates for your own agents, sort them into three groups:" },
          { t: "list", items: [
            ["Needs a person now.", "For example, a sign-in is required. This should be easy to notice."],
            ["Good to know today.", "A run has finished or a report is ready."],
            ["Only for investigation.", "Technical detail that belongs in a log and not in a chat channel."],
          ] },
          { t: "insight", text: "The most valuable message an agent can send is “I am stuck, and here is what I need from you.”" },
        ],
      },
      {
        id: "login-links",
        heading: "Login links when a sign-in is required",
        blocks: [
          { t: "p", text: "Sooner or later a website asks the visitor to sign in. That is a normal security measure, and the right response is to involve the account holder. When a user needs to sign in, the manager provides a login link." },
          { t: "diagram", id: "ba-login", caption: "The agent waits, the person signs in and the work can continue. Simplified illustration." },
          { t: "p", text: "The benefit is clarity. The person learns which agent is waiting and has a direct way to help, without searching through five websites to find the one that has signed them out." },
          { t: "p", text: "Treat these links with care. Send them only to the people who should be able to sign in, avoid large channels, and never ask anyone to post a password in a chat. It is also wise to use an account with no more access than the task requires." },
        ],
      },
      {
        id: "benefits",
        heading: "Benefits of managing agents centrally",
        blocks: [
          { t: "list", items: [
            ["One view of everything.", "The team can see five agents without visiting five places."],
            ["Faster attention.", "A Slack update can bring a problem to light before anyone goes looking for it."],
            ["Clear requests for help.", "A login link turns “something is wrong” into one specific action."],
            ["Shared responsibility.", "Any colleague can check on the agents, not only the person who built them."],
          ] },
          { t: "p", text: "We have no published figures for time saved or success rates. Agents that work on public websites depend on pages that other companies control, so a fair evaluation needs a trial on the actual sites." },
        ],
      },
      {
        id: "use-cases",
        heading: "Practical use cases",
        blocks: [
          { t: "p", text: "A management layer becomes useful as soon as several agents work at the same time. These are examples of teams that might want one:" },
          { t: "table", caption: "Who could use an agent manager (examples)", head: ["Team", "What they need to know", "Helpful part"], rows: [
            ["E-commerce operations", "Whether each platform’s agent is running", "The dashboard"],
            ["A small team without a developer", "When a person has to step in", "Login links"],
            ["Managers", "What happened today, without opening another tool", "Slack updates"],
            ["Technical staff", "Which agent to examine first", "Status by platform"],
          ] },
          { t: "p", text: "Before running agents on any website, read its terms of use. Some sites limit or forbid automated access, and that should be settled before the first run. Our [browser agent development service](/services/browser-agent-development) begins with that question. If an official connection exists, [system integration](/services/system-integration) is normally the better choice." },
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        blocks: [
          { t: "p", text: "The AI Browser Agent Manager puts five platform agents in one dashboard. They run through GTWY, report in Slack and ask for a sign-in through a link when they need one. None of this makes the agents cleverer. It makes them visible, and that is what lets a team rely on them." },
          { t: "p", text: "If you already have two or three agents and keep asking whether they are still running, it is time to give them a shared home." },
        ],
      },
    ],
    faqs: [
      { q: "What is an AI browser agent manager?", a: "It is a dashboard for managing several browser agents together. Ours covers five e-commerce platform agents and sends reports and status updates to Slack." },
      { q: "Which platforms are supported?", a: "There are five platform agents: Amazon, Flipkart, Myntra, Meesho and Ajio." },
      { q: "What does GTWY do in this project?", a: "The agents run through GTWY, Walkover’s AI agent platform. The dashboard is where people manage them." },
      { q: "What happens when a website asks for a login?", a: "The manager provides a login link so that the user can sign in." },
      { q: "Can the agents place orders or compare prices?", a: "We do not claim that. This project covers managing the agents and reporting on their status." },
      { q: "Do websites allow browser agents?", a: "It depends on the website. Some limit or prohibit automated access, so read the terms of use before you run an agent." },
    ],
  },
  {
    slug: "alexa-viasocket-automation",
    title: "Voice-Controlled Business Apps: Connecting Alexa with viaSocket to Trigger App Actions",
    metaTitle: "Alexa and viaSocket: Voice-Controlled App Actions Demo",
    description: "Explore a proof of concept that takes a spoken command from Alexa through viaSocket to a finished action in your app.",
    metaDescription: "A proof of concept connecting Alexa with viaSocket: say a command, trigger an app action such as adding 5000 to a Google Sheet, and hear what happened.",
    category: "Voice Apps",
    keywords: ["Alexa viaSocket integration", "voice-controlled business apps", "Alexa for business", "voice commands Google Sheets", "voice workflows", "viaSocket", "Alexa proof of concept"],
    published: "2026-12-23",
    image: {
      src: "/blog/alexa-viasocket-automation.png", width: 1600, height: 1000,
      alt: "Illustration of a voice command leaving a smart speaker, passing through viaSocket and writing 5000 into a spreadsheet cell",
    },
    visual: { scene: "voice", caption: "A spoken sentence becomes a value in a sheet. Proof of concept using test accounts." },
    ogImage: "/blog/alexa-viasocket-automation-og.png",
    cta: projectCta,
    relatedPosts: ["ai-browser-agent-manager", "clickup-task-reminder-automation"],
    relatedGuides: ["how-to-connect-different-business-applications", "zapier-vs-make-vs-n8n-vs-custom-code"],
    sections: [
      {
        id: "introduction",
        heading: "What if you could simply say it?",
        blocks: [
          { t: "p", text: "Most business software expects you to sit down, open something and type. That is fine at a desk. It is less convenient when you are holding a box, driving between meetings or walking out of the door with a number in your head that needs to be written down." },
          { t: "p", text: "Our team built a small proof of concept to explore a different way in. It connects Alexa, Amazon’s voice assistant, with viaSocket, Walkover’s platform for connecting apps, so that a spoken command can trigger an action in an app. This article explains how it works, how long it takes and where its limits are." },
          { t: "p", text: "Please read it as a report on an experiment. This is a demo that uses test accounts. It is not a finished product, and it has not been deployed commercially." },
        ],
      },
      {
        id: "voice-automation",
        heading: "What is a voice-controlled workflow?",
        blocks: [
          { t: "p", text: "A voice-controlled workflow starts with a spoken instruction. The voice part is only the trigger. Behind it is the same kind of workflow that could be started by a form, an email or a schedule." },
          { t: "p", text: "That distinction is useful because it separates two questions. Can the assistant understand what I said? And can the workflow do what I asked? A good result needs a yes to both, and each can fail for its own reasons." },
          { t: "project", name: "Alexa and viaSocket", does: [
            "Connects Alexa with viaSocket",
            "Triggers application actions from voice commands",
            "Can add a value such as 5000 to a Google Sheet by voice",
            "Takes roughly 35 to 60 seconds to run",
            "Occasionally sends the result as a follow-up message",
          ], status: { label: "Proof of concept", live: false, text: "This is a demo built with test accounts. It is not a commercial release, and the timings describe what we have seen so far." } },
        ],
      },
      {
        id: "two-parts",
        heading: "Two parts with two different jobs",
        blocks: [
          { t: "h3", id: "alexa", text: "What Alexa does" },
          { t: "p", text: "Alexa is the part that listens and speaks. It hears the command, turns speech into something software can use and passes the request on. When there is something to report, it is also the voice that replies. It does not need to know what a Google Sheet is." },
          { t: "h3", id: "viasocket", text: "What viaSocket does" },
          { t: "p", text: "[viaSocket](/technology#viasocket) is the part that acts. It receives the request and carries out the action in the connected app. viaSocket is an integration platform with connectors for more than 2,300 apps, although this demo should not be taken as proof that every one of them has been tested by voice." },
          { t: "diagram", id: "vx-flow", caption: "Alexa handles the conversation and viaSocket handles the action. Simplified illustration." },
        ],
      },
      {
        id: "how-commands-work",
        heading: "How a voice command triggers an app action",
        blocks: [
          { t: "p", text: "Between the sentence and the result there are four steps:" },
          { t: "list", ordered: true, items: [
            ["You speak.", "The command says what should happen and includes any value that is needed."],
            ["Alexa passes it on.", "The spoken request leaves the assistant and reaches viaSocket."],
            ["viaSocket runs the action.", "The connected application is updated."],
            ["You hear back.", "A response tells you about the result, sometimes in a later message."],
          ] },
          { t: "p", text: "Each step depends on the one before it. If the number is misheard in the first step, the remaining three will carry out the wrong instruction perfectly." },
          { t: "p", text: "For that reason, the wording of a command deserves some thought. A good voice command is short, contains one action and puts the important value where it is easy to hear. “Add 5000 to my sheet” is a better instruction than a long sentence with a date, a category and two amounts, because there is less to misunderstand and less for the speaker to remember. If a task needs several pieces of information, a form is probably the kinder choice." },
        ],
      },
      {
        id: "google-sheets-example",
        heading: "Example: adding 5000 to a Google Sheet",
        blocks: [
          { t: "p", text: "The clearest demonstration is a small one. The user asks Alexa to add 5000 to a Google Sheet. viaSocket receives the request, and the value appears in the sheet. Nobody opened a laptop, found the file or clicked on a cell." },
          { t: "diagram", id: "vx-sheet", caption: "The spoken number arrives in the sheet as a new entry. Illustrative sheet and wording." },
          { t: "p", text: "It is an ordinary task, and that is why it makes a good test. The result is easy to check, a mistake is easy to undo, and anyone can understand what was supposed to happen. If a voice workflow cannot do this dependably, it is not ready for anything more important." },
          { t: "general", text: "A shop owner might say the day’s cash total while closing the till. The number would be waiting in the sheet the next morning, ready to be checked against the receipts." },
        ],
      },
      {
        id: "timing",
        heading: "Execution time and follow-up messages",
        blocks: [
          { t: "p", text: "The demo currently takes approximately 35 to 60 seconds from the command to the result. We mention this early in any conversation about voice, because people expect an assistant to answer at once." },
          { t: "diagram", id: "vx-time", caption: "The usual window for a result is 35 to 60 seconds, and some results follow in a separate message." },
          { t: "h3", id: "is-it-fast-enough", text: "Is that fast enough?" },
          { t: "p", text: "It depends on the task. If you want to record a figure and move on, waiting less than a minute may not matter, since you are already doing something else. If you need an answer before you can continue, such as a stock level while a customer waits, it is too slow." },
          { t: "insight", text: "At this speed, voice is good for handing over a task. It is not yet good for a conversation." },
          { t: "h3", id: "follow-up-results", text: "When the result arrives later" },
          { t: "p", text: "Occasionally the outcome comes as a follow-up message and not as part of the first reply. The user should know that this can happen. Without that knowledge, a person may assume that the command failed and repeat it, and then the sheet contains 5000 twice." },
        ],
      },
      {
        id: "use-cases",
        heading: "Potential business use cases",
        blocks: [
          { t: "p", text: "We have not deployed any of the following. They are ideas that match what the demo suggests: short commands, simple actions and no need for an instant answer." },
          { t: "table", caption: "Ideas that could suit a voice command", head: ["Situation", "What someone might say", "Why voice could help"], rows: [
            ["Closing a shop", "A cash total for the day", "Hands and attention are elsewhere"],
            ["Working in a store room", "A count of boxes", "No keyboard nearby"],
            ["Leaving a meeting", "A task to remember", "The idea is recorded before it fades"],
            ["Travelling by car", "An expense amount", "Typing would be unsafe"],
          ] },
          { t: "p", text: "Some tasks are poor candidates. Payments, deletions and messages to customers should not depend on one spoken sentence with no confirmation. Neither should anything private that other people in the room might overhear." },
        ],
      },
      {
        id: "limitations",
        heading: "Current limitations",
        blocks: [
          { t: "p", text: "A proof of concept is meant to show what is possible and to uncover what is missing. These are the limits we would want any interested team to know about:" },
          { t: "list", items: [
            ["It uses test accounts.", "It has not been used with live business data or a large number of users."],
            ["It is not instant.", "Expect roughly 35 to 60 seconds."],
            ["Responses vary.", "Some results arrive as follow-up messages."],
            ["Speech can be misheard.", "Names, long numbers and noisy rooms are difficult for any voice assistant."],
            ["Shared devices raise questions.", "A business would need to decide who may give commands and which actions are allowed."],
          ] },
          { t: "h3", id: "before-real-use", text: "What real use would require" },
          { t: "p", text: "Moving from a demo to daily work would mean answering several questions first. How is the speaker identified? Which actions need a spoken confirmation? What happens when the app is unavailable? Who can see the history of commands? None of these is unusual, but each takes design and testing." },
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        blocks: [
          { t: "p", text: "The Alexa and viaSocket proof of concept shows that a spoken sentence can start a workflow and change something in an app. Adding 5000 to a Google Sheet is a small act, but it exercises the complete path from voice to action to response. It is a demo with test accounts, it takes about 35 to 60 seconds, and we describe it on those terms." },
          { t: "p", text: "If the idea fits your work, begin with the workflow and not the voice. Once an action runs reliably from a button, adding a spoken trigger is a much smaller step. Our [workflow design](/services/workflow-automation) and [system integration](/services/system-integration) services cover the groundwork." },
        ],
      },
    ],
    faqs: [
      { q: "Can Alexa trigger actions in business apps?", a: "Our proof of concept shows that it can. A voice command to Alexa is passed to viaSocket, which carries out an action in a connected app." },
      { q: "Is this available as a product?", a: "No. It is a proof of concept that uses test accounts. It has not been deployed commercially." },
      { q: "What can the demo do?", a: "It triggers app actions by voice. The example in this article adds 5000 to a Google Sheet." },
      { q: "How long does a command take?", a: "Approximately 35 to 60 seconds at present. It is not instant." },
      { q: "Will Alexa always confirm the result straight away?", a: "Not always. Occasionally the result arrives in a follow-up message, so wait before you repeat a command." },
      { q: "Is voice suitable for payments or sensitive data?", a: "We would not recommend it without identity checks and a confirmation step. Short, low-risk tasks are a better place to begin." },
    ],
  },
  {
    slug: "continuum-project-work-management",
    title: "Continuum: A Centralized Project and Work Management Dashboard for Teams",
    metaTitle: "Continuum: A Project and Work Management Dashboard",
    description: "Understand how a private project tracking dashboard organizes tasks, decisions, blockers, and project status in one place.",
    metaDescription: "Continuum is a private project dashboard for tasks, decisions, blockers and status, updated in plain language with help from Claude Code or Codex.",
    category: "Project Management",
    keywords: ["project and work management dashboard", "project tracking dashboard", "centralized project management", "task and blocker tracking", "decision log", "plain language project updates", "Claude Code project dashboard"],
    published: "2026-12-23",
    image: {
      src: "/blog/continuum-project-work-management.png", width: 1600, height: 1000,
      alt: "Illustration of one plain sentence whose three parts drop into a dashboard as a finished task, a decision and a blocker",
    },
    visual: { scene: "continuum", caption: "One plain sentence updates a task, a decision and a blocker. Illustrative project." },
    ogImage: "/blog/continuum-project-work-management-og.png",
    cta: projectCta,
    relatedPosts: ["clickup-task-reminder-automation", "hr-management-automation"],
    relatedGuides: ["how-to-implement-ai-in-an-existing-business"],
    sections: [
      {
        id: "introduction",
        heading: "“Where are we with this?”",
        blocks: [
          { t: "p", text: "It is the most common question in project work, and the answer is seldom in one place. The task list shows what remains. The reason for last month’s change of direction is in a chat. The thing that is actually holding everyone up was mentioned in a call and never written down." },
          { t: "p", text: "Continuum is a dashboard our team built to keep those pieces together: tasks, decisions, blockers and the status of each project. What makes it unusual is how it is updated. You describe what happened in ordinary words, and Claude Code or Codex helps to update the dashboard." },
          { t: "p", text: "Continuum is a private project. It is not a public product, and you cannot sign up for it. We are sharing the thinking behind it because the problem is familiar to almost every team." },
        ],
      },
      {
        id: "challenges",
        heading: "Challenges of tracking project progress",
        blocks: [
          { t: "p", text: "Few projects suffer from a lack of tools. They suffer because the record of the project and the reality of the project slowly move apart." },
          { t: "list", items: [
            ["Updating is a separate chore.", "The work is finished, but the board still says “in progress”, because changing it means opening another tool."],
            ["Decisions disappear.", "Everybody remembers that something was agreed. Nobody remembers why."],
            ["Blockers are mentioned, not recorded.", "A person says that they are waiting for an answer, and the conversation moves on."],
            ["Status is a matter of opinion.", "Ask three people how the project is going and you may hear three different replies."],
            ["Returning is expensive.", "After two weeks on something else, the first hour goes on working out where you stopped."],
          ] },
          { t: "p", text: "The last point grows with every extra project. Someone who looks after five of them pays that cost several times a week." },
        ],
      },
      {
        id: "introducing-continuum",
        heading: "Introducing Continuum",
        blocks: [
          { t: "p", text: "The name describes the aim. A project should read as one continuous story, even when the work on it is interrupted." },
          { t: "project", name: "Continuum", does: [
            "A centralised dashboard for projects",
            "Visible project status",
            "Task tracking",
            "A record of decisions and blockers",
            "Updates written in plain language",
            "Claude Code or Codex helps to update the dashboard",
          ], status: { label: "Private project", live: false, text: "Continuum is a private project. It is not offered as a public software product." } },
          { t: "p", text: "It is deliberately narrow. We do not describe it as a replacement for a full project management suite, and it does not make decisions about your work." },
        ],
      },
      {
        id: "dashboard-and-status",
        heading: "A central dashboard with visible status",
        blocks: [
          { t: "p", text: "The dashboard gives every project a place on the same page. Before opening any of them, you can see what exists and how each one stands." },
          { t: "diagram", id: "ct-board", caption: "Several projects on one page, each with its status and its tasks. Illustrative projects." },
          { t: "h3", id: "project-status", text: "Why status deserves its own space" },
          { t: "p", text: "A status is a summary that somebody has thought about. A list of forty tasks contains more information, but it does not tell you whether to worry. One honest line, such as “waiting for the client’s logo”, often does." },
          { t: "h3", id: "task-tracking", text: "Task tracking" },
          { t: "p", text: "Tasks are the smallest unit of progress. Each one says what needs to be done and how far it has come. Good tasks are written so that anyone could tell whether they are finished. “Improve the login page” could go on for ever. “Show an error message when the password is wrong” has an end." },
        ],
      },
      {
        id: "decisions-and-blockers",
        heading: "Managing decisions and blockers",
        blocks: [
          { t: "p", text: "Most trackers handle tasks well and leave the rest to chat. Continuum treats decisions and blockers as things worth recording in their own right, because they explain what a task list cannot." },
          { t: "diagram", id: "ct-log", caption: "A decision explains the past, and a blocker explains the present. Illustrative entries." },
          { t: "h3", id: "decisions", text: "Decisions: why the project looks like this" },
          { t: "p", text: "A recorded decision saves the team from having the same discussion twice. It does not need to be long. What was chosen, why, and what was rejected will usually fit in two sentences. Six months later those two sentences may be the most valuable text in the project." },
          { t: "h3", id: "blockers", text: "Blockers: why it is not moving" },
          { t: "p", text: "A blocker is different from an unfinished task. The work could continue, but something outside it has to happen first. Writing it down makes the waiting visible, and it raises the useful question: who can remove this?" },
          { t: "insight", text: "Tasks show what is left. Decisions show why. Blockers show what to do next." },
        ],
      },
      {
        id: "plain-language",
        heading: "Updating the dashboard in plain language",
        blocks: [
          { t: "p", text: "Every tracker depends on people keeping it up to date, and most people stop. The usual reason is friction: open the tool, find the item, change a field, choose a label and repeat. Continuum accepts updates in plain language, so the update can look like the message you would have sent to a colleague anyway." },
          { t: "diagram", id: "ct-update", caption: "From one sentence to three changes on the dashboard, with a person checking the result. Illustrative update." },
          { t: "general", text: "“The login page is done. We chose email codes instead of passwords. Still waiting for the API key.” One message contains a finished task, a decision and a blocker." },
          { t: "h3", id: "claude-code-codex", text: "How Claude Code or Codex helps" },
          { t: "p", text: "Claude Code and Codex are AI coding assistants that work from written instructions. Here one of them takes the plain-language update and helps to make the matching changes in the dashboard. For somebody who already works with such an assistant, the update happens where the work happens." },
          { t: "p", text: "The assistant helps with the writing and not with the judgement. It does not decide priorities, and it does not know anything it has not been told. If an update is unclear, the entry will be unclear too. It is worth reading the result, in the same way that you would read a message before sending it." },
          { t: "h3", id: "good-updates", text: "Writing an update that works" },
          { t: "list", items: [
            ["Name the project.", "It is obvious to you, but not to a reader who follows several."],
            ["Say what changed.", "“Finished the export” is clearer than “good progress on the export”."],
            ["Give the reason for a decision.", "The choice alone will puzzle somebody later."],
            ["Say who or what you are waiting for.", "A blocker without a name is difficult to remove."],
          ] },
        ],
      },
      {
        id: "benefits",
        heading: "Benefits of centralised project visibility",
        blocks: [
          { t: "p", text: "We have not measured the effect of Continuum, so these are reasons and not results:" },
          { t: "list", items: [
            ["Less time spent rebuilding context.", "The state of a project can be read, so it does not have to be remembered."],
            ["Updates are more likely to happen.", "Writing a sentence is easier than filling in a form."],
            ["Fewer repeated discussions.", "The reason for a decision is available when somebody asks about it again."],
            ["Waiting becomes visible.", "A blocker on the page is harder to ignore than one mentioned in a call."],
            ["Easier planning.", "Seeing the projects together shows which one needs attention first."],
          ] },
          { t: "p", text: "There is a cost as well. A dashboard is only as honest as its last update, and an out-of-date one can mislead more than having none. Choose a regular moment for updates, such as the end of the working day." },
        ],
      },
      {
        id: "is-it-right-for-you",
        heading: "Would this approach suit your team?",
        blocks: [
          { t: "p", text: "Continuum itself is private, but the pattern can be borrowed. If your team is happy with an existing tool, keep it and improve what happens around it. Our article on [ClickUp task reminders](/blog/clickup-task-reminder-automation) shows how to catch overdue and incomplete tasks without changing tools." },
          { t: "p", text: "If decisions and blockers keep getting lost, try the simplest version first: one shared page for each project with three headings, updated every day for a month. If people use it, you will know what a proper tool should do. A [custom business application](/services/custom-business-applications) can then be designed around habits that already exist." },
        ],
      },
      {
        id: "conclusion",
        heading: "Conclusion",
        blocks: [
          { t: "p", text: "Continuum keeps project status, tasks, decisions and blockers in one dashboard. Updates are written in plain language, and Claude Code or Codex helps to turn them into changes on the page. It is a private project with a modest purpose: to make sure that the answer to “where are we with this?” is already written down." },
          { t: "p", text: "Whichever tool you use, record the reasons and the obstacles along with the tasks. They are the first things people forget." },
        ],
      },
    ],
    faqs: [
      { q: "What is Continuum?", a: "It is a private project and work management dashboard that keeps project status, tasks, decisions and blockers in one place." },
      { q: "Can I sign up for Continuum?", a: "No. It is a private project and not a public software product. If you have a similar need, we can discuss a system for your team." },
      { q: "How is the dashboard updated?", a: "Updates are written in plain language, and Claude Code or Codex helps to make the matching changes in the dashboard." },
      { q: "What is the difference between a task and a blocker?", a: "A task is work that somebody can do. A blocker is something that has to happen before the work can continue, such as an answer or an approval." },
      { q: "Why record decisions?", a: "A short note about what was chosen and why saves the team from repeating the discussion, and it helps people who join later." },
      { q: "Does the AI make project decisions?", a: "No. The assistant helps to update the dashboard. Priorities, choices and checks remain with people." },
    ],
  },
];

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const blockText = (b: Block): string[] => {
  switch (b.t) {
    case "p": case "h3": case "insight": case "general": return [b.text];
    case "list": return b.items.flat();
    case "project": return [b.name, ...b.does, b.status?.text ?? ""];
    case "table": return [b.caption, ...b.head, ...b.rows.flat()];
    default: return [];
  }
};

const countWords = (a: BlogInput) =>
  [a.title, a.description, ...a.sections.flatMap((s) => [s.heading, ...s.blocks.flatMap(blockText)]), ...a.faqs.flatMap((f) => [f.q, f.a])]
    .map(plain).join(" ").split(/\s+/).filter(Boolean).length;

export const blogPosts: BlogPost[] = posts.map((a) => {
  const words = countWords(a);
  return { ...a, words, readMinutes: Math.max(2, Math.round(words / 220)) };
});

export const getPost = (slug: string) => blogPosts.find((a) => a.slug === slug);
/** Title for display: keeps a number with the word after it ("5 Tasks"), and "E-commerce", together when the line wraps. */
export const displayTitle = (a: Pick<BlogPost, "title">) => a.title.replace(/(\d) /g, "$1\u00a0").replace(/\bE-/g, "E\u2011");
export const postHref = (a: Pick<BlogPost, "slug">) => `/blog/${a.slug}`;
