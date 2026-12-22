// Crawls a running site, checks every internal link returns 200 and each page has one <h1>, a unique <title>, a canonical and JSON-LD.
const base = process.argv[2] || "http://localhost:3100";
const seen = new Map(); const queue = ["/"]; const titles = new Map(); const problems = [];
while (queue.length) {
  const path = queue.shift(); if (seen.has(path)) continue;
  const res = await fetch(base + path); seen.set(path, res.status);
  if (res.status !== 200) { problems.push(`${res.status} ${path}`); continue; }
  if (!(res.headers.get("content-type") || "").includes("text/html")) continue;
  const html = await res.text();
  const h1 = (html.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) problems.push(`${path}: ${h1} h1`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]; if (titles.has(title)) problems.push(`${path}: duplicate title with ${titles.get(title)}`); titles.set(title, path);
  if (!/rel="canonical"/.test(html) && path !== "/404-test") problems.push(`${path}: no canonical`);
  if (!/application\/ld\+json/.test(html)) problems.push(`${path}: no JSON-LD`);
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) { const p = m[1]; if (!p.startsWith("/_next") && !seen.has(p)) queue.push(p); }
}
const nf = await fetch(base + "/does-not-exist"); if (nf.status !== 404) problems.push(`404 page returned ${nf.status}`);
console.log(`Crawled ${seen.size} URLs`); problems.forEach((p) => console.log("PROBLEM", p));
process.exit(problems.length ? 1 : 0);
