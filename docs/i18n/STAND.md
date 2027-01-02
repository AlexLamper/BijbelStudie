# Meertalige versie (BibleLeap) - stand en vervolg

Lees dit eerst in elke sessie. Doel: het Nederlandse product, precies zoals het is, in andere talen. bijbelstudie.io en
de Nederlandse app veranderen niet. Voortgang voor Alex: https://claude.ai/artifact/AciNFpe2PxTqJr9scjkhM6
(slug 4ddec5db-d7f8-431b-aee6-a6a5761347e5), gemaakt met `scripts/i18n/voortgang.py`.

## Besluiten

- Merk buiten Nederland: **BibleLeap**, domein bibleleap.app (gekocht 1 jan 2027, staat op Vercel).
- Elke taal een subdomein: de.bibleleap.app, en.bibleleap.app. Geen mappen: dat vraagt een project voor de andere
  (dubbel verkeer, dus dubbele kosten) en breekt alle "/api/"-adressen in de code. bibleleap.app stuurt door naar de taal.
- Een build bedient een taal: `NEXT_PUBLIC_SITE_LOCALE=de`. Zonder die variabele is het Nederlands.
- Een app, geen tweede app: zelfde app in App Store en Google Play, met de ingebouwde vertalingen per taal
  (naam, tekst, schermafbeeldingen). Nederlanders zien BijbelStudie, de rest BibleLeap.
- Volgorde: Duits, Engels, Spaans, Portugees, Frans, daarna verder. Zelfde kerkelijke kleur als het Nederlands.
- Live zetten mag zonder nieuwe toestemming, maar pas als een taal HELEMAAL klaar is (zie de voorwaarden) en met zo min
  mogelijk deployments. Nooit een preview.

## Regels

1. De Nederlandse site blijft gelijk: `scripts/nulmeting/lokaal/bewijs.sh` geeft 0 verschillen met main.
2. Nieuwe schermtekst: `node scripts/i18n/extract.mjs --write`. Andere sessies werken door op `main` in gewoon Nederlands;
   draai het script na elke `git merge origin/main`. Bij een conflict: neem de versie van `main` en laat het script werken.
3. Schrijven en nakijken zijn altijd twee verschillende agents. Een script keurt als laatste.
4. Het beheer blijft Nederlands. Boeknamen blijven als sleutel Nederlands; op het scherm via `lib/i18n/books.ts`.
5. Alleen teksten zonder rechten of met open licentie. Niet: HSV, NBG 1951, KingComments (alleen Nederland),
   Schlachter 2000, NET Bible, Afrikaans 1933/53.

## Waar staat wat

| Onderdeel | Plek |
|---|---|
| Schermteksten | `lib/i18n/dict/<taal>.json`, controle `scripts/i18n/check.mjs <taal>` |
| Schrijfregels per taal | `docs/i18n/<taal>.md` |
| Bijbel per taal | `lib/i18n/content.ts`, `data-intl/<taal>/`, `scripts/i18n/voorbereid.mjs`, `scripts/i18n/bijbels/` |
| Wat een taal niet heeft (commentaren, bibliotheek, BijbelQuiz, Nederlandse dagen) | schakelaars `HAS_...` in `lib/i18n/content.ts` |
| Plaatsnamen | `lib/i18n/places.ts`, `lib/i18n/places/<taal>.json` |
| Merk en adres | `lib/i18n/brand.ts`, webmanifest `app/app.webmanifest/route.ts` |
| Impressum, opzeggen, herroepen | `lib/i18n/imprint.ts`, `app/impressum`, `app/kuendigen`, `app/widerruf` (schakelaar `HAS_IMPRINT`) |
| Winkelknoppen | `public/images/hero/<taal>/` |
| Lessen | `docs/i18n/lessen.md`, `scripts/i18n/lessen.py`, resultaat in `lib/leerpad/lessons.<taal>/` |
| Lange teksten | `lib/content.<taal>/`, `lib/data.<taal>/`, controle `scripts/i18n/inhoud.mjs <taal>` |
| App | repo bijbelstudie-app, branch `i18n/bibleleap`, `docs/i18n/STAND.md` |

## Nu aan de beurt

Portugese en Franse lessen gaan per pakket uit `docs/i18n/pakketten.json` (schrijver, dan nakijker; 6 tot 8 agents tegelijk
vanwege de gebruikslimiet). Een pakket is klaar als zijn boeken in `lib/leerpad/lessons.<taal>/` staan.

Klaar en nagekeken: Duits en Engels helemaal voor de site (schermteksten, bijbel, 1.189 lessen, boekpagina's, onderwerpen, gidsen,
Impressum/AGB/opzegknop in het Duits), lokale builds zonder Nederlandse resten. Spaans: schermteksten, bijbel, Nieuwe Testament.

1. Spaanse lessen: `lessen.py stand es` en `ls data-intl/es/lessen`. Pakketten van ongeveer 21.000 woorden, opdracht voor de agents in
   `lessen-schrijver.md` en `lessen-nakijker.md`. Begin van een sessie: `lessen.py klaar es`, dan per pakket `lessen.py lijst`.
   Daarna `voeg`, `keur`, `bouw`.
2. Spaanse lange teksten (`lib/content.es/`, `lib/data.es/`) zoals bij Engels: 38 bestanden, daarna `inhoud.mjs es`.
3. Portugees en Frans: lessen en lange teksten, zelfde werkwijze.
4. App (repo bijbelstudie-app, branch `i18n/bibleleap`): omzetting, Duitse en Engelse teksten, winkelteksten, schermafbeeldingen.
   Een geplande taak kan die repo alleen bereiken als hij bij het maken van de taak is gekoppeld.
5. Woordbetekenissen bij de grondtekst zijn overal Engels (Strong); een Duitse versie is een verbetering voor later.
6. Adressen in de taal zelf (/lezen -> /lesen) met doorverwijzing; eerst als de rest klaar is.
7. Fouten die in het Nederlands gevonden zijn: zie "Gevonden in het Nederlands" in `lessen.md`. Die horen op `main`, niet hier.

Let op bij het werken:
- `bewijs.sh --taal <taal>` laat een build in die taal in deze map achter. Draai daarna `node scripts/i18n/voorbereid.mjs`, anders
  falen vijf tests (de Nederlandse bijbels missen dan).
- Het bewijs draait het best in een eigen worktree, zodat agents intussen kunnen schrijven.
- `name` in `lib/content.<taal>/bibleBooks` blijft Nederlands: het is de sleutel naar de bijbelbestanden.

## Voorwaarden om live te gaan (per taal allemaal afvinken)

- [x] Duits: schermteksten, bijbel, alle 1.189 lessen, lange teksten klaar en nagekeken
- [x] Duits: lokale build zonder fouten, alle schermen bekeken, geen Nederlands en geen beschermde tekst
- [x] Nederlandse site: 0 verschillen (laatst 2 jan 2027, commit 32079a45)
- [ ] Eigen database, NEXTAUTH_SECRET, mail (afzender mail.bibleleap.app bij Resend), betalen (Stripe) ingesteld en getest
- [ ] Impressum, Datenschutz en AGB in het Duits, met bedrijfsgegevens: teksten klaar, adres ontbreekt (`NEXT_PUBLIC_IMPRINT_ADDRESS`)
- [ ] Kosten: statische pagina's, geen onnodige bestanden in de deployment, team-budget van Vercel met pauzeren staat nog aan
- [ ] Eigen Vercel-project `bibleleap-de`, gebouwd vanaf de werkbranch, alleen productie, geen previews
- [ ] App: Duitse teksten in de app en de winkels

## Wacht op Alex

1. Het adres dat in het Duitse Impressum komt (straat, postcode, plaats). Het wordt een instelling in Vercel, niet in deze openbare repo.
   Een btw-nummer hoort er ook bij, als dat er is. Zonder adres weigert de Duitse build.
2. Een eigen database voor BibleLeap (MongoDB Atlas, aparte database "bibleleap") en een domein mail.bibleleap.app bij Resend.
3. De geplande taak opnieuw maken met drie repo's gekoppeld: BijbelStudie, bijbelstudie-app en bijbelapi-data.
4. Ter info: opzeggen en herroepen zonder inloggen komt binnen in /beheer/feedback en per mail; alleen een ingelogde, gewone opzegging
   gaat vanzelf. Laat een jurist de AGB en de privacytekst een keer lezen voor de eerste betaling.
5. Ter info: de Franse bijbel in bijbelapi-data (en dus vermoedelijk in de live BijbelAPI) mist bij 62 verzen de eerste letters
   (Titus 2:5 "tre retenues"). Hier hersteld met scripts/i18n/bijbels/lsg_verbeteringen.json; bijbelapi-data is niet aangeraakt.

## Gezien in de Nederlandse lessen (niet aangepast)

- Richteren 20: de les noemt Betel als "huis van God"; niet elke vertaling noemt Betel in dat vers.
- Ruth 2: de les zegt dat Noomi de HEER "prijst"; in de tekst zegent ze Boaz namens de HEER.
- Even controleren tegen de Statenvertaling voordat iets verandert.
