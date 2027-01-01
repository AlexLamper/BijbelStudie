#!/usr/bin/env node
/**
 * Moves the Dutch interface text out of the code and into
 * lib/i18n/dict/nl.json, replacing it with tr("...") and rich(...).
 *
 *   node scripts/i18n/extract.mjs --check          list what is still hard-coded, exit 1 if anything
 *   node scripts/i18n/extract.mjs --write          rewrite the files
 *   node scripts/i18n/extract.mjs --write components/study app/lezen
 *
 * Re-runnable on purpose: other sessions keep adding Dutch text on main. After
 * a merge, run --write again and only the new text moves. nl.json then holds
 * the exact characters that stood in the code, so the Dutch page cannot change.
 *
 * Put `i18n-ignore` in a comment on the line above to leave a string alone.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";
import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "../..");
const DICT = path.join(ROOT, "lib/i18n/dict/nl.json");
const args = process.argv.slice(2);
const WRITE = args.includes("--write");
const only = args.filter(a => !a.startsWith("--"));

/** The admin stays Dutch; drawings and API routes hold no interface text. */
const SKIP = [/^app\/api\/(internal|admin|webhooks|mobile|health|analytics|feedback|subscription\/cancel|v1\/(admin|analytics|feedback))\//, /^app\/beheer\//, /^components\/admin\//, /^app\/i18n\//, /^components\/learn\/art\//, /^app\/(robots|sitemap)/, /^app\/sitemaps/,
  // Content per language, not interface text (lib/content has its own files per language).
  /^lib\/(content|data)\.\w+\//,
  /^lib\/(i18n|content\/(bibleBooks|topics|guides|bronnen|library)|data|leerpad|admin\w*|progressTree|readChaptersCanon|studyArt)/, /^lib\/(beheer|priceTest|stripeMrr|book-mapping|bookCanon|place-name|analyticsRoutes|billingJourney|appEnv|geo-data|crossRefs\/osis|seo\/sitemapSections|storeReviews|storeRobots|revenuecat|stripe|push\/apns|mongodb|feedbackSignal|feedbackDashboard|feedbackSegments|cloudVoices)/];

const TEXT_ATTRS = new Set(["aria-label", "aria-description", "aria-valuetext", "aria-roledescription", "title", "placeholder", "alt", "label", "description", "subtitle", "heading", "text", "message", "hint", "caption", "cta", "eyebrow", "body", "lead", "note", "confirmLabel", "cancelLabel", "emptyText", "srLabel", "kicker", "tooltip"]);
const CODE_ATTRS = /^(className|class|href|src|id|key|type|name|role|rel|target|d|viewBox|style|variant|size|as|value|htmlFor|data-.*|on[A-Z].*|.*ClassName|srcSet|sizes|fill|stroke.*|transform|points|lang|method|action|autoComplete|inputMode|pattern|side|align|event|source|icon|mode|tone|kind)$/;
const WORD = /(^|[^\p{L}])(de|het|een|je|jij|jouw|van|en|is|niet|met|voor|deze|dit|dat|wat|nog|lees|naar|op|te|of|als|bij|hier|geen|meer|alle|uit|om|aan|kan|kun|wil|zijn|wordt|hebt|heb|heeft|door|over|nu|dag|dagen|vers|les|lessen|boek|opslaan|sluiten|terug|verder|annuleren|probeer|opnieuw|laden|bezig)(?=$|[^\p{L}])/iu;
/** Lower-case single words that are shown; any other one is a value in the code ("weekly", "both"). */
const SINGLE = new Set("dag dagen vriesdag vriesdagen les lessen vers verzen boek boeken hoofdstuk hoofdstukken woord woorden tekst teksten minuut minuten uur maand maanden jaar week weken lid leden groep groepen vriend vrienden notitie notities markering markeringen onderwerp onderwerpen beoordeling beoordelingen gelezen goed bekijk verdiend standaard en of nu de begrijpen navigeren openen vandaag gisteren morgen gratis onbekend keer vraag vragen antwoord antwoorden studie studies persoon personen".split(" "));
/** Book names and translations are data: lib/i18n/books.ts turns them into the reader's language. */
const BOOKS = new Set(Object.keys(JSON.parse(readFileSync(path.join(ROOT, "scripts/i18n/book-names.json"), "utf8"))));
const LETTERS = /\p{L}{2,}/u;
const CSSISH = s => s.trim().split(/\s+/).every(w => /^[!a-z0-9:\-[\]/.%#()_&>*,'=@~+|"$]+$/.test(w)) && /[-:[]/.test(s);

function files(dir) {
  return readdirSync(path.join(ROOT, dir)).flatMap(name => {
    const rel = `${dir}/${name}`;
    if (statSync(path.join(ROOT, rel)).isDirectory()) return files(rel);
    return /\.tsx?$/.test(name) && !/\.d\.ts$/.test(name) ? [rel] : [];
  });
}
const wanted = [...files("app"), ...files("components"), ...files("lib")]
  .filter(f => !SKIP.some(re => re.test(f)))
  .filter(f => !only.length || only.some(o => f.startsWith(o)));

const dict = existsSync(DICT) ? JSON.parse(readFileSync(DICT, "utf8")) : {};
const byFile = new Map();
for (const [key, value] of Object.entries(dict)) {
  const file = key.slice(0, key.lastIndexOf("."));
  if (!byFile.has(file)) byFile.set(file, new Map());
  byFile.get(file).set(value, key);
}

const prefixOf = file => file.replace(/\.tsx?$/, "").replace(/[[\]()]/g, "").replace(/\//g, ".");
const slug = s => s.replace(/\{\w+\}/g, " ").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .split(/[^a-z0-9]+/).filter(Boolean).slice(0, 6).join("-").slice(0, 48) || "tekst";

function keyFor(prefix, text) {
  if (!byFile.has(prefix)) byFile.set(prefix, new Map());
  const known = byFile.get(prefix);
  if (known.has(text)) return known.get(text);
  const base = `${prefix}.${slug(text)}`;
  let key = base;
  for (let n = 2; key in dict; n++) key = `${base}-${n}`;
  dict[key] = text;
  known.set(text, key);
  return key;
}

/** What JSX renders for a text node: lines trimmed, blank lines gone, joined by one space. */
function jsxText(raw) {
  const lines = raw.split(/\r\n|\n|\r/);
  let last = -1;
  lines.forEach((l, i) => { if (/[^ \t]/.test(l)) last = i; });
  let out = "";
  lines.forEach((line, i) => {
    let s = line.replace(/\t/g, " ");
    if (i !== 0) s = s.replace(/^ +/, "");
    if (i !== lines.length - 1) s = s.replace(/ +$/, "");
    if (s) out += i !== last ? `${s} ` : s;
  });
  return out;
}
const ENTITIES = { plusmn: "±", ouml: "ö", uuml: "ü", eacute: "é", egrave: "è", oacute: "ó", ldquor: "„", bdquo: "„", sbquo: "‚", laquo: "«", raquo: "»", zwnj: "\u200c", thinsp: "\u2009", rsaquo: "›", lsaquo: "‹", check: "✓", iexcl: "¡", nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", middot: "·", hellip: "…", euml: "ë", iuml: "ï", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", ndash: "–", mdash: "—", euro: "€", times: "×", rarr: "→", larr: "←", copy: "©", bull: "•", shy: "­" };
function decode(s, where) {
  return s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => {
    if (e[0] === "#") return String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
    if (!(e in ENTITIES)) throw new Error(`onbekende entiteit ${m} in ${where}`);
    return ENTITIES[e];
  });
}

const report = [];
const conflicts = [];
let changed = 0;

for (const file of wanted) {
  const source = readFileSync(path.join(ROOT, file), "utf8");
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const prefix = prefixOf(file);
  const lineOf = node => sf.getLineAndCharacterOfPosition(node.getStart()).line + 1;
  const ignored = node => {
    const lines = source.split("\n"), at = lineOf(node) - 1;
    return /i18n-ignore/.test(lines[at] ?? "") || /i18n-ignore/.test(lines[at - 1] ?? "");
  };
  let usesTr = false, usesRich = false;

  const q = JSON.stringify;
  const call = (text, params) => {
    usesTr = true;
    const names = Object.keys(params ?? {});
    return `tr(${q(keyFor(prefix, text))}${names.length ? `, { ${names.map(n => `${n}: ${params[n]}`).join(", ")} }` : ""})`;
  };
  const note = (node, text) => report.push({ file, line: lineOf(node), text });

  // A text that is also compared with (tab === "Notities") is a value: moving only one side breaks it in every
  // language but Dutch. Those stay and are listed, to be given a real id by hand.
  const compared = new Set();
  (function walk(n) {
    if (ts.isBinaryExpression(n) && /^[!=]==?$/.test(n.operatorToken.getText())) for (const side of [n.left, n.right]) if (ts.isStringLiteralLike(side)) compared.add(side.text);
    if (ts.isCaseClause(n) && ts.isStringLiteralLike(n.expression)) compared.add(n.expression.text);
    ts.forEachChild(n, walk);
  })(sf);

  /** A readable placeholder name from an expression. */
  function paramName(expr, taken) {
    let base = "x";
    const ids = (expr.getText().match(/[A-Za-z_]\w*/g) ?? []).filter(w => !["toString", "length", "String", "Math", "const", "tr", "toLocaleString", "nl", "NL"].includes(w));
    if (ids.length) base = ids[ids.length - 1].replace(/^(get|format|to)(?=[A-Z])/, "").replace(/^[A-Z]/, c => c.toLowerCase());
    let name = base;
    for (let n = 2; name in taken; n++) name = `${base}${n}`;
    return name;
  }

  /** Developer messages that API routes answer with. */
  const ENGLISH = /^(User|Error|Failed|Internal|Summary|Note|Invalid|Missing|Not |No |Unauthorized|Server error|Bad |Method|Forbidden|Already)|not found|required/;
  const isText = s => !(/^app\/api\//.test(file) && ENGLISH.test(s)) && !/^\w+([._]\w+)+$/.test(s.trim()) && !BOOKS.has(s.trim()) && !(/^\p{Ll}+$/u.test(s.trim()) && !SINGLE.has(s.trim())) && LETTERS.test(s) && !CSSISH(s) && !/^(https?:|\/|#|@|mailto:|\.)/.test(s.trim());

  /** Is this string literal something a reader sees, rather than a value the code compares or sends? */
  function visible(node, text) {
    if (!shown(node, text)) return false;
    if (!compared.has(text)) return true;
    conflicts.push(`${file}:${lineOf(node)}  ${text}`);
    return false;
  }
  function shown(node, text) {
    if (!isText(text) || ignored(node)) return false;
    let p = node.parent, child = node;
    while (ts.isParenthesizedExpression(p) || ts.isAsExpression(p) || ts.isSatisfiesExpression(p)) { child = p; p = p.parent; }
    if (ts.isImportDeclaration(p) || ts.isExportDeclaration(p) || ts.isExternalModuleReference(p) || ts.isLiteralTypeNode(p)) return false;
    if (ts.isPropertyAssignment(p) && p.name === child) return false;
    if (ts.isElementAccessExpression(p) || ts.isCaseClause(p) || ts.isExpressionStatement(p) || ts.isEnumMember(p)) return false;
    if (ts.isBinaryExpression(p) && ["===", "!==", "==", "!=", "in"].includes(p.operatorToken.getText())) return false;
    if (ts.isTaggedTemplateExpression(p)) return false;
    if (/^(en|de)$/.test(text) && ts.isArrayLiteralExpression(p)) return false;
    if (/^[A-Z][a-z]+\/[A-Z]\w+$/.test(text) || /^(Bearer|Basic) /.test(text) || ts.isThrowStatement(p)) return false;
    if (ts.isCallExpression(p) || ts.isNewExpression(p)) {
      const callee = p.expression.getText();
      if (/(^|\.)(cn|clsx|cva|twMerge|fetch|push|replace|log|warn|error|info|debug|Error|require|querySelector\w*|getElementById|getItem|setItem|removeItem|includes|startsWith|endsWith|indexOf|split|join|has|get|set|track\w*|sendEvent|logEvent|gtag|dynamic|getAttribute|setAttribute|addEventListener|removeEventListener|createElement|DateTimeFormat|NumberFormat|toLocale\w+|localeCompare|useTranslation|t|tr|test|match|RegExp|Set|Map|revalidate\w*|redirect|import|matchMedia|postMessage|dispatchEvent|CustomEvent|Event|getPropertyValue|setProperty|Intl\.\w+|toBookCode|isSameBook)$/.test(callee)) return false;
    }
    // Climb to the JSX attribute, property or declaration that decides the use.
    for (let n = node.parent; n && !ts.isSourceFile(n); n = n.parent) {
      if (ts.isJsxAttribute(n)) {
        const name = n.name.getText();
        if (TEXT_ATTRS.has(name)) return true;
        if (CODE_ATTRS.test(name)) return false;
        break;
      }
      if (ts.isPropertyAssignment(n)) {
        const name = n.name.getText().replace(/["']/g, "");
        if (/^(className|class|id|href|src|key|type|slug|path|url|icon|image|img|book|boek|startBook|version|event|name_?id|color|kleur|variant|style|font\w*|background\w*|d|value|needs|requires|token|locale|timeZone|method|headers?|credentials|ease|transition)$/.test(name) || /ClassName$/.test(name)) return false;
        break;
      }
      if (ts.isVariableDeclaration(n) && /(class|cls|href|url|path|regex|key|id|style)$/i.test(n.name.getText())) return false;
      if (ts.isJsxExpression(n) && !ts.isJsxAttribute(n.parent)) return true;
      if (ts.isArrowFunction(n) || ts.isFunctionDeclaration(n) || ts.isMethodDeclaration(n)) break;
    }
    return WORD.test(text) || (/^\p{Lu}/u.test(text) && (/\s/.test(text.trim()) || /\p{Ll}{2}/u.test(text)) && !/^[A-Z][a-z]+[A-Z]/.test(text) && !/^[A-Z0-9_]+$/.test(text));
  }

  /** Source of a node with every string inside it already replaced. */
  function render(node) {
    const edits = [];
    collect(node, edits);
    return apply(node.getStart(), node.getEnd(), edits);
  }
  function apply(from, to, edits) {
    edits.sort((a, b) => a.from - b.from);
    let out = "", at = from;
    for (const e of edits) { out += source.slice(at, e.from) + e.text; at = e.to; }
    return out + source.slice(at, to);
  }

  function template(node) {
    const params = {};
    let text = node.head.text;
    for (const span of node.templateSpans) {
      const name = paramName(span.expression, params);
      params[name] = render(span.expression);
      text += `{${name}}${span.literal.text}`;
    }
    return { text, params };
  }

  /** The children of one element, when together they form a sentence. */
  function sentence(children, edits) {
    const parts = children.filter(c => !(ts.isJsxExpression(c) && !c.expression) && !(ts.isJsxText(c) && jsxText(c.text) === ""));
    const texts = parts.filter(ts.isJsxText);
    if (!texts.some(t => LETTERS.test(decode(jsxText(t.text), file)))) return false;
    if (ignored(texts[0])) return false;
    // A sentence and separate blocks (a list, a card) in one parent: only join when every element is inline.
    const inline = c => ts.isJsxExpression(c) || (ts.isJsxElement(c) ? /^(a|b|strong|em|i|span|Link|sup|sub|code|kbd|u|mark|abbr|time|button|small)$/.test(c.openingElement.tagName.getText()) : ts.isJsxSelfClosingElement(c) ? c.tagName.getText() === "br" : ts.isJsxText(c));
    if (!parts.every(inline)) return false;
    const params = {};
    let text = "";
    for (const c of parts) {
      if (ts.isJsxText(c)) { text += decode(jsxText(c.text), file); continue; }
      if (ts.isJsxExpression(c)) {
        const e = c.expression;
        if (ts.isStringLiteralLike(e)) { text += e.text; continue; }
        const name = paramName(e, params);
        params[name] = render(e);
        text += `{${name}}`;
        continue;
      }
      const tag = (ts.isJsxElement(c) ? c.openingElement : c).tagName.getText().toLowerCase();
      let name = tag; for (let n = 2; name in params; n++) name = `${tag}${n}`;
      params[name] = render(c);
      text += `{${name}}`;
    }
    const from = parts[0].getFullStart(), to = parts[parts.length - 1].getEnd();
    const names = Object.keys(params);
    if (!names.length) edits.push({ from, to, text: `{${call(text)}}` });
    else {
      usesRich = true;
      edits.push({ from, to, text: `{rich(${call(text)}, { ${names.map(n => `${n}: ${params[n]}`).join(", ")} })}` });
    }
    note(texts[0], text);
    return true;
  }

  function collect(node, edits) {
    if (ts.isJsxElement(node) || ts.isJsxFragment(node)) {
      if (ts.isJsxElement(node)) collect(node.openingElement, edits);
      if (ts.isJsxElement(node) && /^(style|script)$/.test(node.openingElement.tagName.getText())) return;
      if (sentence(node.children, edits)) return;
      node.children.forEach(c => collect(c, edits));
      return;
    }
    if (ts.isJsxText(node)) {
      const text = decode(jsxText(node.text), file);
      if (LETTERS.test(text) && !ignored(node)) {
        note(node, text);
        edits.push({ from: node.getFullStart(), to: node.getEnd(), text: `{${call(text)}}` });
      }
      return;
    }
    if (ts.isJsxAttribute(node) && node.initializer && ts.isStringLiteral(node.initializer)) {
      const name = node.name.getText(), text = decode(node.initializer.text, file);
      if (!CODE_ATTRS.test(name) && isText(text) && !ignored(node) && (TEXT_ATTRS.has(name) ? /\p{Ll}/u.test(text) : WORD.test(text))) {
        note(node, text);
        edits.push({ from: node.initializer.getStart(), to: node.initializer.getEnd(), text: `{${call(text)}}` });
      }
      return;
    }
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      if (visible(node, node.text)) {
        note(node, node.text);
        edits.push({ from: node.getStart(), to: node.getEnd(), text: call(node.text) });
      }
      return;
    }
    if (ts.isTemplateExpression(node)) {
      const plain = [node.head.text, ...node.templateSpans.map(s => s.literal.text)].join(" ");
      if (visible(node, plain)) {
        const { text, params } = template(node);
        note(node, text);
        edits.push({ from: node.getStart(), to: node.getEnd(), text: call(text, params) });
        return;
      }
    }
    if (ts.isTypeNode(node) || ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) return;
    ts.forEachChild(node, c => collect(c, edits));
  }

  const edits = [];
  collect(sf, edits);
  if (!edits.length) continue;
  changed++;
  if (!WRITE) continue;

  let out = apply(0, source.length, edits);
  const has = name => new RegExp(`import[^;]*\\b${name}\\b[^;]*lib/i18n`).test(source);
  const names = [usesTr && !has("tr") && "tr", usesRich && !has("rich") && "rich"].filter(Boolean);
  if (names.length) {
    let rel = path.relative(path.dirname(file), "lib/i18n");
    if (!rel.startsWith(".")) rel = `./${rel}`;
    const imports = sf.statements.filter(ts.isImportDeclaration);
    // Before the first import and after "use client", so the directive stays first.
    const directive = sf.statements.find(s => ts.isExpressionStatement(s) && ts.isStringLiteral(s.expression));
    const line = `import { ${names.join(", ")} } from ${q(rel)};\n`;
    if (imports.length) { const at = imports[0].getStart(); out = out.slice(0, at) + line + out.slice(at); }
    else if (directive) { const at = directive.getEnd(); out = `${out.slice(0, at)}\n${line}${out.slice(at)}`; }
    else out = line + out;
  }
  writeFileSync(path.join(ROOT, file), out);
}

if (conflicts.length) console.log(`Ook als waarde vergeleken, met de hand te doen:\n  ${[...new Set(conflicts)].join("\n  ")}\n`);
if (WRITE) {
  // Text that left the code leaves the dictionary too.
  const code = [...files("app"), ...files("components"), ...files("lib")].map(f => readFileSync(path.join(ROOT, f), "utf8")).join("\n");
  const used = new Set([...code.matchAll(/\btr\(\s*"([^"]+)"/g)].map(m => m[1]));
  for (const key of Object.keys(dict)) if (!used.has(key)) delete dict[key];
  const sorted = Object.fromEntries(Object.entries(dict).sort(([a], [b]) => (a < b ? -1 : 1)));
  writeFileSync(DICT, `${JSON.stringify(sorted, null, 2)}\n`);
  console.log(`${report.length} teksten verplaatst uit ${changed} bestanden; nl.json heeft nu ${Object.keys(sorted).length} sleutels`);
} else {
  for (const r of report) console.log(`${r.file}:${r.line}  ${r.text.slice(0, 110)}`);
  console.log(`\n${report.length} vaste teksten in ${changed} bestanden`);
  process.exit(report.length ? 1 : 0);
}
