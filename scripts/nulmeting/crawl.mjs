#!/usr/bin/env node
/**
 * Records how every public page of the Dutch site looks to a crawler, so the
 * internationalisation work can prove it changed nothing. Read-only GETs.
 *
 *   node scripts/nulmeting/crawl.mjs out.json.gz
 *   node scripts/nulmeting/crawl.mjs out.json.gz --base https://<preview>.vercel.app
 *   node scripts/nulmeting/compare.mjs scripts/nulmeting/baseline.json.gz out.json.gz
 *
 * Pages come from the live sitemap (always production, so a page that a preview
 * lost is reported) plus EXTRA below: routes that are public or redirect but
 * are deliberately not in the sitemap.
 */
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { sitemapUrls } from "../lib/sitemap.mjs";

const LIVE = "https://www.bijbelstudie.io";
const args = process.argv.slice(2);
const baseAt = args.indexOf("--base");
const BASE = (baseAt >= 0 ? args[baseAt + 1] : LIVE).replace(/\/$/, "");
const OUT = args.find((a, i) => !a.startsWith("--") && (baseAt < 0 || i !== baseAt + 1));
if (!OUT) { console.error("Gebruik: crawl.mjs <uitvoer.json.gz> [--base <url>]"); process.exit(2); }

const EXTRA = [
  "/robots.txt", "/sitemap.xml", "/app", "/inloggen", "/registreren", "/wachtwoord-vergeten",
  "/dashboard", "/lezen", "/studie", "/studies", "/notities", "/profiel", "/instellingen",
  "/groepen", "/vriendenkring", "/ranglijst", "/bronnen", "/abonnement", "/beheer",
  "/deze-pagina-bestaat-niet",
];
const CONCURRENCY = 4;
const HEADERS = { "User-Agent": "BijbelStudie-nulmeting/1.0" };

const decode = s => s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const clean = s => decode(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i")); return m ? decode(m[1]) : ""; };
const hash = s => createHash("sha1").update(s).digest("hex").slice(0, 12);
/** Absolute URLs on either host become paths, so a preview compares with production. */
const local = s => s.replaceAll(BASE, "").replaceAll(LIVE, "");

function types(node, found = new Set()) {
  if (Array.isArray(node)) node.forEach(n => types(n, found));
  else if (node && typeof node === "object") {
    for (const t of [node["@type"]].flat()) if (t) found.add(t);
    Object.values(node).forEach(n => types(n, found));
  }
  return found;
}

function read(path, status, headers, body) {
  const row = {
    path, status,
    location: local(headers.get("location") ?? ""),
    contentType: (headers.get("content-type") ?? "").split(";")[0],
    xRobots: headers.get("x-robots-tag") ?? "",
  };
  if (row.contentType !== "text/html") return { ...row, body: hash(local(body)) };

  const html = body.replace(/<!--[\s\S]*?-->/g, "");
  const metas = [...html.matchAll(/<meta\b[^>]*>/gi)].map(m => m[0]);
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map(m => m[0]);
  const meta = key => attr(metas.find(m => attr(m, "name") === key || attr(m, "property") === key) ?? "", "content");
  const jsonld = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map(m => {
    try { return [...types(JSON.parse(m[1]))]; } catch { return ["ONGELDIG"]; }
  }).flat();
  const visible = (html.split(/<body[^>]*>/i)[1] ?? "").replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, " ");
  const heads = level => [...visible.matchAll(new RegExp(`<h${level}\\b[^>]*>([\\s\\S]*?)</h${level}>`, "gi"))].map(m => clean(m[1]));
  const hrefs = [...visible.matchAll(/<a\b[^>]*\bhref="([^"]*)"/gi)].map(m => local(decode(m[1])));
  const text = clean(visible);
  return {
    ...row,
    lang: html.match(/<html[^>]*\blang="([^"]*)"/i)?.[1] ?? "",
    title: clean(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ""),
    description: meta("description"),
    robots: meta("robots"),
    canonical: local(attr(links.find(l => attr(l, "rel") === "canonical") ?? "", "href")),
    hreflang: links.filter(l => attr(l, "hreflang")).map(l => `${attr(l, "hreflang")} ${local(attr(l, "href"))}`).sort(),
    ogTitle: meta("og:title"), ogDescription: meta("og:description"), ogLocale: meta("og:locale"),
    jsonld: [...new Set(jsonld)].sort(),
    h1: heads(1), h2: heads(2),
    links: [...new Set(hrefs)].sort(),
    words: text.split(" ").length,
    text: hash(text),
  };
}

async function fetchPage(path) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(BASE + path, { redirect: "manual", headers: HEADERS });
      if (res.status >= 500 && attempt < 4) throw new Error(`HTTP ${res.status}`);
      return read(path, res.status, res.headers, await res.text());
    } catch (error) {
      if (attempt >= 4) return { path, status: `FOUT ${error.message}` };
      await new Promise(done => setTimeout(done, 1500 * attempt));
    }
  }
}

const paths = [...new Set([...(await sitemapUrls(LIVE)).map(u => new URL(u).pathname), ...EXTRA])].sort();
const rows = [];
const queue = [...paths];
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length) {
    rows.push(await fetchPage(queue.shift()));
    if (rows.length % 250 === 0) console.error(`${rows.length}/${paths.length}`);
  }
}));
rows.sort((a, b) => (a.path < b.path ? -1 : 1));
writeFileSync(OUT, gzipSync(JSON.stringify({ base: BASE, at: new Date().toISOString(), rows }, null, 1)));
const tally = {};
for (const r of rows) tally[r.status] = (tally[r.status] ?? 0) + 1;
console.log(`${rows.length} pagina's van ${BASE}`, tally);
if (rows.some(r => String(r.status).startsWith("FOUT"))) process.exit(1);
