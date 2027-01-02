# Lessen in een andere taal

Een les is geen vertaling van het Nederlands maar een les voor een lezer in dat land, met dezelfde opbouw en dezelfde
juiste antwoorden. Het script (`scripts/i18n/lessen.py`) geeft alleen de tekst; antwoorden, verwijzingen, plaatsen en
volgorde blijven van het script en kunnen dus niet fout gaan.

## Werkwijze per boek

1. `python3 scripts/i18n/lessen.py pak <boek> <taal>`
2. Een schrijver (Sonnet) leest `docs/i18n/<taal>.md`, dit bestand, de hoofdstukken in de bijbel van die taal
   (`$WERK_LESSEN/<taal>/bijbel.json`) en `<boek>.nl.json`, en schrijft `<boek>.json` met precies dezelfde sleutels.
3. `lessen.py keur <boek> <taal>` tot er 0 fouten zijn. Elk aandachtspunt bekijken.
4. Een ANDERE agent (Sonnet) controleert met de bijbeltekst ernaast en verbetert alleen echte fouten.
5. `lessen.py bouw <boek> <taal>`, daarna vastleggen.

## Zo schrijf je

- Eerst de bijbeltekst van de taal lezen, dan pas schrijven. Namen en woorden zoals ze in DIE bijbel staan. Zegt die
  vertaling iets anders dan het Nederlands veronderstelt, volg dan de eigen bijbel.
- Gewone taal, korte zinnen, B1. Zinnen mogen anders lopen dan in het Nederlands. Nooit letterlijk overzetten.
- Niets toevoegen wat niet in het hoofdstuk staat of algemeen vaststaat. Geen jaartal, getal of mening erbij.
- Tussen aanhalingstekens alleen wat letterlijk in de bijbel van de taal staat. Anders zonder aanhalingstekens navertellen.
- Meerkeuze: precies een antwoord mag juist zijn, ook in de nieuwe woorden. Het juiste antwoord niet langer of preciezer
  maken dan de andere. Het juiste antwoord niet weggeven door een woord uit de vraag te herhalen.
- Bij `items` (volgorde) en `pairs` (koppelen) moet elk stuk los te begrijpen zijn en mag niets op twee plekken passen.
- Waar kerken verschillen (doop, avondmaal, uitverkiezing, toekomst): even terughoudend als het Nederlands.
- Verwijzingen in lopende tekst in de vorm van de taal (Duits: Johannes 3,16) en in de telling van die bijbel.

## Nakijken

Per vraag: klopt het aangewezen antwoord met de bijbeltekst, en zijn de andere echt fout? Per tekst: staat dit er, klinkt
het als iemand uit dat land, en is er niets weggevallen? Twijfel over inhoud: in het verslag, niet zelf beslissen.

## Gevonden in het Nederlands

Gezien door schrijvers en nakijkers; nog niet aangepast, want de Nederlandse site blijft gelijk in deze branch.

- 1 Thessalonicenzen: "Die liefde is voor elkaar" verwijst naar iets wat ervoor niet genoemd is.
- Johannes 13, fout antwoord "Dat alleen knechten schoon werk doen": bedoeld is vuil werk.
- 2 Samuel 6, 18 en 20: brood, vlees en wijn / drie pijlen / zwaard bij Amasa - nakijken bij de Statenvertaling.
- 1 Korinthe 16: de titel kondigt vijf oproepen aan, er staan er vier.
- `lib/data/curated-studies.ts` regel 95: bij Johannes 20:1-18 "de vrouwen", het is alleen Maria.
- `lib/content/bibleBooks`: Haggai 2:10 als kernvers, bedoeld lijkt het vers over de heerlijkheid.
- Nieuwe groep zonder weekopdracht toonde "undefined undefined" (hersteld in deze branch).
