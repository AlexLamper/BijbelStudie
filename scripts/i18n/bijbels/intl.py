#!/usr/bin/env python3
"""Bouwt data-intl/<taal>/<id>.json.gz en bijbels.json (zie scripts/i18n/voorbereid.mjs).

    python3 scripts/i18n/bijbels/intl.py [--bron MAP] [--bsb bsb.txt]

es, fr en pt komen uit bijbelapi-data. De Berean Standard Bible (publiek domein) wordt
alleen gebouwd met --bsb: het volledige tekstbestand van de uitgever, een regel per
vers als "Genesis 1:1<tab>tekst". De kopie in vref-vorm van eBible is niet bruikbaar:
die heeft de grondteksttelling en mist daardoor Engelse verzen (o.a. Maleachi 4).
Niets wordt geschreven als een controle faalt.
"""
import argparse, gzip, json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(Path(__file__).parent))
from telling import CODES, lees_api  # noqa: E402

BIJBELS = {
    "es": {"id": "rv1909", "title": "Reina-Valera 1909", "license": "Public Domain"},
    "fr": {"id": "lsg1910", "title": "Louis Segond 1910", "license": "Public Domain"},
    "pt": {"id": "blivre", "title": "Bíblia Livre (CC BY)", "license": "CC BY 4.0 Brasil",
           "attribution": "Bíblia Livre (BLIVRE), Copyright © 2018 Diego Santos, Mario Sérgio e Marco Teles, "
                          "http://sites.google.com/site/biblialivre/. Licença Creative Commons Atribuição 4.0 Brasil. Com correções de digitação (blivre_verbeteringen.json)."},
}
BSB = {"id": "bsb", "title": "Berean Standard Bible", "license": "Public Domain"}
# Verses the BSB leaves out of its main text.
BSB_WEG = {("MATT", 17, 21), ("MATT", 18, 11), ("MATT", 23, 14), ("MARK", 7, 16), ("MARK", 9, 44), ("MARK", 9, 46),
           ("MARK", 11, 26), ("MARK", 15, 28), ("LUKE", 17, 36), ("LUKE", 23, 17), ("JOHN", 5, 4), ("ACTS", 8, 37),
           ("ACTS", 15, 34), ("ACTS", 24, 7), ("ACTS", 28, 29), ("ROM", 16, 24)}
REST = re.compile(r"[\\¶\[\]<>{}|_*#=]|&\w+;|�")


def schoon(taal, t):
    # Square brackets in the Bíblia Livre mark supplied words, as italics do in print.
    if taal == "pt":
        t = t.replace("[", "").replace("]", "")
    return " ".join(t.split())


def lees_bsb(pad):
    namen = list(json.loads((Path("/home/claude/bijbelapi-data/data/web.json")).read_text())["books"])
    codes = dict(zip(namen, CODES)) | {"Psalm": "PS", "Song of Songs": "SONG"}
    uit = {c: {} for c in CODES}
    for regel in pad.read_text(encoding="utf-8-sig").splitlines():
        m = re.match(r"(.+?) (\d+):(\d+)\t(.*)", regel)
        if m and m[1] in codes and m[4].strip():
            uit[codes[m[1]]].setdefault(int(m[2]), {})[int(m[3])] = m[4]
    return uit


# The digital Reina-Valera puts the last nine verses of Job 39 in verse 30. The printed edition numbers them 30-38.
JOB39 = ["¿Se remonta", "Ella habita", "Desde allí", "Sus pollos", "A más de eso", "¿Es sabiduría", "Y respondió Job", "He aquí que yo soy vil",
         "Una vez hablé"]


def herstel(taal, boeken):
    if taal == "es":
        t = boeken["JOB"][39][30]
        plek = [t.index(x) for x in JOB39] + [len(t)]
        for i, (van, tot) in enumerate(zip(plek, plek[1:])): boeken["JOB"][39][30 + i] = t[van:tot].strip()
    return boeken


# Digitisation errors in the sources: [book, chapter, verse, old, new], applied in order.
# In the Segond source the accented opening of some verses is gone, so there old and new are the start of the verse.
VERBETERINGEN = {"pt": Path(__file__).with_name("blivre_verbeteringen.json"),
                 "fr": Path(__file__).with_name("lsg_verbeteringen.json")}
ALLEEN_BEGIN = {"fr"}


def verbeter(taal, boeken):
    fout = []
    if taal not in VERBETERINGEN:
        return fout
    for code, c, v, oud, nieuw in json.loads(VERBETERINGEN[taal].read_text(encoding="utf-8")):
        t = boeken.get(code, {}).get(c, {}).get(v, "")
        if taal in ALLEEN_BEGIN:
            if not t.startswith(oud):
                fout.append(f'{code} {c}:{v} verbetering: vers begint niet met "{oud}"')
                continue
        elif t.count(oud) != 1:
            fout.append(f'{code} {c}:{v} verbetering: "{oud}" staat er {t.count(oud)} keer')
            continue
        boeken[code][c][v] = t.replace(oud, nieuw, 1)
    return fout


def controle(taal, boeken):
    fout = []
    for code in CODES:
        b = boeken.get(code) or {}
        if not b or sorted(b) != list(range(1, len(b) + 1)):
            fout.append(f"{code}: boek of hoofdstuk ontbreekt {sorted(b)[:5]}")
        for c, vs in b.items():
            weg = [v for v in range(1, max(vs) + 1) if v not in vs and not (taal == "en" and (code, c, v) in BSB_WEG)]
            if weg:
                fout.append(f"{code} {c}: gat bij {weg[:8]}")
            for v, t in vs.items():
                if not t:
                    fout.append(f"{code} {c}:{v} leeg")
                elif REST.search(t):
                    fout.append(f"{code} {c}:{v} opmaakrest: {t[:70]}")
    return fout


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--bron", type=Path, default=Path("/home/claude/bijbelapi-data/data"))
    ap.add_argument("--bsb", type=Path)
    a = ap.parse_args()
    werk = [(taal, meta, lambda m=meta: lees_api(a.bron / f"{m['id']}.json")) for taal, meta in BIJBELS.items()]
    if a.bsb:
        werk.append(("en", BSB, lambda: lees_bsb(a.bsb)))
    mis = False
    for taal, meta, lees in werk:
        boeken = {code: {c: {v: schoon(taal, t) for v, t in vs.items()} for c, vs in b.items()} for code, b in lees().items()}
        fout = verbeter(taal, boeken) + controle(taal, herstel(taal, boeken))
        n = sum(len(vs) for b in boeken.values() for vs in b.values())
        print(f"{meta['id']}: {n} verzen, {len(fout)} fouten")
        for f in fout[:20]:
            print("   ", f)
        if fout:
            mis = True
            continue
        doel = REPO / "data-intl" / taal
        doel.mkdir(parents=True, exist_ok=True)
        naam = f"{meta['id']}.json.gz"
        tekst = json.dumps({"books": boeken}, ensure_ascii=False, separators=(",", ":"))
        (doel / naam).write_bytes(gzip.compress(tekst.encode(), 9, mtime=0))
        regel = {"id": meta["id"], "title": meta["title"], "language": taal, "file": naam,
                 **{k: meta[k] for k in ("license", "attribution") if k in meta}}
        (doel / "bijbels.json").write_text(json.dumps([regel], ensure_ascii=False, indent=1) + "\n")
    # English builds without the BSB still need the (then empty) list.
    en = REPO / "data-intl/en/bijbels.json"
    if not en.exists():
        en.parent.mkdir(parents=True, exist_ok=True)
        en.write_text("[]\n")
    return 1 if mis else 0


if __name__ == "__main__":
    sys.exit(main())
