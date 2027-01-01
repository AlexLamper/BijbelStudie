#!/usr/bin/env python3
"""Lessons in another language: only the prose travels, the script does the rest.

  lessen.py pak   <boek> [taal]   lib/leerpad/lessons/<boek>.json -> <werk>/<taal>/<boek>.nl.json   {sleutel: tekst}
  lessen.py keur  <boek> [taal]   checks <werk>/<taal>/<boek>.json against it, prints every fault, exit 1
  lessen.py bouw  <boek> [taal]   keur, then writes lib/leerpad/lessons.<taal>/<boek>.json
  lessen.py stand [taal]          which books are done

Ids, answers, passages, icons and places are never given to a writer, so they
cannot change. References ("Habakuk 1:5-11") are written by the script.
<werk> is $WERK_LESSEN or /tmp/lessen; the finished files are committed.
"""
import json, os, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
NL = REPO / "lib/leerpad/lessons"
WERK = Path(os.environ.get("WERK_LESSEN", "/tmp/lessen"))

# Per step type: the fields a reader sees. Lists and dicts are walked.
PROSE = {"title", "body", "label", "value", "desc", "text", "q", "options", "reply", "exp", "items", "pairs",
         "wise", "source", "notes", "kind"}
# Same everywhere; named in the interface dictionary of the language.
VAST = {
    "de": {
        "Context": "Kontext", "Verhaallijn": "Handlung", "Gedachtegang": "Gedankengang", "Lezen": "Lesen",
        "Begrip": "Verständnis", "Verdieping": "Vertiefung",
        "Meerkeuze": "Auswahl", "Denkvraag": "Denkfrage",
        "Schrijver": "Verfasser", "Tijd": "Zeit", "Eerste lezers": "Erste Leser", "Stijl": "Stil", "Plaats": "Ort",
    },
    "en": {"Context": "Context", "Verhaallijn": "Storyline", "Gedachtegang": "Line of thought", "Lezen": "Reading", "Begrip": "Understanding", "Verdieping": "Going deeper", "Meerkeuze": "Multiple choice", "Denkvraag": "Think it over", "Schrijver": "Author", "Tijd": "Time", "Eerste lezers": "First readers", "Stijl": "Style", "Plaats": "Place"},
    "es": {"Context": "Contexto", "Verhaallijn": "La historia", "Gedachtegang": "La idea", "Lezen": "Lectura", "Begrip": "Comprensión", "Verdieping": "Profundizar", "Meerkeuze": "Opción múltiple", "Denkvraag": "Para pensar", "Schrijver": "Autor", "Tijd": "Época", "Eerste lezers": "Primeros lectores", "Stijl": "Estilo", "Plaats": "Lugar"},
    "pt": {"Context": "Contexto", "Verhaallijn": "A história", "Gedachtegang": "A ideia", "Lezen": "Leitura", "Begrip": "Compreensão", "Verdieping": "Aprofundar", "Meerkeuze": "Múltipla escolha", "Denkvraag": "Para pensar", "Schrijver": "Autor", "Tijd": "Época", "Eerste lezers": "Primeiros leitores", "Stijl": "Estilo", "Plaats": "Lugar"},
    "fr": {"Context": "Contexte", "Verhaallijn": "Le récit", "Gedachtegang": "Le raisonnement", "Lezen": "Lecture", "Begrip": "Compréhension", "Verdieping": "Approfondir", "Meerkeuze": "Choix multiple", "Denkvraag": "À méditer", "Schrijver": "Auteur", "Tijd": "Époque", "Eerste lezers": "Premiers lecteurs", "Stijl": "Style", "Plaats": "Lieu"},
}
NEDERLANDS = re.compile(r"\b(het|een|niet|jij|jouw|wordt|geen|naar|deze|zijn|heeft|hoofdstuk|wat|waarom|voor|maar)\b", re.I)
TAAL = {"de": {"nederlands_ok": {"wat"}, "u": re.compile(r"(?<![.!?:„] )(?<!^)\b(Sie|Ihnen|Ihre[mnrs]?|Ihr)\b")}}


def loop(node, path, out, parent=None):
    if isinstance(node, dict):
        for k, v in node.items():
            if k in PROSE:
                blad(v, f"{path}.{k}", out)
            elif isinstance(v, (dict, list)) and k not in ("passage", "passages", "mapPlaces", "focus", "also"):
                loop(v, f"{path}.{k}", out, k)
    elif isinstance(node, list):
        for i, v in enumerate(node):
            loop(v, f"{path}.{i}", out, parent)


def blad(v, path, out):
    if isinstance(v, str):
        out[path] = v
    elif isinstance(v, list):
        for i, x in enumerate(v):
            blad(x, f"{path}.{i}", out)
    elif isinstance(v, dict):
        for k, x in v.items():
            blad(x, f"{path}.{k}", out)


def proza(boek):
    data = json.loads((NL / f"{boek}.json").read_text())
    out = {}
    for n, les in data["lessons"].items():
        loop(les, n, out)
    return data, out


def vast(taal):
    return VAST.get(taal, {})


def te_schrijven(boek, taal):
    _, p = proza(boek)
    return {k: v for k, v in p.items() if v.strip() and v not in vast(taal)}


def keur(boek, taal):
    nl = te_schrijven(boek, taal)
    f = WERK / taal / f"{boek}.json"
    new = json.loads(f.read_text())
    fout, let_op = [], []
    for k, v in nl.items():
        w = new.get(k)
        if not isinstance(w, str) or not w.strip():
            fout.append(f"ONTBREEKT {k}: {v[:60]}"); continue
        if re.search("[–—]", w): fout.append(f"STREEPJE {k}: {w[:80]}")
        if re.search(r"\d:\d", w) and taal == "de": fout.append(f"VERWIJZING met komma {k}: {w[:80]}")
        woorden = {x.lower() for x in NEDERLANDS.findall(w)} - TAAL.get(taal, {}).get("nederlands_ok", set())
        if woorden: fout.append(f"NEDERLANDS {sorted(woorden)} {k}: {w[:80]}")
        if w == v and len(v.split()) > 3: fout.append(f"ONVERTAALD {k}: {w[:80]}")
        if len(w) > 1.7 * len(v) + 25: let_op.append(f"LANG {k}: {len(v)} -> {len(w)}")
        if taal in TAAL and TAAL[taal]["u"].search(w): let_op.append(f"SIE? {k}: {w[:90]}")
    for k in set(new) - set(nl): fout.append(f"EXTRA {k}")
    data, _ = proza(boek)
    groepen = {}
    for k in nl:
        m = re.match(r"(.*\.options)\.(\d+)$", k)
        if m: groepen.setdefault(m[1], []).append(k)
    for g, ks in groepen.items():
        waarden = [new.get(k, "") for k in ks]
        if len(set(waarden)) < len(waarden): fout.append(f"DUBBELE OPTIE {g}")
        node = data["lessons"]
        for deel in g.split(".")[:-1]:
            node = node[int(deel)] if isinstance(node, list) else node[deel]
        goed = len(waarden[node["answer"]]); rest = sorted(len(x) for i, x in enumerate(waarden) if i != node["answer"])
        nlw = [nl[k] for k in ks]; nlrest = max(len(x) for i, x in enumerate(nlw) if i != node["answer"])
        if goed > 1.35 * rest[-1] + 4 and len(nlw[node["answer"]]) <= 1.35 * nlrest + 4:
            fout.append(f"GOEDE ANTWOORD VALT OP (veel langer) {g}: {waarden}")
    # Everything between quotation marks has to be in this language's Bible.
    bijbel = WERK / taal / "bijbel.json"
    if bijbel.exists():
        kaal = lambda s: re.sub(r"[^\wäöüßéèêàâçñáíóú]+", " ", s.lower()).strip()
        tekst = kaal(" ".join(json.loads(bijbel.read_text()).get(data["book"], {"": ""}).values()))
        for k, w in new.items():
            for q in re.findall({"de": r"„([^“]{12,})“", "es": r"«([^»]{12,})»", "fr": r"«\s*([^»]{12,}?)\s*»"}.get(taal, r"“([^”]{12,})”"), w):
                if kaal(q) not in tekst: let_op.append(f"CITAAT niet letterlijk in {data['book']} {k}: {q[:90]}")
    return fout, let_op, new


def ref(tekst, taal):
    """Same conversion as refLabel in lib/i18n/books.ts, run through node once per call set."""
    return REFS.get(tekst, tekst)


REFS = {}


def laad_refs(teksten, taal):
    import subprocess
    code = ("import { refLabel } from './lib/i18n/books'; let s='';process.stdin.on('data',d=>s+=d).on('end',()=>"
            "console.log(JSON.stringify(Object.fromEntries(JSON.parse(s).map((r)=>[r,refLabel(r)])))))")
    r = subprocess.run(["npx", "tsx", "-e", code], input=json.dumps(sorted(teksten)), capture_output=True, text=True,
                       cwd=REPO, env={**os.environ, "NEXT_PUBLIC_SITE_LOCALE": taal})
    if r.returncode: sys.exit(r.stderr)
    REFS.update(json.loads(r.stdout))


def bouw(boek, taal):
    fout, let_op, new = keur(boek, taal)
    if fout: print("\n".join(fout)); sys.exit(f"{boek}: {len(fout)} fouten, niet gebouwd")
    data, alles = proza(boek)
    refs = {s["ref"] for l in data["lessons"].values() for st in l["steps"] for s in st.get("scenes", [])}
    laad_refs(refs, taal)
    for l in data["lessons"].values():
        for st in l["steps"]:
            for s in st.get("scenes", []): s["ref"] = ref(s["ref"], taal)
    for k, v in alles.items():
        delen = k.split("."); node = data["lessons"]
        for d in delen[:-1]: node = node[int(d)] if isinstance(node, list) else node[d]
        waarde = new.get(k) or vast(taal).get(v, v)
        if isinstance(node, list): node[int(delen[-1])] = waarde
        else: node[delen[-1]] = waarde
    doel = REPO / f"lib/leerpad/lessons.{taal}"; doel.mkdir(exist_ok=True)
    (doel / f"{boek}.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")))
    print(f"{boek}: {len(data['lessons'])} lessen gebouwd, {len(let_op)} aandachtspunten")


if __name__ == "__main__":
    doe, boek, taal = (sys.argv[1:] + ["", ""])[:3]
    if doe == "stand":
        taal = boek or "de"; klaar = tot = 0
        for f in sorted(NL.glob("*.json")):
            n = len(json.loads(f.read_text())["lessons"]); tot += n
            ok = (REPO / f"lib/leerpad/lessons.{taal}" / f.name).exists(); klaar += n if ok else 0
            print("x" if ok else ".", f.stem, n)
        print(f"{klaar} van {tot} lessen in {taal}")
    elif doe == "pak":
        taal = taal or "de"; (WERK / taal).mkdir(parents=True, exist_ok=True)
        t = te_schrijven(boek, taal); (WERK / taal / f"{boek}.nl.json").write_text(json.dumps(t, ensure_ascii=False, indent=0))
        print(len(t), "teksten,", sum(len(x.split()) for x in t.values()), "woorden ->", WERK / taal / f"{boek}.nl.json")
    elif doe == "keur":
        f, l, _ = keur(boek, taal or "de"); print("\n".join(f + l)); print(f"fouten: {len(f)}, aandachtspunten: {len(l)}"); sys.exit(bool(f))
    elif doe == "bouw": bouw(boek, taal or "de")
    else: sys.exit(__doc__)
