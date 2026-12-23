# MisterMake — Forward Deployed Engineering website (backed by Walkover)

Next.js 15 (App Router) + TypeScript. Every page is statically rendered; the one server route is `/api/lead`, so deploy to a Node host or Vercel, not a static-only host. No CSS framework: one design-token stylesheet (`src/app/globals.css`, "Quiet Machine" system) — monochrome, hairline structure, light-weight Inter Tight display type; follows the system light/dark theme. The hero is a generative canvas (`HeroLines`): tangled lines resolving into one line.

## Commands
```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (type-checks)
npm start            # serve the build
npm test             # content integrity tests
npm run test:crawl -- http://localhost:3000   # crawl every route: status, h1, title, canonical, JSON-LD, 404
```

## Configuration (`.env.local`, see `.env.example`)
| Variable | Purpose | Status |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical domain for metadata, sitemap, JSON-LD | **Set before deploy.** Default `https://solutions.walkover.in` is a placeholder |
| `NEXT_PUBLIC_BOOKING_URL` | Calendar for every "Book a call" button | Optional. Default is the cal.id team calendar (`bookingUrl` in `site.ts`), which books 30 minutes while the copy says 30–45 (`callLength`) |
| `LEAD_WEBHOOK_URL` | Server-only webhook that receives leads as JSON (e.g. a viaSocket flow into the CRM) | **Set before launch.** Without it the brief form falls back to WhatsApp and emails typed next to "Book a call" are not stored. Read at build time by `/contact`: rebuild after changing |
| `NEXT_PUBLIC_SERVICE_NAME` | Service descriptor next to "Walkover" | Default "Business Technology & AI Solutions" (naming not approved) |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container | Optional. Without it no third-party script loads |

All brand/contact data lives in `src/config/site.ts` (`brand` = MisterMake, `parentBrand` = Walkover, used only as backing). All copy lives in `src/content/*.ts`.

## Structure
- `src/app/` — routes: `/`, `/problems`, `/services`, `/services/[18 slugs]`, `/how-we-work`, `/technology`, `/industries`, `/results`, `/about`, `/insights`, `/insights/[slug]`, `/blog`, `/blog/[slug]`, `/contact`, 404, `sitemap.xml`, `robots.txt`, `llms.txt`
- `src/components/` — Header, Logo (MisterMake mark + wordmark), CTAs, HeroLines (generative hero canvas), Section/SectionHead, Manifesto (scroll-lit statement), FAQ, PageHero + breadcrumbs, FinalCta, Footer, SiteEffects (reveals, analytics)
- `src/content/blog.ts` — long-form blog articles as typed blocks (`project` = confirmed facts about our own systems, `general` = illustration); `src/components/blog/` — card, reading page, diagrams, contents list. Photos in `public/blog/` are under the Unsplash License, credited in each article
- Project articles (one automation project each) use animated scenes instead of photos: `heroes.tsx` (card and article picture), `projectDiagrams.tsx` (in-article diagrams), `motion.ts` + `Scene.tsx` (timelines, shared pause button), `visuals.css`. Newer projects keep picture and diagrams together in `scenes/<project>.tsx` (styles in `scenes/scenes.css`). The PNGs of the same name in `public/blog/` are stills of the hero scenes (1600×1000, and 1200×630 for link previews): re-export them if a hero scene changes
- `src/app/api/lead/route.ts` — lead intake: validation, honeypot, forwarding to `LEAD_WEBHOOK_URL`; `src/lib/lead.ts` — client helper
- `src/lib/seo.ts` — metadata + JSON-LD helpers; `src/lib/og.tsx` — share images; `src/lib/analytics.ts` — dataLayer events

## Analytics events (window.dataLayer)
`book_meeting`, `whatsapp`, `product_link` (with `location`), `email_capture` (domain only), `send_brief` (with `channel`: direct or whatsapp), `tool_pick`, and `high_intent_view` on service and technology pages. Any element with `data-track` is tracked.

## Deployment
Any Node host or Vercel: `npm run build && npm start`. Set env vars first. After launch: submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools (add verification tokens in `src/app/layout.tsx` metadata).
