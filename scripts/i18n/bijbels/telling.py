#!/usr/bin/env python3
"""Tabellen Statenvertaling -> andere bijbel, alleen de verzen die een ander nummer hebben.

    python3 scripts/i18n/bijbels/telling.py [bijbel-id ...]
    python3 scripts/i18n/bijbels/telling.py --werk     # ook /tmp/lessen/<taal>/bijbel(.json) voor de schrijvers

Schrijft lib/i18n/telling/<id>.json: {"GEN": {"31:55": "32:1"}}. Per boek (Psalmen: per
psalm) worden de twee reeksen verzen op elkaar gelegd op lengte, eigennamen, getallen en
hoofdstukgrenzen. Dat gokt soms een vers ernaast. Waar een heel hoofdstuk de nummers van de
KJV of de Statenvertaling heeft, geldt daarom die telling (KJV: de nagekeken regels van
lib/leerpad/verseNumbering.ts); de uitlijning blijft voor wat geen van beide is.
"""
import gzip, json, math, os, random, re, subprocess, sys, unicodedata
from collections import Counter
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
API = Path("/home/claude/bijbelapi-data/data")
SV = REPO / "public/data/bibles/statenvertaling.json"
UIT = REPO / "lib/i18n/telling"
CODES = ("GEN EXOD LEV NUM DEUT JOSH JUDG RUTH 1SAM 2SAM 1KGS 2KGS 1CHR 2CHR EZRA NEH ESTH JOB PS PROV ECCL SONG ISA JER LAM "
         "EZEK DAN HOS JOEL AMOS OBAD JONAH MIC NAH HAB ZEPH HAG ZECH MAL MATT MARK LUKE JOHN ACTS ROM 1COR 2COR GAL EPH PHIL COL "
         "1THESS 2THESS 1TIM 2TIM TITUS PHLM HEB JAS 1PET 2PET 1JOHN 2JOHN 3JOHN JUDE REV").split()


def lees_vlak(pad):
    """The flat format of public/data/bibles; empty padding verses are left out."""
    uit = {c: {} for c in CODES}
    for x in json.loads(pad.read_text())["verses"]:
        if x["text"].strip():
            uit[CODES[int(x["book"]) - 1]].setdefault(int(x["chapter"]), {})[int(x["verse"])] = x["text"]
    return uit


def _int(boeken):
    return {code: {int(c): {int(v): t for v, t in vs.items()} for c, vs in b.items()} for code, b in boeken.items()}


def lees_api(pad):
    boeken = json.loads(pad.read_text())["books"].values()
    return _int({code: {c: h["verses"] for c, h in b["chapters"].items()} for code, b in zip(CODES, boeken, strict=True)})


def lees_gz(pad):
    return _int(json.loads(gzip.decompress(pad.read_bytes()))["books"])


def doelbijbels():
    """id -> (language, loader) for every Bible that is there."""
    uit = {naam: ("en", lambda n=naam: lees_vlak(REPO / f"public/data/bibles/{n}.json")) for naam in ("web", "kjv")}
    for lijst in sorted(REPO.glob("data-intl/*/bijbels.json")):
        for b in json.loads(lijst.read_text()):
            uit[b["id"]] = (b["language"], lambda p=lijst.parent / b["file"]: lees_gz(p))
    return uit


TELWOORD = {
    "nl": "twee drie vier vijf zes zeven acht negen tien elf twaalf",
    "de": "zwei drei vier fünf sechs sieben acht neun zehn elf zwölf",
    "en": "two three four five six seven eight nine ten eleven twelve",
    "es": "dos tres cuatro cinco seis siete ocho nueve diez once doce",
    "fr": "deux trois quatre cinq six sept huit neuf dix onze douze",
    "pt": "dois três quatro cinco seis sete oito nove dez onze doze",
}
GROOT = {
    "nl": {20: "twintig", 30: "dertig", 40: "veertig", 50: "vijftig", 60: "zestig", 70: "zeventig", 100: "honderd", 1000: "duizend"},
    "de": {20: "zwanzig", 30: "dreißig", 40: "vierzig", 50: "fünfzig", 60: "sechzig", 70: "siebzig", 100: "hundert", 1000: "tausend"},
    "en": {20: "twenty", 30: "thirty", 40: "forty", 50: "fifty", 60: "sixty", 70: "seventy", 100: "hundred", 1000: "thousand"},
    "es": {20: "veinte", 30: "treinta", 40: "cuarenta", 50: "cincuenta", 60: "sesenta", 70: "setenta", 100: "ciento|cien", 1000: "mil"},
    "fr": {20: "vingt", 30: "trente", 40: "quarante", 50: "cinquante", 60: "soixante", 100: "cent", 1000: "mille"},
    "pt": {20: "vinte", 30: "trinta", 40: "quarenta", 50: "cinquenta|cinqüenta", 60: "sessenta", 70: "setenta", 100: "cem|cento", 1000: "mil"},
}


def skelet(w):
    w = "".join(c for c in unicodedata.normalize("NFD", w.lower()) if not unicodedata.combining(c))
    for a, b in (("ph", "f"), ("th", "t"), ("ch", "k"), ("sch", "s"), ("j", "i"), ("y", "i"), ("z", "s"), ("c", "k"), ("q", "k"), ("w", "v")):
        w = w.replace(a, b)
    return (w[:1] + re.sub(r"[aeiouh]", "", w[1:]))[:3]


def ankers(tekst, taal):
    """Proper names (capitals inside a sentence) and numbers."""
    uit = set()
    for m in re.finditer(r"[^\W\d_]+|\d[\d.,]*", tekst):
        w, voor = m[0], tekst[:m.start()].rstrip(" \"“”„‘’'¿¡(¶[")
        if w[0].isdigit():
            uit.add("#" + re.sub(r"\D", "", w))
            continue
        laag = w.lower()
        telwoorden = TELWOORD[taal].split()
        if laag in telwoorden:
            uit.add(f"#{telwoorden.index(laag) + 2}")
        for n, vorm in GROOT[taal].items():
            if re.search(rf"(?:{vorm})" if taal in ("nl", "de") else rf"^(?:{vorm})s?$", laag):
                uit.add(f"#{n}")
        if len(w) > 2 and w[0].isupper() and voor and voor[-1] not in ".!?:":
            uit.add(skelet(w))
    return uit


def verzen(boek, hoofdstuk=None):
    return [(c, v, boek[c][v]) for c in sorted(boek) if hoofdstuk in (None, c) for v in sorted(boek[c])]


ZETTEN = {(1, 1): 0, (2, 1): 3, (1, 2): 3, (3, 1): 6, (1, 3): 6, (1, 0): 9, (0, 1): 9}


def woorden(tekst):
    return {w[:6] for w in re.findall(r"[^\W\d_]{2,}", tekst.lower())}


def woordenboek(paren):
    """SV word -> the words of the other Bible that keep turning up in the same verse (Dice), from a first alignment."""
    fa, fb, samen = Counter(), Counter(), Counter()
    for x, y in paren:
        fa.update(x)
        fb.update(y)
        samen.update((p, q) for p in x for q in y)
    uit = {}
    for (p, q), n in samen.items():
        dice = 2 * n / (fa[p] + fb[q])
        if n >= 3 and dice >= 0.2:
            uit.setdefault(p, []).append((dice, q))
    return {p: [q for _, q in sorted(l, reverse=True)[:3]] for p, l in uit.items()}


def leg(a, b, taal, psalm=False, boek=None):
    """Aligns two lists of (chapter, verse, text); returns {index in a: index in b}.

    Without a dictionary the anchors are names and numbers; with one, every word it knows.
    """
    la, lb = [len(x[2]) for x in a], [len(x[2]) for x in b]
    if boek is None:
        na, nb = [ankers(x[2], "nl") for x in a], [ankers(x[2], taal) for x in b]
    else:
        na = [woorden(x[2]) & boek.keys() for x in a]
        nb = [woorden(x[2]) for x in b]
    factor = sum(lb) / max(1, sum(la))
    freq = Counter(k for s in nb for k in s)
    if boek is None:
        freq.update(k for s in na for k in s)
    gewicht = {k: 1 / math.sqrt(n) for k, n in freq.items()}
    n, m = len(a), len(b)
    band = abs(n - m) + 20
    kost, terug = {(0, 0): 0.0}, {}
    for i in range(n + 1):
        midden = round(i * m / max(1, n))
        for j in range(max(0, midden - band), min(m, midden + band) + 1):
            for (di, dj), straf in ZETTEN.items():
                vorig = kost.get((i - di, j - dj))
                if vorig is None:
                    continue
                # A psalm title is a verse of its own in one Bible and not in the other.
                if psalm and i == di and j == dj and (di > dj):
                    straf = 0.5
                k = vorig + straf
                if di and dj:
                    s, t = sum(la[i - di:i]) * factor, sum(lb[j - dj:j])
                    k += min(12, (t - s) ** 2 / (2 * 3.5 * (s + t + 20)))
                    x = set().union(*na[i - di:i])
                    y = set().union(*nb[j - dj:j])
                    if boek is None:
                        if x or y:
                            gelijk = sum(gewicht[w] for w in x & y)
                            alles = sum(gewicht[w] for w in x | y)
                            k += 4 * (1 - gelijk / alles) * min(1, alles)
                    elif x and y:
                        raak = [w for w in x if any(q in y for q in boek[w])]
                        gedekt = {q for w in x for q in boek[w]}
                        heen = sum(gewicht.get(boek[w][0], 0.3) for w in raak) / sum(gewicht.get(boek[w][0], 0.3) for w in x)
                        terugweg = sum(gewicht[q] for q in y & gedekt) / sum(gewicht[q] for q in y)
                        k += 10 * (1 - (heen + terugweg) / 2)
                    if (a[i - di][1] == 1) != (b[j - dj][1] == 1):
                        k += 0.7
                    if a[i - di][:2] == b[j - dj][:2]:
                        k -= 0.1
                if k < kost.get((i, j), 1e18):
                    kost[i, j], terug[i, j] = k, (di, dj)
    i, j, uit = n, m, {}
    while i or j:
        di, dj = terug[i, j]
        i, j = i - di, j - dj
        for x in range(di):
            # Two verses here for one there: both point at it. No counterpart: the verse before.
            uit[i + x] = j + min(x, dj - 1) if dj else max(0, j - 1)
    return uit


def delen(sv, doel):
    """What is aligned in one go. Every tradition here numbers the psalms alike, so a psalm never runs into the next."""
    for code in CODES:
        for h in (sorted(sv[code]) if code == "PS" else [None]):
            yield code, verzen(sv[code], h), verzen(doel[code], h)


def tabel(sv, doel, taal):
    """{code: {(c, v): (c, v)}} for every SV verse. Two rounds: the first teaches the second its words."""
    eerste = []
    for code, a, b in delen(sv, doel):
        eerste += [(woorden(a[i][2]), woorden(b[j][2])) for i, j in leg(a, b, taal, code == "PS").items()]
    boek = woordenboek(eerste)
    uit = {code: {} for code in CODES}
    for code, a, b in delen(sv, doel):
        for i, j in leg(a, b, taal, code == "PS", boek).items():
            uit[code][a[i][:2]] = b[j][:2]
    for code in CODES:
        assert len(uit[code]) == len(verzen(sv[code]))
        assert all(v in doel[code].get(c, {}) for c, v in uit[code].values()), code
    return uit


def engelse_regels():
    """{code: {(c, v): (c, v)}} for the Statenvertaling verses that are numbered otherwise in the KJV."""
    script = """
import fs from 'fs';
import { versePieces } from './lib/leerpad/verseNumbering';
import { toBookCode } from './lib/bookCanon';
const codes = %s;
const names = new Map(fs.readdirSync('lib/leerpad/lessons').map((f) => {
  const { book } = JSON.parse(fs.readFileSync('lib/leerpad/lessons/' + f, 'utf8'));
  return [toBookCode(book), book];
}));
const out: Record<string, [number, number, number, number][]> = {};
const verses = JSON.parse(fs.readFileSync('public/data/bibles/statenvertaling.json', 'utf8')).verses.filter((x: any) => x.text.trim());
const last: Record<string, number> = {};
for (const x of verses) last[x.book + ':' + x.chapter] = Math.max(last[x.book + ':' + x.chapter] ?? 0, Number(x.verse));
for (const x of verses) {
  const code = codes[x.book - 1];
  const name = names.get(code);
  if (!name) continue;
  const chapter = Number(x.chapter), verse = Number(x.verse);
  const p = versePieces('kjv', { chapter, from: verse }, name)[0];
  // The last verse of a chapter points at the end of what says the same, the others at its start.
  const to = verse === last[x.book + ':' + x.chapter] ? p.to : p.from;
  if (p.chapter !== chapter || to !== verse) (out[code] ??= []).push([chapter, verse, p.chapter, to]);
}
console.log(JSON.stringify(out));
""" % json.dumps(CODES)
    pad = REPO / f".telling-regels-{os.getpid()}.ts"
    pad.write_text(script)
    try:
        r = subprocess.run(["npx", "tsx", pad.name], cwd=REPO, capture_output=True, text=True, check=True)
    finally:
        pad.unlink()
    return {code: {(c, v): (d, w) for c, v, d, w in l} for code, l in json.loads(r.stdout).items()}


def vaste_telling(uit, sv, doel, kjv, regels):
    """Overrules the alignment for every chapter that is numbered as in the KJV or the Statenvertaling."""
    def gelijk(a, b, code, c):
        """Same numbering. A verse or two left out in between (BSB: Acts 8:37, 24:7) does not change it."""
        x, y = set(a[code].get(c, {})), set(b[code].get(c, {}))
        return bool(x) and x <= y and max(x) == max(y) and len(y - x) <= 3
    # German Bibles count a psalm title as a verse; Psalm 13 alone cannot tell which kind this is.
    engels = sum(gelijk(doel, kjv, "PS", c) for c in sv["PS"]) > sum(gelijk(doel, sv, "PS", c) for c in sv["PS"])
    for code in CODES:
        for c in sv[code]:
            naar = {(c, v): regels.get(code, {}).get((c, v), (c, v)) for v in sv[code][c]}
            if engels and all(gelijk(doel, kjv, code, d) for d in {c} | {d for d, _ in naar.values()}):
                pass
            elif gelijk(doel, sv, code, c):
                naar = {k: k for k in naar}
            else:
                continue
            for k, (d, w) in naar.items():
                if w in doel[code].get(d, {}):
                    uit[code][k] = (d, w)
                elif w - 1 in doel[code].get(d, {}):
                    uit[code][k] = (d, w - 1)  # left out there: the verse before


def schrijf_werk(taal, boeken):
    """Bible text per lesson book, for the writers (same shape as /tmp/lessen/de)."""
    namen = re.search(r"const BOEKEN = \((.*?)\)\.split", (REPO / "scripts/i18n/voorbereid.mjs").read_text(), re.S)[1]
    code_van = dict(zip("".join(re.findall(r'"([^"]*)"', namen)).split("|"), CODES))
    map_ = Path(os.environ.get("WERK_LESSEN", "/tmp/lessen")) / taal
    (map_ / "bijbel").mkdir(parents=True, exist_ok=True)
    alles = {}
    for f in sorted((REPO / "lib/leerpad/lessons").glob("*.json")):
        naam = json.loads(f.read_text())["book"]
        boek = {f"{c}:{v}": t for c, v, t in verzen(boeken[code_van[naam]])}
        alles[naam] = boek
        slug = f.stem.removeprefix("boek-")
        (map_ / "bijbel" / f"bijbel-{slug}.json").write_text(json.dumps(boek, ensure_ascii=False, indent=0))
    (map_ / "bijbel.json").write_text(json.dumps(alles, ensure_ascii=False, indent=0))
    print(f"   {map_}: {len(alles)} boeken")


def main():
    keuze = [x for x in sys.argv[1:] if not x.startswith("--")]
    sv = lees_vlak(SV)
    kjv, regels = lees_vlak(REPO / "public/data/bibles/kjv.json"), engelse_regels()
    UIT.mkdir(parents=True, exist_ok=True)
    namen_sv = {}
    for bid, (taal, lees) in doelbijbels().items():
        if keuze and bid not in keuze:
            continue
        doel = lees()
        t = tabel(sv, doel, taal)
        vaste_telling(t, sv, doel, kjv, regels)
        anders = {code: {f"{c}:{v}": f"{d}:{w}" for (c, v), (d, w) in sorted(m.items()) if (c, v) != (d, w)} for code, m in t.items()}
        anders = {k: v for k, v in anders.items() if v}
        (UIT / f"{bid}.json").write_text(json.dumps(anders, separators=(",", ":")) + "\n")
        schuif = [(code, k, d) for code, m in t.items() for k, d in m.items() if k != d]
        paren = [(code, k, d, ankers(sv[code][k[0]][k[1]], "nl"), ankers(doel[code][d[0]][d[1]], taal)) for code, k, d in schuif]
        met = [p for p in paren if p[3] and p[4]]
        raak = sum(1 for p in met if p[3] & p[4])
        print(f"{bid}: {len(schuif)} verzen verschoven in {len(anders)} boeken; met namen of getallen aan beide kanten "
              f"{len(met)}, waarvan {raak} gedeeld ({100 * raak / max(1, len(met)):.0f}%)")
        for code, (c, v), (d, w), x, y in random.Random(1).sample(paren, min(40, len(paren))):
            print(f"   {code} {c}:{v} -> {d}:{w} {sorted(x & y)} | {sv[code][c][v][:48]} | {doel[code][d][w][:48]}")
        if "--werk" in sys.argv and bid in ("rv1909", "lsg1910", "blivre", "bsb"):
            schrijf_werk(taal, doel)


if __name__ == "__main__":
    main()
