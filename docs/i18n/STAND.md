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
| Lessen | `docs/i18n/lessen.md`, `scripts/i18n/lessen.py`, resultaat in `lib/leerpad/lessons.<taal>/` |
| Lange teksten | `lib/content.<taal>/`, `lib/data.<taal>/`, controle `scripts/i18n/inhoud.mjs <taal>` |
| App | repo bijbelstudie-app, branch `i18n/bibleleap`, `docs/i18n/STAND.md` |

## Nu aan de beurt

1. Duitse lessen: `python3 scripts/i18n/lessen.py stand de` toont wat er is. Eerst het Nieuwe Testament, dan Genesis, Exodus,
   Psalmen, de rest. Per boek: schrijven, door een ander laten nakijken, `bouw`.
2. Duitse bijbel in Duitse telling: `scripts/i18n/bijbels/luther1912.py` -> `data-intl/de/luther1912.json.gz`
3. Duitse boekpagina's (`lib/content/bibleBooks`), onderwerpen, gidsen, bronnen, `lib/data`.
4. Duitse build draaien (`bewijs.sh --taal de`), alle schermen bekijken, Nederlandse resten en lege onderdelen wegwerken.
5. Plaatsnamen op de kaart (`lib/leerpad/places.ts`) per taal.
6. App: omzetting en Duitse teksten.
7. Engels: bijbel (Berean Standard Bible), lessen, lange teksten. Daarna Spaans, Portugees, Frans.
8. Adressen in de taal zelf (/lezen -> /lesen) met doorverwijzing; eerst als de rest klaar is.

## Voorwaarden om live te gaan (per taal allemaal afvinken)

- [ ] Duits: schermteksten, bijbel, alle 1.189 lessen, lange teksten klaar en nagekeken
- [ ] Duits: lokale build zonder fouten, alle schermen bekeken, geen Nederlands en geen beschermde tekst
- [ ] Nederlandse site: 0 verschillen
- [ ] Eigen database, NEXTAUTH_SECRET, mail (afzender mail.bibleleap.app bij Resend), betalen (Stripe) ingesteld en getest
- [ ] Impressum, Datenschutz en AGB in het Duits, met bedrijfsgegevens
- [ ] Kosten: statische pagina's, geen onnodige bestanden in de deployment, team-budget van Vercel met pauzeren staat nog aan
- [ ] Eigen Vercel-project `bibleleap-de`, gebouwd vanaf de werkbranch, alleen productie, geen previews

## Wacht op Alex

Niets.
