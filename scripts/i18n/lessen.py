#!/usr/bin/env python3
"""Lessons in another language: only the prose travels, the script does the rest.

  lessen.py pak   <boek> [taal]   lib/leerpad/lessons/<boek>.json -> <werk>/<taal>/<boek>.nl.json   {sleutel: tekst}
  lessen.py keur  <boek> [taal]   checks <werk>/<taal>/<boek>.json against it, prints every fault, exit 1
  lessen.py bouw  <boek> [taal]   keur, then writes lib/leerpad/lessons.<taal>/<boek>.json and keeps the source in data-intl/<taal>/lessen
  lessen.py stand [taal]          which books are done
  lessen.py lijst <boek> <taal> [van-tot]   what a writer reads: per lesson the chapter in the Bible of the language, then
                                  numbered lines "12|Dutch text" (* = right answer) -> <werk>/<taal>/<boek>.<van-tot>.lees.txt
  lessen.py lees  <boek> <taal> [van-tot]   the same for a checker, with the finished text instead of the Dutch
  lessen.py voeg  <boek> <taal> [van-tot]   merges the writers' <boek>.<van-tot>.txt and the checkers' <boek>.<van-tot>.fix.txt
                                  ("12|text" per line) into <boek>.json
  lessen.py klaar [taal]          fills an empty <werk>: the Bible of the language (bijbel.json, {boek: {hoofdstuk: tekst
                                  with verse numbers}}) and the sources in data-intl/<taal>/lessen

Ids, answers, passages, icons and places are never given to a writer, so they
cannot change. References ("Habakuk 1:5-11") are written by the script.
<werk> is $WERK_LESSEN or /tmp/lessen; the finished files are committed.
"""
import difflib, fcntl, json, os, re, sys, unicodedata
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
        # Accents do not count: the Reina-Valera of 1909 writes "á ti" where we write "a ti".
        kaal = lambda s: re.sub(r"[^\w]+", " ", "".join(c for c in unicodedata.normalize("NFD", s.lower()) if not unicodedata.combining(c))).strip()
        tekst = kaal(re.sub(r"\[\d+\]", "", " ".join(json.loads(bijbel.read_text()).get(data["book"], {"": ""}).values())))
        for k, w in new.items():
            for q in re.findall({"de": r"„([^“]{12,})“", "fr": r"«\s*([^»]{12,}?)\s*»"}.get(taal, r"“([^”]{12,})”"), w):
                if kaal(q) not in tekst: let_op.append(f"CITAAT niet letterlijk in {data['book']} {k}: {q[:90]}")
    return fout, let_op, new


ALIAS = {"1 Korinthe": "1 Corinthiërs", "2 Korinthe": "2 Corinthiër", "Kolossenzen": "Colossenzen"}


def lijst(boek, taal, bereik, nieuw):
    """Keys are long and a writer repeats them, so a writer sees line numbers: the place in te_schrijven()."""
    nl = te_schrijven(boek, taal); data, _ = proza(boek)
    klaar = json.loads((WERK / taal / f"{boek}.json").read_text()) if nieuw else nl
    bijbel = json.loads((WERK / taal / "bijbel.json").read_text())[data["book"]]
    van, tot = map(int, bereik.split("-")) if bereik else (1, 999)
    uit, les, vorige = [], None, None
    for n, k in enumerate(nl, 1):
        d = k.split(".")
        if not van <= int(d[0]) <= tot: continue
        if d[0] != les:
            les = d[0]; l = data["lessons"][les]; h = str(l.get("chapter", les))
            uit += ["", f"##### LES {les} ({data['book']} {h}) - BIJBELTEKST", bijbel.get(h, "(zie het vorige hoofdstuk, deze bijbel telt anders)"), "--- TEKSTEN"]
        if d[:3] != vorige: uit.append(""); vorige = d[:3]
        ster = ""
        if d[-2] == "options":
            node = data["lessons"]
            for x in d[:-2]: node = node[int(x)] if isinstance(node, list) else node[x]
            ster = "*" if node["answer"] == int(d[-1]) else "-"
        elif d[1] == "steps" and d[-1] in ("title", "q", "label", "exp", "reply", "wise"): ster = d[-1] + ": " if nieuw else ""
        uit.append(f"{n}|{ster}{klaar.get(k, '')}")
    f = WERK / taal / f"{boek}.{bereik or 'alles'}.{'nakijk' if nieuw else 'lees'}.txt"; f.write_text("\n".join(uit)); print(f, f.stat().st_size // 1000, "kB")


# The Reina-Valera 1909 spells names the old way (Jerusalem, Bethlehem, Achâb). Our own text uses the spelling of today;
# between quotation marks the text of the Bible stays as it is.
ES_NAMEN = {"Jerusalem": "Jerusalén", "Capernaum": "Capernaúm", "Bethlehem": "Belén", "Ephraim": "Efraín", "Emmanuel": "Emanuel",
    "Efeso": "Éfeso", "Bethel": "Betel", "Emmaús": "Emaús", "Sina": "Sinaí", "Joppe": "Jope", "Papho": "Pafos", "Tyranno": "Tirano",
    "Phrygia": "Frigia", "Apphia": "Apia", "Lydda": "Lida", "Sceva": "Esceva", "Rhode": "Rode", "Nimfas": "Ninfas", "Archelao": "Arquelao",
    "Rachâb": "Rahab", "Chârán": "Harán", "Absalom": "Absalón", "Samson": "Sansón", "Ammón": "Amón", "Ammonitas": "Amonitas",
    "Achitophel": "Ahitofel", "Joseph": "José", "Pamphylia": "Panfilia", "Magdalá": "Magdala", "Mardochêo": "Mardoqueo", "Pharaón": "Faraón", "Coath": "Coat",
    "Ruth": "Rut", "Esther": "Ester", "Gethsemaní": "Getsemaní"}
ES_OUD = [("chîas", "quías"), ("îas", "ías"), ("chîn", "quín"), ("châ", "ca"), ("chê", "que"), ("chî", "qui"), ("chô", "co"), ("chû", "cu"), ("ph", "f"), ("Ph", "F"),
    ("th", "t"), ("Th", "T"), ("â", "a"), ("ê", "e"), ("î", "i"), ("ô", "o"), ("û", "u")]


def naamvorm(tekst, taal):
    if taal != "es": return tekst
    def woord(m):
        w = m[0]
        if w in ES_NAMEN: return ES_NAMEN[w]
        if not re.search(r"[âêîôû]|[tp]h|Ph|Th", w): return w
        for a, b in ES_OUD: w = w.replace(a, b)
        return w
    # "él" for God is small in our own text, like "he" in English.
    klein = lambda d: re.sub(r"(?<=[a-záéíóúñ,;] )Él\b", "él", d)
    return "".join(d if d.startswith("“") else re.sub(r"\b[A-ZÁÉÍÓÚ][\wáéíóúñâêîôû]+", woord, klein(d)) for d in re.split(r"(“[^”]*”)", tekst))


def voeg(boek, taal, bereik=""):
    slot = open(WERK / taal / f"{boek}.slot", "w"); fcntl.flock(slot, fcntl.LOCK_EX)  # several writers on one book
    keys = list(te_schrijven(boek, taal)); doel = WERK / taal / f"{boek}.json"
    new = json.loads(doel.read_text()) if doel.exists() else {}
    namen = [f for f in (WERK / taal).glob(f"{boek}.{bereik}*.txt") if not f.name.endswith((".lees.txt", ".nakijk.txt"))]
    for f in sorted(namen, key=lambda f: (f.name.endswith(".fix.txt"), bool(re.search(r"-[a-z]\w*\.txt$", f.name)), f.name)):
        for regel in f.read_text().splitlines():
            m = re.match(r"\s*(\d+)\|[*-]?\s*(.*\S)", regel)
            if m and 1 <= int(m[1]) <= len(keys):
                k = keys[int(m[1]) - 1]
                # A checker who miscounts would put a good sentence in the wrong place.
                if f.name.endswith(".fix.txt") and k in new:
                    lijkt = lambda x: difflib.SequenceMatcher(None, new.get(x, ""), m[2], autojunk=False).ratio()
                    beste = max(keys, key=lambda x: lijkt(x) if abs(int(x.split(".")[0]) - int(k.split(".")[0])) < 2 else 0) if lijkt(k) < 0.45 else k
                    if beste != k and lijkt(beste) > 0.6 and len(m[2]) > 40: print(f"VERKEERD NUMMER {m[1]} -> {keys.index(beste) + 1}: {m[2][:80]}"); k = beste
                    elif beste != k: print(f"HEEL ANDERS {m[1]}: {new[k][:90]} -> {m[2][:90]}")
                new[k] = naamvorm(m[2], taal)
            elif regel.strip(): print("niet gelezen:", f.name, regel[:80])
    new = {k: naamvorm(new[k], taal) for k in keys if k in new}
    doel.write_text(json.dumps(new, ensure_ascii=False, indent=0))
    for f in namen: f.rename(f.with_suffix(".klaar"))
    print(f"{boek}: {len(new)} van {len(keys)} teksten")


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
    bron = REPO / f"data-intl/{taal}/lessen"; bron.mkdir(parents=True, exist_ok=True)
    (bron / f"{boek}.json").write_text((WERK / taal / f"{boek}.json").read_text())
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
    elif doe in ("lijst", "lees"): lijst(boek, taal or "de", (sys.argv[4:] + [""])[0], doe == "lees")
    elif doe == "voeg": voeg(boek, taal or "de", (sys.argv[4:] + [""])[0])
    elif doe == "klaar":
        import gzip, shutil
        taal = boek or "de"; (WERK / taal).mkdir(parents=True, exist_ok=True); bron = REPO / "data-intl" / taal
        mjs = (REPO / "scripts/i18n/voorbereid.mjs").read_text()
        rij = lambda naam, op: re.sub(r'"\s*\+\s*"', "", re.search(rf'const {naam} = \("(.*?)"\)\.split', mjs, re.S)[1]).split(op)
        namen = [x.strip() for x in rij("BOEKEN", "|")]; codes = [x for x in rij("CODES", " ") if x]
        t = json.load(gzip.open(bron / json.loads((bron / "bijbels.json").read_text())[0]["file"])); t = t.get("books", t)
        assert len(namen) == len(codes) == 66
        uit = {n: {h: " ".join(f"[{v}] {x}" for v, x in vs.items()) for h, vs in t[c].items()} for n, c in zip(namen, codes)}
        uit.update({a: uit[b] for a, b in ALIAS.items()})
        mis = {json.loads(f.read_text())["book"] for f in NL.glob("*.json")} - set(uit)
        (WERK / taal / "bijbel.json").write_text(json.dumps(uit, ensure_ascii=False, indent=1))
        for f in (bron / "lessen").glob("*.json") if (bron / "lessen").exists() else []:
            if not (WERK / taal / f.name).exists(): shutil.copy(f, WERK / taal / f.name)
        print("boeken zonder bijbeltekst:", sorted(mis) or "geen")
    elif doe == "pak":
        taal = taal or "de"; (WERK / taal).mkdir(parents=True, exist_ok=True)
        t = te_schrijven(boek, taal); (WERK / taal / f"{boek}.nl.json").write_text(json.dumps(t, ensure_ascii=False, indent=0))
        print(len(t), "teksten,", sum(len(x.split()) for x in t.values()), "woorden ->", WERK / taal / f"{boek}.nl.json")
    elif doe == "keur":
        f, l, _ = keur(boek, taal or "de"); print("\n".join(f + l)); print(f"fouten: {len(f)}, aandachtspunten: {len(l)}"); sys.exit(bool(f))
    elif doe == "bouw": bouw(boek, taal or "de")
    else: sys.exit(__doc__)
