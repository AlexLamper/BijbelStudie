#!/usr/bin/env node
/**
 * Checks the long texts per language against the Dutch originals.
 *
 *   node scripts/i18n/inhoud.mjs de
 *
 * lib/content.de/x.ts has to have the same exports and the same shape as
 * lib/content/x.ts: same keys, list lengths, slugs, ids, hrefs, numbers and
 * icon names. Only text may differ. Exit 1 if a translated file has a fault;
 * a missing file is listed, not a fault.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "../..");
const LIB = path.join(ROOT, "lib");
const { TRANSLATABLE } = createRequire(import.meta.url)("./vervang.js");

/** Values under these keys are read by code, so they are not text. */
const FIXED = new Set(["slug", "id", "href", "path", "icon", "iconName", "metadataKey", "category", "source", "color", "tint", "sourceUrl", "embedUrl",
  "book", "startBook", "startVersion", "appBook", "image", "type", "group", "genre", "testament", "relatedTopics"]);
const DUTCH = /\b(het|een|jouw|niet|jij|wordt|hebt|geen|deze|naar|nog|lees|versie|versies|hoofdstuk(ken)?|uitleg|bijbelstudie|voor|zijn|ook|bij|zoals)\b/i;

const files = dir => readdirSync(dir).flatMap(name => {
  const full = path.join(dir, name);
  return statSync(full).isDirectory() ? files(full) : /\.(tsx?|json)$/.test(name) ? [full] : [];
});
const parse = file => ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true,
  file.endsWith(".json") ? ts.ScriptKind.JSON : ts.ScriptKind.TS);
const children = node => { const out = []; node.forEachChild(c => { out.push(c); }); return out; };
// Imports and types are erased from the build; only what runs has to match.
const statements = source => source.statements.filter(s => !ts.isImportDeclaration(s) && !ts.isExportDeclaration(s) &&
  !ts.isInterfaceDeclaration(s) && !ts.isTypeAliasDeclaration(s) &&
  // Names of Bible books that only a translated topics index needs.
  !/^const BOOK_NAMES\b/.test(s.getText()));

const isTr = n => ts.isCallExpression(n) && n.expression.getText() === "tr";
const isText = n => ts.isStringLiteralLike(n) || ts.isTemplateExpression(n) || isTr(n) ||
  (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusToken && isText(n.left) && isText(n.right));

/** The values a text fills in, whatever their place in the sentence. */
function fields(n) {
  if (ts.isTemplateExpression(n)) return n.templateSpans.map(s => s.expression.getText());
  if (ts.isBinaryExpression(n)) return [...fields(n.left), ...fields(n.right)];
  if (isTr(n) && n.arguments[1]) return n.arguments[1].properties.map(p => (p.initializer ?? p.name).getText());
  return [];
}
const words = n => ts.isStringLiteralLike(n) ? n.text
  : ts.isTemplateExpression(n) ? n.head.text + n.templateSpans.map(s => " " + s.literal.text).join("")
  : ts.isBinaryExpression(n) ? words(n.left) + words(n.right) : "";

const isCode = n => {
  const p = n.parent;
  return ts.isLiteralTypeNode(p) || ts.isCaseClause(p) || ts.isElementAccessExpression(p) ||
    (ts.isBinaryExpression(p) && p.operatorToken.kind !== ts.SyntaxKind.PlusToken && p.operatorToken.kind !== ts.SyntaxKind.EqualsToken);
};

function compare(a, b, key, where, out) {
  const fault = what => out.push(`${where || "bestand"} (regel ${b.getSourceFile().getLineAndCharacterOfPosition(b.getStart()).line + 1}): ${what}`);
  const short = n => n.getText().replace(/\s+/g, " ").slice(0, 60);
  if (ts.isParenthesizedExpression(a)) return compare(a.expression, b, key, where, out);
  if (ts.isParenthesizedExpression(b)) return compare(a, b.expression, key, where, out);

  if (isText(a) && isText(b)) {
    // The name of a Bible book is the key into the Bible files; the screen shows bookLabel(name).
    if (FIXED.has(key) || isCode(a) || (key === "name" && /bibleBooks/.test(a.getSourceFile().fileName))) {
      if (words(a) !== words(b)) fault(`moet gelijk blijven: ${short(a)} -> ${short(b)}`);
      return;
    }
    const x = fields(a).sort().join(", "), y = fields(b).sort().join(", ");
    if (x !== y) fault(`andere ingevulde waarden: [${x}] -> [${y}]`);
    const text = words(b);
    // "lees" is Spanish too (you read).
    if (DUTCH.test(lang === "es" ? text.replace(/\blees\b/gi, "") : text)) fault(`lijkt Nederlands: ${text.slice(0, 70)}`);
    else if (text === words(a) && (text.match(/(^|\s)\p{Ll}{2,}/gu)?.length ?? 0) >= 3) fault(`niet vertaald: ${text.slice(0, 70)}`);
    return;
  }
  if (a.kind !== b.kind) return fault(`ander soort waarde: ${short(a)} -> ${short(b)}`);

  if (ts.isPropertyAssignment(a)) {
    const name = a.name.text ?? a.name.getText(), other = b.name.text ?? b.name.getText();
    if (name !== other) return fault(`andere sleutel: ${name} -> ${other}`);
    return compare(a.initializer, b.initializer, name, `${where}.${name}`, out);
  }
  const x = children(a), y = children(b);
  if (!x.length && !y.length) {
    if (a.getText() !== b.getText()) fault(`${short(a)} -> ${short(b)}`);
    return;
  }
  if (ts.isObjectLiteralExpression(a)) {
    const names = n => n.properties.map(p => p.name?.text ?? p.getText()).join(",");
    if (names(a) !== names(b)) return fault(`andere sleutels: {${names(a)}} -> {${names(b)}}`);
  }
  if (x.length !== y.length) return fault(ts.isArrayLiteralExpression(a) ? `lijst van ${x.length} is ${y.length} geworden` : `andere opbouw: ${short(a)} -> ${short(b)}`);
  x.forEach((child, i) => compare(child, y[i], key, ts.isArrayLiteralExpression(a) ? `${where}[${i}]` : ts.isVariableDeclaration(a) && i ? a.name.getText() : where, out));
}

function exportsOf(source) {
  const names = [];
  for (const s of source.statements) {
    if (ts.isExportDeclaration(s)) names.push(...(s.exportClause?.elements?.map(e => e.name.text) ?? [`* van ${s.moduleSpecifier.text}`]));
    else if (ts.isExportAssignment(s)) names.push("default");
    else if (ts.canHaveModifiers(s) && ts.getModifiers(s)?.some(m => m.kind === ts.SyntaxKind.ExportKeyword))
      names.push(...(ts.isVariableStatement(s) ? s.declarationList.declarations.map(d => d.name.getText()) : [s.name.text]));
  }
  return names;
}

function faults(original, translation) {
  const a = parse(original), b = parse(translation), out = [];
  const x = exportsOf(a), y = exportsOf(b);
  for (const n of x) if (!y.includes(n)) out.push(`export ontbreekt: ${n}`);
  for (const n of y) if (!x.includes(n)) out.push(`export te veel: ${n}`);
  if (b.text.match(/[–—]/)) out.push("lang streepje");
  const s = statements(a), t = statements(b);
  if (s.length !== t.length) out.push(`${s.length} onderdelen in het origineel, ${t.length} in de vertaling`);
  else s.forEach((statement, i) => compare(statement, t[i], "", "", out));
  return out;
}

const hasText = file => /\btr\(|(["'`])(?=[^"'`\n]*\p{L}{2,} \p{L}{2,})[^\n]*\1|"\p{Lu}\p{Ll}+"/u.test(
  readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\/|^\s*(\/\/|import ).*$/gm, ""));

const lang = process.argv[2];
if (!lang || lang === "nl") { console.error("Gebruik: node scripts/i18n/inhoud.mjs <taal>"); process.exit(2); }

let done = 0, missing = 0, total = 0;
const originals = files(LIB).filter(f => TRANSLATABLE.test(path.relative(LIB, f).split(path.sep).join("/")) && !f.endsWith(`${path.sep}types.ts`) &&
  // The library is Dutch only (HAS_LIBRARY in lib/i18n/content.ts).
  !f.includes(`${path.sep}bronnen${path.sep}`) &&
  // Lists the other files and finds its own book names; tsc checks these.
  !/(topics|bibleBooks)[\\/]index\.ts$/.test(f));
for (const original of originals.sort()) {
  const rel = path.relative(LIB, original).split(path.sep).join("/");
  const other = rel.replace(/^(content|data)/, `$1.${lang}`);
  if (!existsSync(path.join(LIB, other))) {
    if (hasText(original)) { missing++; console.log(`ontbreekt  lib/${other}`); }
    continue;
  }
  const found = faults(original, path.join(LIB, other));
  done++; total += found.length;
  console.log(`${found.length ? "FOUT     " : "ok       "}  lib/${other}`);
  for (const f of found) console.log(`             ${f}`);
}
console.log(`${lang}: ${done} vertaald, ${missing} ontbreken, ${total} fouten`);
process.exit(total ? 1 : 0);
