import { absoluteUrl, site } from "@/config/site";
import { services } from "@/content/services";
import { products } from "@/content/products";
import { articleHref, articles } from "@/content/insights";
import { blogPosts, postHref } from "@/content/blog";
import { faqs } from "@/content/faqs";
import { processSteps } from "@/content/process";

export const dynamic = "force-static";

/** Supplementary machine-readable summary (llmstxt.org format). Does not guarantee AI rankings. */
export function GET() {
  const body = `# ${site.brand} — ${site.serviceName}

> ${site.description}

${site.brand} is the forward deployed engineering team of ${site.parentBrand} (${site.legalName}), a communication and AI company based in ${site.city}, India, building software since ${site.foundingYear}. Its products are used by ${site.facts.businesses}. The business solutions team works with startups, growing businesses and enterprises in any industry, using forward deployed engineering: understand the problem, design the solution, build, integrate, deploy and manage it under an agreed scope.

Contact: book a call at ${absoluteUrl("/contact")} (${site.hours}). Parent company: ${site.parentUrl}

## Key pages
- [Problems we solve](${absoluteUrl("/problems")}): Operational and technology problems, with solutions
- [Services](${absoluteUrl("/services")}): All ${services.length} services
- [How we work](${absoluteUrl("/how-we-work")}): Six-step delivery process, terms, and comparison with the alternatives
- [Forward deployed engineering: a buyer's guide](${absoluteUrl("/forward-deployed-engineering")}): What FDE is, how it compares, how it is priced, risks
- [Technology ecosystem](${absoluteUrl("/technology")}): Walkover-built products used in delivery
- [Industries](${absoluteUrl("/industries")})
- [About MisterMake](${absoluteUrl("/about")})
- [Contact](${absoluteUrl("/contact")})

## Services
${services.map((s) => `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.short}`).join("\n")}

## How we work
${processSteps.map((s, i) => `${i + 1}. ${s.title}: ${s.short}`).join("\n")}

## Walkover products (official logos on ${absoluteUrl("/technology")})
${products.map((p) => `- [${p.name}](${p.url}) (${p.status}): ${p.category}. ${p.official} How we use it: ${p.role}`).join("\n")}

## Works with your existing tools
Customers keep the software they already use. Common examples: WhatsApp, Gmail, Outlook, HubSpot, Salesforce, Zoho CRM, Tally, QuickBooks, Zoho Books, Xero, Shopify, Razorpay, Stripe, Google Sheets, Excel, Airtable, Notion, Slack, Microsoft Teams, ChatGPT, Claude and Gemini. They are connected through viaSocket's 2,300+ app connectors or a custom integration.

## Guides
${articles.map((a) => `- [${a.title}](${absoluteUrl(articleHref(a))}): ${a.description}`).join("\n")}

## Blog
${blogPosts.map((p) => `- [${p.title}](${absoluteUrl(postHref(p))}): ${p.description}`).join("\n")}

## FAQ
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
