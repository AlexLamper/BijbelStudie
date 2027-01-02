#!/usr/bin/env python3
"""Writes the progress page for Alex: docs/i18n/voortgang/{pagina.html,stand.json} + counts from the files themselves.

  voortgang.py <uit.html> ["regel voor het logboek"]

Publish the result over the existing artifact (link in docs/i18n/STAND.md).
"nu", "stappen" and "alex" in stand.json are kept by hand.
"""
import json, os, re, subprocess, sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

R = Path(__file__).resolve().parents[2]
WERK = Path(os.environ.get("WERK_LESSEN", "/tmp/lessen"))
TALEN = [("de", "Duits"), ("en", "Engels"), ("es", "Spaans"), ("pt", "Portugees"), ("fr", "Frans")]
woorden = lambda s: len(re.findall(r"\w+", s))
maand = "jan feb mrt apr mei jun jul aug sep okt nov dec".split()
nu = datetime.now(ZoneInfo("Europe/Amsterdam")); tijd = f"{nu.day} {maand[nu.month-1]} {nu:%H:%M}"

nl = json.loads((R / "lib/i18n/dict/nl.json").read_text())
scherm, lessen, inhoud, app = {}, {}, {}, {}
les_nl = {f.stem: len(json.loads(f.read_text())["lessons"]) for f in (R / "lib/leerpad/lessons").glob("*.json")}
bron = [f for d in ("lib/content", "lib/data/study-lessons") for f in (R / d).rglob("*.ts")
        if woorden(f.read_text()) > 300 and f.name not in ("types.ts", "library.ts") and "bronnen" not in f.parts] + [R / "lib/data/curated-studies.ts"]
for t, _ in TALEN:
    d = R / f"lib/i18n/dict/{t}.json"
    have = set(json.loads(d.read_text())) if d.exists() else set()
    for f in Path(f"/home/claude/w/{t}").glob(f"{t}-*.json"):
        try: have |= set(json.loads(f.read_text()))
        except ValueError: pass
    scherm[t] = len(have & set(nl))
    klaar = set()
    for f in (R / f"lib/leerpad/lessons.{t}").glob("*.json"): klaar |= {(f.stem, str(n)) for n in json.loads(f.read_text())["lessons"]}
    for f in (WERK / t).glob("boek-*.json"):
        if f.name.endswith(".nl.json"): continue
        try: klaar |= {(f.stem.split(".")[0], k.split(".")[0]) for k in json.loads(f.read_text())}
        except ValueError: pass
    lessen[t] = len(klaar)
    inhoud[t] = sum((R / str(f.relative_to(R)).replace("lib/content/", f"lib/content.{t}/").replace("lib/data/", f"lib/data.{t}/")).exists() for f in bron)
stand = json.loads((R / "docs/i18n/voortgang/stand.json").read_text())
if len(sys.argv) > 2:
    stand["log"] = [[tijd, sys.argv[2]]] + stand["log"][:30]
    (R / "docs/i18n/voortgang/stand.json").write_text(json.dumps(stand, ensure_ascii=False, indent=2) + "\n")
appf = R / "docs/i18n/voortgang/app.json"
if appf.exists(): a = json.loads(appf.read_text())
else: a = {"tot": 2500, "n": {}}
data = {**stand, "tijd": f"{nu.day} {maand[nu.month-1]} {nu.year}, {nu:%H:%M}", "talen": [{"id": i, "naam": n} for i, n in TALEN], "delen": [
    {"naam": "Schermteksten site", "een": "teksten", "tot": len(nl), "w": sum(map(woorden, nl.values())), "n": scherm},
    {"naam": "Lessen leerpad", "een": "lessen", "tot": sum(les_nl.values()), "w": 771000, "n": lessen},
    {"naam": "Boeken, onderwerpen, gidsen", "een": "bestanden", "tot": len(bron), "w": sum(woorden(f.read_text()) for f in bron), "n": inhoud},
    {"naam": "Teksten in de app", "een": "teksten" + ("" if appf.exists() else " (ongeveer)"), "tot": a["tot"], "w": a.get("w", 15000), "n": a["n"]},
]}
html = (R / "docs/i18n/voortgang/pagina.html").read_text()
html = re.sub(r"/\*DATA\*/.*?/\*EIND\*/", lambda m: json.dumps(data, ensure_ascii=False).replace("</", "<\\/"), html, flags=re.S)
Path(sys.argv[1]).write_text(html)
for d in data["delen"]: print(d["naam"], d["tot"], d["n"])
