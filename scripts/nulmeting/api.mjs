#!/usr/bin/env node
/**
 * The same baseline for the content API the phone app reads: a fixed sample of
 * chapters, commentaries, original text, cross references and lessons. Installed
 * app versions keep calling these, so the answers must stay byte for byte equal.
 *
 *   node scripts/nulmeting/api.mjs out.json.gz [--base https://<preview>.vercel.app]
 *   node scripts/nulmeting/compare.mjs scripts/nulmeting/api-baseline.json.gz out.json.gz
 *
 * Only hashes and field names are stored, never the text: part of it is licensed
 * and this repo is public.
 */
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const args = process.argv.slice(2);
const baseAt = args.indexOf("--base");
const BASE = (baseAt >= 0 ? args[baseAt + 1] : "https://www.bijbelstudie.io").replace(/\/$/, "");
const OUT = args.find((a, i) => !a.startsWith("--") && (baseAt < 0 || i !== baseAt + 1));
if (!OUT) { console.error("Gebruik: api.mjs <uitvoer.json.gz> [--base <url>]"); process.exit(2); }

// copy-guard: without it the server hides the licensed translations (bibleCopyPolicy.ts).
const HEADERS = { "User-Agent": "BijbelStudie-nulmeting/1.0", "X-Bs-Capabilities": "copy-guard" };
const rows = [];

/** Every field name in the answer, with its type; arrays count as one element. */
function shape(value, at = "", out = new Set()) {
  if (Array.isArray(value)) value.forEach(v => shape(v, `${at}[]`, out));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value)) shape(v, `${at}.${/^\d+$/.test(k) ? "#" : k}`, out);
  else out.add(`${at}:${value === null ? "null" : typeof value}`);
  return out;
}

/** `updatedAt` is when the server started, so it differs between any two deploys. */
const steady = body => body.replace(/"updatedAt":"[^"]*"/g, '"updatedAt":""');

async function get(path) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`${BASE}/api/v1/${path}`, { headers: HEADERS }).catch(error => ({ status: `FOUT ${error.message}` }));
    if ((res.status === 429 || res.status >= 500 || typeof res.status === "string") && attempt < 5) {
      await new Promise(done => setTimeout(done, 3000 * attempt));
      continue;
    }
    const body = res.text ? await res.text() : "";
    let json = null;
    try { json = JSON.parse(body); } catch { /* not JSON: the hash still counts */ }
    rows.push({
      path: `/api/v1/${path}`, status: res.status,
      shape: json ? [...shape(json)].sort() : [],
      body: createHash("sha1").update(steady(body)).digest("hex").slice(0, 16),
    });
    return json;
  }
}

const list = (json, ...keys) => {
  for (const key of keys) if (Array.isArray(json?.[key])) return json[key];
  return Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];
};
const nameOf = item => (typeof item === "string" ? item : item.id ?? item.name);

const SAMPLE = [["Genesis", 1], ["Psalmen", 51], ["Maleachi", 3], ["Johannes", 3], ["Openbaring", 22]];
const bibles = list(await get("bibles"), "bibles", "versions").map(nameOf);
const commentaries = list(await get("commentaries"), "commentaries").map(nameOf);
const studies = list(await get("studies"), "studies").map(nameOf);
const books = list(await get("bibles/statenvertaling/books"), "books").map(nameOf);
for (const book of books) await get(`bibles/statenvertaling/${encodeURIComponent(book)}/1`);
for (const [book, chapter] of SAMPLE) {
  const at = `${encodeURIComponent(book)}/${chapter}`;
  for (const id of bibles) await get(`bibles/${id}/${at}`);
  for (const id of commentaries) await get(`commentaries/${id}/${at}`);
  await get(`original/${at}`);
  await get(`crossrefs/${at}`);
}
for (const id of studies) await get(`studies/${encodeURIComponent(id)}/lessons/1`);

rows.sort((a, b) => (a.path < b.path ? -1 : 1));
writeFileSync(OUT, gzipSync(JSON.stringify({ base: BASE, at: new Date().toISOString(), rows }, null, 1)));
const tally = {};
for (const r of rows) tally[r.status] = (tally[r.status] ?? 0) + 1;
console.log(`${rows.length} API-antwoorden van ${BASE}: ${bibles.length} bijbels, ${commentaries.length} commentaren, ${books.length} boeken, ${studies.length} studies`, tally);
