#!/usr/bin/env node
/**
 * Checks the dictionaries against nl.json.
 *
 *   node scripts/i18n/check.mjs            table of every language
 *   node scripts/i18n/check.mjs de         every fault in German, exit 1 if any
 *   node scripts/i18n/check.mjs --proef    write dict/proef.json, nl.json with marks around each text
 *
 * A build in the test language "proef" shows at a glance what is still Dutch
 * without going through the dictionary: everything outside the marks.
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import path from "node:path";

const DIR = path.resolve(import.meta.dirname, "../../lib/i18n/dict");
const load = l => JSON.parse(readFileSync(path.join(DIR, `${l}.json`), "utf8"));
const nl = load("nl"), keys = Object.keys(nl);
const holes = s => [...s.matchAll(/\{\w+\}/g)].map(m => m[0]).sort().join(" ");
const edge = s => `${/^\s/.test(s)}${/\s$/.test(s)}`;
/** Words that exist in Dutch and not in the other languages we ship. */
// Words that are Dutch and nothing else in the languages we make ("je" is French and German too).
const DUTCH = /\b(het|een|jouw|niet|jij|wordt|hebt|geen|deze|naar|nog|lees|versen|versie|versies|hoofdstuk(ken)?|uitleg|bijbelstudie)\b/i;
/** Real words in that language too, and our own address. */
const ALSO = { de: /\bversen\b/gi, es: /\blees\b/gi, en: /\blees\b/gi };

function faults(lang) {
  const dict = load(lang), out = [];
  for (const key of keys) {
    const text = dict[key];
    if (text === undefined) { out.push(["ontbreekt", key]); continue; }
    if (!text.trim() && nl[key].trim()) out.push(["leeg", key]);
    if (holes(text) !== holes(nl[key])) out.push(["andere {velden}", `${key}: ${holes(nl[key])} -> ${holes(text)}`]);
    if (edge(text) !== edge(nl[key])) out.push(["spatie aan de rand", key]);
    if (/[–—]/.test(text)) out.push(["lang streepje", key]);
    if (DUTCH.test(text.replace(/\{\w+\}/g, "").replace(/\b(www\.)?bijbelstudie\.io(\/[\w-]+)*/g, "").replace(ALSO[lang] ?? /$^/, "")) && lang !== "af") out.push(["lijkt Nederlands", `${key}: ${text.slice(0, 70)}`]);
  }
  for (const key of Object.keys(dict)) if (!(key in nl)) out.push(["bestaat niet meer", key]);
  return out;
}

const arg = process.argv[2];
if (arg === "--proef") {
  writeFileSync(path.join(DIR, "proef.json"), JSON.stringify(Object.fromEntries(keys.map(k => [k, `⟦${nl[k]}⟧`])), null, 2));
  console.log(`proef.json geschreven, ${keys.length} teksten`);
} else if (arg) {
  const found = faults(arg);
  for (const [kind, what] of found) console.log(`${kind}: ${what}`);
  console.log(`${arg}: ${found.length} fouten`);
  process.exit(found.length ? 1 : 0);
} else {
  for (const file of readdirSync(DIR)) {
    const lang = file.replace(".json", "");
    if (lang === "nl" || lang === "proef") continue;
    const found = faults(lang), missing = found.filter(f => f[0] === "ontbreekt").length;
    console.log(`${lang}: ${keys.length - missing}/${keys.length} vertaald, ${found.length - missing} andere fouten`);
  }
}
