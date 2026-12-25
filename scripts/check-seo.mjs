// Usage: node scripts/check-seo.mjs https://intellve-website.vercel.app
import { readFileSync } from "node:fs";
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const load = (f) => JSON.parse(readFileSync(new URL(`../src/seo/${f}`, import.meta.url), "utf8"));
const pages = load("pages.json"), map = load("redirect-map.json");
const SITE = "https://intellve.com", problems = [];
const decode = (s) => s.replace(/&#(x?)([0-9a-f]+);/gi, (_, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10)))
  .replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const squash = (s) => s.replace(/\s+/g, " ").trim();
const bad = (where, what) => problems.push(`${where}: ${what}`);

for (const [path, want] of Object.entries(pages)) {
  const res = await fetch(base + path);
  if (res.status !== 200) { bad(path, `returned ${res.status}`); continue; }
  const html = await res.text();
  const titles = [...html.matchAll(/<title[^>]*>([^<]*)<\/title>/g)].map((m) => decode(m[1]));
  if (titles[0] !== want.title) bad(path, `title is "${titles[0]}"`);
  const metas = [...html.matchAll(/<meta\s[^>]*>/g)].map((m) => m[0]).filter((t) => /name="description"/.test(t));
  if (metas.length !== 1 || decode(metas[0].match(/content="([^"]*)"/)?.[1] ?? "") !== want.description) bad(path, "description is missing, wrong or repeated");
  const canon = html.match(/<link\s[^>]*rel="canonical"[^>]*>/)?.[0].match(/href="([^"]*)"/)?.[1]?.replace(/\/$/, "");
  if (canon !== (path === "/" ? SITE : SITE + path)) bad(path, `canonical is ${canon}`);
  if (/<meta\s[^>]*name="robots"[^>]*noindex/.test(html)) bad(path, "is set to noindex");
  const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (blocks.length !== 1) { bad(path, `has ${blocks.length} schema blocks, expected 1`); continue; }
  const faq = JSON.parse(blocks[0][1])["@graph"]?.find((n) => n["@type"] === "FAQPage")?.mainEntity ?? [];
  if (faq.length !== want.faqs.length) bad(path, `schema has ${faq.length} FAQs, expected ${want.faqs.length}`);
  const text = squash(decode(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ")));
  for (const f of want.faqs) if (!text.includes(squash(f.q)) || !text.includes(squash(f.a))) bad(path, `FAQ not visible on the page: "${f.q}"`);
}
for (const r of [...map.permanent, ...map.resources]) {
  const allowed = [r.destination, r.until].filter(Boolean);
  const res = await fetch(base + r.source, { redirect: "manual" });
  const to = res.headers.get("location")?.replace(base, "");
  if (![301, 302, 307, 308].includes(res.status) || !allowed.includes(to)) { bad(r.source, `returned ${res.status}, location ${to}`); continue; }
  const end = await fetch(base + to.split("#")[0]);
  if (end.status !== 200) bad(r.source, `redirects to ${to}, which returned ${end.status}`);
}
for (const f of ["/og?path=/platform/watchhub", "/llms.txt", "/robots.txt", "/sitemap.xml", "/brand/intellve-logo-search.png"]) {
  const res = await fetch(base + f); if (res.status !== 200) bad(f, `returned ${res.status}`);
}
console.log(problems.length ? `${problems.length} problems:\n- ${problems.join("\n- ")}` : `All good: ${Object.keys(pages).length} pages and ${map.permanent.length + map.resources.length} redirects passed.`);
process.exit(problems.length ? 1 : 0);
