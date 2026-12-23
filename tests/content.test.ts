import { test } from "node:test";
import assert from "node:assert/strict";
import { services } from "../src/content/services.ts";
import { products } from "../src/content/products.ts";
import { problems } from "../src/content/problems.ts";
import { productDemos } from "../src/content/productDemos.ts";
import { articles } from "../src/content/insights.ts";

const slugs = new Set(services.map((s) => s.slug));
const pids = new Set(products.map((p) => p.id));

test("18 services with unique slugs and meta", () => {
  assert.equal(services.length, 18);
  assert.equal(slugs.size, 18);
  assert.equal(new Set(services.map((s) => s.metaTitle)).size, 18, "meta titles unique");
  for (const s of services) assert.ok(s.metaDescription.length <= 170, `${s.slug} description too long`);
});

test("all cross references resolve", () => {
  for (const s of services) {
    s.related.forEach((r) => assert.ok(slugs.has(r), `${s.slug} → ${r}`));
    s.products.forEach((p) => assert.ok(pids.has(p), `${s.slug} → product ${p}`));
  }
  problems.forEach((p) => p.services.forEach((r) => assert.ok(slugs.has(r), `${p.id} → ${r}`)));
  problems.forEach((p) => p.builtWith.forEach((r) => assert.ok(pids.has(r), `${p.id} → product ${r}`)));
  articles.forEach((a) => a.related.forEach((r) => assert.ok(slugs.has(r), `${a.slug} → ${r}`)));
});

test("products use official https URLs", () => {
  for (const p of products) assert.match(p.url, /^https:\/\//);
});

test("every product has a demo, and every demo a product", () => {
  assert.deepEqual(productDemos.map((d) => d.id).sort(), [...pids].sort());
});

test("no banned hype words in copy", () => {
  const banned = /\b(revolutionary|cutting-edge|game-changing|next-generation|seamless(ly)?|transformative)\b/i;
  const text = JSON.stringify({ services, products, productDemos, problems, articles });
  assert.doesNotMatch(text, banned);
});

test("articles: unique slugs, and every internal link points to a real page", async () => {
  const { articleHref } = await import("../src/content/insights.ts");
  assert.equal(new Set(articles.map((a) => a.slug)).size, articles.length);
  const routes = new Set([
    "/", "/problems", "/services", "/how-we-work", "/technology", "/industries", "/results", "/about", "/insights", "/contact",
    ...services.map((s) => `/services/${s.slug}`),
    ...articles.map((a) => articleHref(a)),
  ]);
  const anchors = new Set(products.map((p) => p.id));
  for (const a of articles) {
    const text = JSON.stringify([a.sections, a.faqs ?? []]);
    for (const [, href] of text.matchAll(/\]\((\/[^)]*)\)/g)) {
      const [path, hash] = href.split("#");
      assert.ok(routes.has(path), `${a.slug}: link to unknown page ${href}`);
      if (path === "/technology" && hash) assert.ok(anchors.has(hash), `${a.slug}: unknown product anchor ${href}`);
    }
    if (a.faqs) assert.doesNotMatch(JSON.stringify(a.faqs), /\b(revolutionary|cutting-edge|game-changing|seamless(ly)?|transformative)\b/i);
  }
});
