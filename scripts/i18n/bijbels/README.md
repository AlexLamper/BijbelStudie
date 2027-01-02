# Luther 1912 met Duitse verstelling

    python3 scripts/i18n/bijbels/luther1912.py [--bron X] [--sv X] [--uit X]

Schrijft `/home/claude/w/luther/luther1912.json` (`{"metadata", "books": {"GEN": {"1": {"1": "..."}}}}`,
boekcodes uit `lib/bookCanon.ts`), en alleen als alle vier controles groen zijn.

## Bron en rechten

Bron: `bijbelapi-data/data/luth1912.json`. De Lutherbibel 1912 is publiek domein. Latere
Lutherbijbels (1984, 2017) zijn beschermd; daar is niets uit overgenomen. De bijbeltekst
staat niet in deze repo, op de losse woorden in het script na.

## Telling

De bron telt Engels, met de Duitse nummers als merktekens in de tekst (`[32:1]`). Het script
volgt die; psalmopschriften worden gesplitst volgens `lib/leerpad/verseNumbering.ts`.
Handmatige aanvullingen staan in `EXTRA`, verschillen met de Statenvertaling met reden in
`AFWIJKING`. Resultaat: 66 boeken, 1189 hoofdstukken, 31168 verzen.

Losse vergelijking van het Oude Testament met de hoogste versnummers in `vref.txt` van eBible
(grondtekstnummering, niet onderdeel van de controles) geeft twee verschillen: 5Mo 5 (30 tegen
33, de korte geboden zijn samengevoegd) en Neh 7 (73 tegen 72; hier gelijk aan de bron en de
Statenvertaling). De aanvullingen in `EXTRA` zijn niet tegen een gedrukte uitgave gelegd.

## Verbeteringen (`VERBETERINGEN` in het script)

| Plaats | Oud | Nieuw | Gezien bij |
|---|---|---|---|
| Joz 13,30 | nämlich Städte | nämlich sechzig Städte | gratis.bible (ook bibel-verse.de, bibelstudienmaterial.org) |
| Ri 11,25 | gerechtet 518heeft oder | gerechtet oder | gratis.bible, bibelkommentare.de |
| Rut 1,14 | Opra | Orpa | bibelkommentare.de |
| 1Sam 7,11 | Beht-Kar | Beth-Kar | bibelkommentare.de |
| Mk 1,13 | Wüste Tage | Wüste vierzig Tage | bibelkommentare.de |
| Joh 2,20 | in 46 Jahren | in sechsundvierzig Jahren | bibelkommentare.de |

bibelkommentare.de sluit de gebruikte `export`-pagina's in robots.txt uit voor robots; bij een
volgende controle die plaatsen met de hand nakijken.

## Niet bevestigd, dus niet gewijzigd

De meeste webkopieën delen dezelfde digitalisering. "Zelfde fout gezien" betekent dat een
opgevraagde webkopie de lezing van de bron heeft; de rest is niet opgezocht. Na te kijken in
een scan van een gedrukte uitgave van 1912.

Zelfde fout gezien: 1Mo 2,13 (um um), 3,12 (von von), 31,25 (auf auf); 2Mo 4,14 (wir/wird);
3Mo 18,12 (Do/Du); 5Mo 22,12 (mogelijk ontbreekt "vier"); Joz 13,14 (Ertbteil);
Ri 8,5 (Mididaniter); 1Chr 29,2 (erhernem), 29,7 (hundertausend); Jer 15,3 (mogelijk
"viererlei" in plaats van "vielerlei").

Niet opgezocht:

- 1Mo 11,20 zweiundreißig; 46,26 sechundsechzig
- 4Mo 7,87 jahrige
- Ri 20,2 vierhundertausend
- 2Sam 5,13 gekommmen; 24,8 land
- 1Kön 16,8 sechundzwanzigsten; 16,29 achunddreißigsten
- 1Chr 18,17 Plehter
- 2Chr 9,6 gekommmen; 11,1 hunderundachtzigtausend; 16,1 sechsundreißigsten; 17,16 zweihundertausend; 34,5 jerusalem; 34,31 gechrieben
- Esr 7,22 salz
- Ps 13,5 niederlage; 36,3 verunglimpfem; 106,48 halleluja; 119,93 erqickest; 128,2 arbeit
- Spr 2,4 froschest
- Hl 4,2 bechnittener
- Jes 24,20 taumelm; 30,22 entweihem
- Jer 11,23 Anathtoth; 50,44 micht
- Hes 31,1 jahr; 48,13 fünfunzwanzigtausend
- Dan 2,15 ausgegangan
- Mal 2,10 entheilgen
- Apg 21,23/24 (de zin over de vier mannen staat in vers 24; mogelijk hoort die bij 23); 27,37 sechundsiebzig

## Bíblia Livre: gewijzigd ten opzichte van de bron (`intl.py`)

`data-intl/pt/blivre.json.gz` is niet gelijk aan de Bíblia Livre (BLIVRE, CC BY 4.0 Brasil) zoals in
`bijbelapi-data`: digitaliseringsfouten zijn door ons verbeterd (tikfouten, aaneengeplakte of
gesplitste en dubbele woorden, spaties rond leestekens). Vertaalkeuzes en stijl zijn niet veranderd.
Alle 1557 wijzigingen in 1476 verzen staan in `blivre_verbeteringen.json` als
`[boek, hoofdstuk, vers, oud, nieuw]`; `intl.py` stopt als `oud` niet precies een keer in het vers staat.
De vierkante haken van de bron (ingevoegde woorden) worden zoals voorheen verwijderd.

Niet gewijzigd, omdat de juiste lezing niet vaststaat (na te kijken in de uitgave van de makers):
2Sam 16,2 ("em que s;", letters weg), Joz 6,13 (vers breekt af op "tocando l"), Joz 13,5 ("o pdo monte"),
Lv 19,29 ("para não se prostitua"), 1Sam 25,25 ("O se chama"), Am 9,3 ("mandia"), Spr 15,4 ("é faz"),
Hag 2,18 ("desde o dia em o fundamento").

## Louis Segond 1910: versbegin hersteld (`intl.py`)

In `bijbelapi-data` mist bij 62 verzen het begin als dat met een geaccentueerde letter begon
("tre retenues" voor "à être retenues"). Vergeleken met de USFM-uitgave van eBible.org
(`fraLSG_usfm.zip`, publiek domein). Alleen die beginstukken zijn overgenomen, in
`lsg_verbeteringen.json` als `[boek, hoofdstuk, vers, oud begin, nieuw begin]`.
