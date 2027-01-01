#!/usr/bin/env node
/**
 * Compares two crawls of crawl.mjs. Exit 1 on any difference.
 *
 *   node scripts/nulmeting/compare.mjs <voor.json.gz> <na.json.gz> [--tekst]
 *
 * Everything a search engine or a reader navigates by must be identical. The
 * text itself (`text`, `words`) changes by the day on pages such as the
 * landing page, so those are listed as a remark; --tekst makes them count too.
 */
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";

const files = process.argv.slice(2).filter(a => !a.startsWith("--"));
const strictText = process.argv.includes("--tekst");
const SOFT = new Set(["text", "words"]);
const load = file => new Map(JSON.parse(gunzipSync(readFileSync(file))).rows.map(r => [r.path, r]));
const [before, after] = files.map(load);

let differences = 0;
const textOnly = [];
const show = v => (v === undefined ? "(ontbreekt)" : JSON.stringify(v)).slice(0, 300);
for (const path of [...new Set([...before.keys(), ...after.keys()])].sort()) {
  const a = before.get(path), b = after.get(path);
  if (!a || !b) { console.log(`${a ? "WEG   " : "NIEUW "} ${path}`); differences++; continue; }
  let soft = false;
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (JSON.stringify(a[key]) === JSON.stringify(b[key])) continue;
    if (SOFT.has(key) && !strictText) { soft = true; continue; }
    differences++;
    if (Array.isArray(a[key]) && Array.isArray(b[key])) {
      const gone = a[key].filter(x => !b[key].includes(x)), added = b[key].filter(x => !a[key].includes(x));
      console.log(`ANDERS ${path} [${key}]\n  weg:   ${show(gone)}\n  nieuw: ${show(added)}`);
    } else console.log(`ANDERS ${path} [${key}]\n  voor: ${show(a[key])}\n  na:   ${show(b[key])}`);
  }
  if (soft) textOnly.push(path);
}
if (textOnly.length) console.log(`\nAlleen de tekst verschilt (telt niet mee): ${textOnly.length}\n  ${textOnly.slice(0, 20).join("\n  ")}`);
console.log(`\n${before.size} pagina's voor, ${after.size} na, ${differences} verschillen`);
process.exit(differences ? 1 : 0);
