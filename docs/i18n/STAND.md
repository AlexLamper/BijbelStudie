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

Vertalen is klaar voor de, en, es, pt en fr (alle 1.189 lessen). Controle van de vijf sites loopt (2 jan 2027).

Plan om live te gaan:
1. Duits: project `bibleleap-de` bestaat (geen git gekoppeld, previews uit, SITE_LOCALE en NEXTAUTH_URL gezet).
   Alex zet de geheime instellingen: MONGODB_URI (zelfde cluster, database `bibleleap`), NEXTAUTH_SECRET,
   RESEND_API_KEY, STRIPE_* . Claude: impressumadres (na bevestiging), domein de.bibleleap.app, mail-DNS,
   Stripe-prijzen, een productiedeploy, daarna testen.
2. Engels, Spaans, Portugees, Frans: een project per taal, zelfde database en sleutels, een deploy per taal, na Duits.
3. App: pas mergen als de sites live zijn; echte build, schermafbeeldingen, winkels.
4. Volgende talen (bijv. Afrikaans, Indonesisch) pas na rechtencheck van de bijbel en als Duits loopt.

Let op bij het werken:
- `bewijs.sh --taal <taal>` laat een build in die taal in deze map achter. Draai daarna `node scripts/i18n/voorbereid.mjs`, anders
  falen vijf tests (de Nederlandse bijbels missen dan).
- Het bewijs draait het best in een eigen worktree, zodat agents intussen kunnen schrijven.
- `name` in `lib/content.<taal>/bibleBooks` blijft Nederlands: het is de sleutel naar de bijbelbestanden.

## Controle van de vijf taalsites (2 jan 2027)

de, en, es, pt en fr lokaal gebouwd en bekeken (publiek: 6537 adressen per taal, plus de schermen als gast en lid, telefoon en
desktop, en een stuk van de les Johannes 3). Gevonden fouten hersteld. Nederlandse site daarna 0 verschillen met main, tsc en
tests goed. Nog open: contactadres buiten Nederland is info@aldesign.nl (keuze Alex, gedaan); React-fout #418 komt af en toe voor, ook op main;
de lessen zijn niet tot het eindscherm doorgeklikt.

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
