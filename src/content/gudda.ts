/**
 * Copy for the GUDDA AI section. The company, messages and figures in the story are made up
 * for the demonstration, and the stage says so: nothing is searched, sent or posted.
 */
export const steps = [
  { short: "Discover", title: "It finds the right companies.", text: "GUDDA searches for businesses that automation could help, and studies their websites.", status: "Searching" },
  { short: "Reach out", title: "It starts the conversation.", text: "A personal email to each one, and LinkedIn posts that bring more people in.", status: "Writing" },
  { short: "Listen", title: "It listens to the reply.", text: "Every answer is read closely, to understand what the business really needs.", status: "Reading the reply" },
  { short: "Analyse", title: "It spots the busywork.", text: "The jobs people repeat by hand every day, and the hours each one takes.", status: "Finding manual work" },
  { short: "Plan", title: "It draws the plan.", text: "Those same jobs become one clear workflow, before anything is built.", status: "Planning" },
  { short: "Build", title: "It connects everything.", text: "Apps, APIs, databases and AI, plugged in and tested one by one.", status: "Building" },
  { short: "Run", title: "It does the work.", text: "The workflow runs day and night. Nobody has to press a button.", status: "Live" },
  { short: "Deliver", title: "Your team gets its week back.", text: "The business runs smoother, and GUDDA is already looking for the next thing to improve.", status: "Done" },
] as const;

/** One made-up customer, followed from first search to finished system. */
export const demo = {
  company: "Brightleaf Dental",
  about: "Dental clinic, six people",
  states: ["Strong fit", "Emailed", "Replied", "On autopilot"],
  query: "clinics that still book by phone",
  others: ["Northgate Physio", "Oak Lane Vets", "Harbour Opticians"],
  findings: ["Bookings by phone only", "No reminders", "No live chat"],
  subject: "Fewer phone calls at your front desk",
  email: "Hi Brightleaf team,\n\nI saw that bookings on your site are by phone only. We can take that work off your front desk.\n\nWhat takes up most of your week?",
  post: "Three jobs a clinic can stop doing by hand.",
  reply: "Hi! These four jobs eat our week:",
  answer: "Got it. Let me look at each one.",
  needs: ["Fewer calls at the desk", "Keep the tools they know", "People handle the hard cases"],
  /** `job` is how the customer says it, `step` is what it becomes in the workflow. */
  jobs: [
    { job: "Copying bookings into a sheet", step: "Save the booking", hours: 4, often: "40 times a day" },
    { job: "Phoning people to remind them", step: "Send a reminder", hours: 3, often: "Every afternoon" },
    { job: "Answering the same questions", step: "AI answers", hours: 2.5, often: "All day long" },
    { job: "Building the Friday report", step: "Write the report", hours: 1.5, often: "Every week" },
  ],
  start: "New message",
  brain: "AI reads it",
  notes: ["Easy questions, answered at once", "Bookings save themselves", "Anything unusual goes to a person"],
  apps: ["Email", "AI model", "WhatsApp", "CRM API", "Calendar", "Database"],
  build: ["connect email", "connect AI model", "connect WhatsApp", "connect CRM API", "connect calendar", "connect database"],
  log: ["09:02  question answered", "09:03  booking saved", "09:03  reminder set", "09:07  question answered", "09:11  booking saved", "17:00  report sent"],
} as const;

export const problems = [
  {
    chip: "Lost leads", say: "People message us at night. By morning, they've gone elsewhere.",
    we: ["When leads write, and who replies today", "An AI agent that answers in seconds", "Live on your website and WhatsApp", "We watch it, and fix what needs fixing", "Better answers, week after week"],
  },
  {
    chip: "Paperwork", say: "Every Friday disappears into invoices.",
    we: ["Where invoices arrive, and who checks them", "AI that reads each one and fills in your books", "Connected to your email and accounts", "Odd ones go to a person. We watch the rest", "New formats handled as they turn up"],
  },
  {
    chip: "Same questions", say: "We answer the same ten questions all day long.",
    we: ["What people ask, and what you tell them", "A support agent that knows your business", "Answering on your site, chat and email", "Hard questions go straight to your team", "Gaps found and filled as you grow"],
  },
] as const;
export const ourPart = ["Understand", "Build", "Deploy", "Manage", "Improve"] as const;

export const services = [
  { id: "leads", name: "AI Lead Generation and Sales", text: "Finds leads, follows up and books the call." },
  { id: "email", name: "Email and CRM Automation", text: "Every email sorted, every record up to date." },
  { id: "support", name: "Customer Support", text: "Answers day and night. Knows when to ask a person." },
  { id: "social", name: "Marketing and Social Media", text: "Plans, writes and schedules your posts." },
  { id: "data", name: "Data Entry and Reporting", text: "No more copying. Reports write themselves." },
  { id: "ops", name: "Business Operations", text: "Orders, approvals and updates keep moving." },
  { id: "booking", name: "Appointment Scheduling", text: "Booked, confirmed and reminded." },
  { id: "docs", name: "Document Processing", text: "Reads forms and invoices, then files them." },
  { id: "agents", name: "Custom AI Agents", text: "An AI worker shaped around one job of yours." },
  { id: "flows", name: "Complete Business Workflows", text: "The whole process, from start to finish." },
] as const;
export type ServiceId = (typeof services)[number]["id"];
