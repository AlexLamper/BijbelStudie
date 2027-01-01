# Meertalige versie (BibleLeap) - stand en vervolg

Lees dit eerst in elke sessie. Doel: bijbelstudie.io blijft precies gelijk, alle andere talen komen op een eigen
merk, BibleLeap, te beginnen met Duits. Besluiten van Alex staan in het plan "BijbelStudie internationaal".

## Besluiten

- Merknaam buiten Nederland: **BibleLeap**. Een domein met een map per taal (`/de`, `/fr`), een app, betalen in app en web.
- Eerste taal Duits, zelfde kerkelijke kleur als nu. Daarna Engels.
- Een build bedient een taal: `NEXT_PUBLIC_SITE_LOCALE=de`. Zonder die variabele is het Nederlands. Per taal dus een
  Vercel-project, met een gedeelde internationale database. Zo blijven de pagina's statisch en krijgt een lezer alleen zijn eigen taal mee.
- Nooit zonder ja van Alex: naar `main` samenvoegen, kopen, iets indienen of versturen.

## Regels

1. Na elke stap: nulmeting vergelijken (`scripts/nulmeting/README.md`). 0 verschillen, of niet samenvoegen.
2. Nieuwe schermtekst? `node scripts/i18n/extract.mjs --write`. Andere sessies werken door op `main` in gewoon Nederlands;
   draai het script na elke `git merge origin/main` opnieuw.
   Bij een conflict in een onderdeel: neem de versie van `main` en laat het script zijn werk doen.
3. `node scripts/i18n/check.mjs <taal>` moet 0 fouten geven voordat een taal live gaat.
4. Het beheer blijft Nederlands.

## Klaar

- [x] Nulmeting: 1.306 openbare pagina's, 170 API-antwoorden
- [x] Schermteksten van `app/` en `components/` naar `lib/i18n/dict/nl.json` (3.152 sleutels, 17.000 woorden)
- [x] Taalschakelaar, controle per taal, proeftaal (`check.mjs --proef`, bouwen met `NEXT_PUBLIC_SITE_LOCALE=proef`)
- [x] Bewijs: openbare pagina's en API gelijk aan `main`, 19 schermen achter de inlog gelijk

## Nog te doen, in deze volgorde

- [ ] Teksten in `lib/`: meldingen, mails, foutmeldingen van de API, hulpvragen, Pro-teksten, assistent (`aiPrompt.ts`)
- [ ] Boeknamen: weergave los van de sleutel (`bookCanon.ts` heeft de codes, `scripts/i18n/book-names.json` de namen)
- [ ] `nl-NL` en `Europe/Amsterdam`: datums, prijzen, reeks, ranglijst, dagtekst per tijdzone van de lezer
- [ ] Standaardbijbel, bijbellijst en versnummering per taal (`bibleVersions.ts`, `verseNumbering.ts`)
- [ ] Inhoud per taal: boekpagina's, onderwerpen, gidsen, bibliotheek, studies, lessen
- [ ] Adressen per taal, merk, database en SEO van de internationale site
- [ ] Waarden die ook schermtekst zijn: `CreateNoteModal` ("vers"), `CommentaryComponent` ("en"); `extract.mjs` noemt ze
- [ ] App: zelfde aanpak in Flutter, ongeveer 2.500 teksten
- [ ] Duits: woordenlijst, daarna `dict/de.json`

## Rechten, nakijken voor Duits

Schlachter 2000 en de NET Bible staan in `public/data/manifest.json`, maar zijn niet vrij van rechten
(zie `lib/mobileLicensing.ts`). Niet opnemen in een andere taal zonder toestemming.
