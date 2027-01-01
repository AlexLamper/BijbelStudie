#!/usr/bin/env node
/**
 * Runs before every build (package.json "prebuild"). Dutch: nothing to do, apart
 * from clearing what a build in another language left in this folder.
 *
 * Any other language: puts its own Bibles in ./private, which lib/local-data.ts
 * reads before ./public, together with a manifest that names only those Bibles.
 * On Vercel it also removes the Dutch texts from the copy that is being built:
 * they may not be shown there, and every megabyte in a deployment costs money.
 *
 * data-intl/<taal>/bijbels.json: [{ id, title, language, file }], file = gzipped
 * {"GEN": {"1": {"1": "..."}}}. Only texts in the public domain or with an open
 * licence; this repository is public.
 */
import fs from "node:fs";
import path from "node:path";
import { gunzipSync } from "node:zlib";

const ROOT = process.cwd();
const TAAL = process.env.NEXT_PUBLIC_SITE_LOCALE || "nl";
const PRIVE = path.join(ROOT, "private/data");
const MERK = path.join(PRIVE, "taal.txt");
const MANIFEST = path.join(PRIVE, "manifest.json");

// The folder names of the Statenvertaling: the Dutch name stays the key in every language.
const BOEKEN = ("Genesis|Exodus|Leviticus|Numeri|Deuteronomium|Jozua|Richteren|Ruth|1 Samuël|2 Samuël|1 Koningen|2 Koningen|1 Kronieken|" +
  "2 Kronieken|Ezra|Nehemia|Esther|Job|Psalmen|Spreuken|Prediker|Hooglied|Jesaja|Jeremia|Klaagliederen|Ezechiël|Daniël|Hosea|Joël|Amos|" +
  "Obadja|Jona|Micha|Nahum|Habakuk|Zefanja|Haggaï|Zacharia|Maleachi|Mattheüs|Markus|Lukas|Johannes|Handelingen|Romeinen|1 Corinthiërs|" +
  "2 Corinthiër|Galaten|Efeziërs|Filippenzen|Colossenzen|1 Thessalonicenzen|2 Thessalonicenzen|1 Timotheüs|2 Timotheüs|Titus|Filémon|" +
  "Hebreeën|Jakobus|1 Petrus|2 Petrus|1 Johannes|2 Johannes|3 Johannes|Judas|Openbaring").split("|");
const CODES = ("GEN EXOD LEV NUM DEUT JOSH JUDG RUTH 1SAM 2SAM 1KGS 2KGS 1CHR 2CHR EZRA NEH ESTH JOB PS PROV ECCL SONG ISA JER LAM " +
  "EZEK DAN HOS JOEL AMOS OBAD JONAH MIC NAH HAB ZEPH HAG ZECH MAL MATT MARK LUKE JOHN ACTS ROM 1COR 2COR GAL EPH PHIL COL 1THESS 2THESS " +
  "1TIM 2TIM TITUS PHLM HEB JAS 1PET 2PET 1JOHN 2JOHN 3JOHN JUDE REV").split(" ");

if (fs.existsSync(MERK)) {
  for (const id of fs.readFileSync(MERK, "utf8").split("\n").slice(1).filter(Boolean)) fs.rmSync(path.join(PRIVE, "bibles", id), { recursive: true, force: true });
  fs.rmSync(MANIFEST, { force: true }); fs.rmSync(MERK);
}
if (TAAL === "nl" || TAAL === "proef") process.exit(0);

const bron = path.join(ROOT, "data-intl", TAAL);
const lijst = JSON.parse(fs.readFileSync(path.join(bron, "bijbels.json"), "utf8"));
const basis = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/manifest.json"), "utf8"));
const bijbels = [];
for (const b of lijst) {
  const tekst = JSON.parse(gunzipSync(fs.readFileSync(path.join(bron, b.file))).toString("utf8"));
  const boeken = tekst.books ?? tekst;
  let verzen = 0;
  CODES.forEach((code, i) => {
    const naam = BOEKEN[i];
    const map = path.join(PRIVE, "bibles", b.id, naam);
    const hoofdstukken = Object.keys(boeken[code] ?? {});
    if (!hoofdstukken.length) throw new Error(`${b.id}: boek ${code} ontbreekt`);
    fs.mkdirSync(map, { recursive: true });
    for (const h of hoofdstukken) { verzen += Object.keys(boeken[code][h]).length; fs.writeFileSync(path.join(map, `${naam}${h}.json`), JSON.stringify(boeken[code][h])); }
    fs.writeFileSync(path.join(map, "chapters.json"), JSON.stringify(hoofdstukken.map(Number).sort((a, z) => a - z)));
  });
  bijbels.push({ name: b.id, title: b.title, language: b.language, type: "dir", files: BOEKEN });
  console.log(`[taal ${TAAL}] ${b.title}: ${verzen} verzen`);
}
// Bibles we already carry and may show everywhere (lib/i18n/content.ts decides which are offered).
const open = new Set(["kjv", "asv", "web", "geneva"]);
fs.writeFileSync(MANIFEST, JSON.stringify({ ...basis, bibles: [...bijbels, ...basis.bibles.filter((b) => open.has(b.name))], commentaries: [] }));
fs.writeFileSync(MERK, [TAAL, ...lijst.map((b) => b.id)].join("\n"));

if (process.env.VERCEL) {
  const map = path.join(ROOT, "public/data/bibles");
  for (const f of fs.existsSync(map) ? fs.readdirSync(map) : []) if (!open.has(f)) fs.rmSync(path.join(map, f), { recursive: true });
}
