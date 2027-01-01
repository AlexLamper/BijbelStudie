#!/usr/bin/env python3
"""Bouwt de Luther 1912 met de Duitse verstelling uit onze bron met Engelse telling.

    python3 scripts/i18n/bijbels/luther1912.py [--bron X] [--sv X] [--uit X]

De bron telt Engels, maar draagt op veel plaatsen het Duitse nummer als merkteken
in de tekst: "[32:1]". Zo worden die gelezen:

1. Een merkteken geeft de tekst die erop volgt dat hoofdstuk en vers.
2. Staat er geen merkteken, dan telt het vers door na een verschoven vers:
   - nog in hetzelfde Duitse hoofdstuk: vorige nummer + 1 (5Mo 13,1 na [13:1] is 13,2);
   - het vorige vers hoorde bij een eerder hoofdstuk: dit is vers 1
     (Neh 4,7 na [3:38] is 4,1).
   Zonder verschuiving ervoor houdt het vers zijn eigen nummer.
3. Krijgt een vers het nummer van het vorige, dan horen die twee bij elkaar en
   worden ze samengevoegd (Apg 19,40; "[1b]" in Jes 64). Dat mag alleen op de
   plaatsen in SAMEN, anders stopt het script.

Waar de bron zwijgt of een tikfout heeft, staat het merkteken in EXTRA.
Tikfouten in de tekst zelf staan in VERBETERINGEN. Psalmen
hebben in de bron geen merktekens: het opschrift wordt daar van vers 1 gesplitst
volgens TITLE_ONE en TITLE_TWO uit lib/leerpad/verseNumbering.ts.

Het resultaat wordt alleen geschreven als alle controles groen zijn. Er staat
bewust geen bijbeltekst in dit bestand, alleen losse woorden om op te knippen.
"""
import argparse
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]

# (boek, hoofdstuk, vers in de bron) -> [(woord waarvoor het merkteken komt, Duits nummer)].
# Een leeg woord is het begin van het vers. Dit vervangt een merkteken in de bron.
EXTRA = {
    # Tikfouten in de merktekens: de reeks loopt ervoor en erna gewoon door.
    ('GEN', 32, 32): [('', (32, 33))],   # bron: 31:33
    ('EXOD', 8, 32): [('', (8, 28))],    # bron: 8:27, voor de tweede keer
    ('JOB', 41, 9): [('', (41, 1))],     # bron: 40:1, tussen 40:32 en 41:2
    # Het merkteken bij 5,21 is 5:18, dus de vier korte geboden zijn samen 5,17.
    ('DEUT', 5, 18): [('', (5, 17))],
    ('DEUT', 5, 19): [('', (5, 17))],
    ('DEUT', 5, 20): [('', (5, 17))],
    # De bron zwijgt, de Duitse telling wijkt toch af (bronnen: zie README).
    ('NUM', 26, 1): [('', (25, 19)), ('sprach', (26, 1))],
    ('2SAM', 18, 33): [('', (19, 1))],
    ('1CHR', 12, 4): [('', (12, 4)), ('Jeremia', (12, 5))],
    ('HOS', 11, 12): [('', (12, 1))],
    ('PS', 13, 6): [('', (13, 6))],      # na het opschrift zijn 13,5 en 13,6 samen 13,6
    ('2COR', 13, 13): [('', (13, 12))],
    ('3JOHN', 1, 14): [('', (1, 14)), ('Friede', (1, 15))],
    ('REV', 13, 1): [('', (12, 18)), ('und sah', (13, 1))],
}

# De enige plaatsen waar twee verzen van de bron een Duits vers worden: nummer -> aantal stukken.
SAMEN = {
    ('DEUT', 5, 17): 4, ('ISA', 64, 1): 2, ('PS', 13, 6): 2,
    ('ACTS', 19, 40): 2, ('2COR', 13, 12): 2,
}

# Het opschrift loopt tot de eerste punt, behalve hier: tot de zoveelste keer dit teken.
TITEL_EINDE = {18: (':', 1), 88: ('.', 2)}
# Bij opschriften van twee verzen: de zoveelste puntkomma scheidt vers 1 en 2.
TITEL_MIDDEN = {51: 1, 52: 1, 54: 1, 60: 2}

M = 'Merktekens in de bron: '
Z = 'Bron zwijgt, Duitse telling: '
S = 'Eigenheid van de Statenvertaling: '
# (boek, hoofdstuk) -> (verzen Duits, verzen Statenvertaling, reden).
AFWIJKING = {
    ('GEN', 31): (54, 55, M + '31,55 (Engels) is 32,1'),
    ('GEN', 32): (33, 32, M + 'begint met 31,55 (Engels)'),
    ('EXOD', 5): (23, 24, S + '6,1 staat daar als 5,24'),
    ('EXOD', 6): (30, 29, S + '6,1 staat daar als 5,24'),
    ('EXOD', 7): (29, 25, M + 'loopt door tot 7,29, 8,1-4 (Engels)'),
    ('EXOD', 8): (28, 32, M + 'begint bij 8,5 (Engels)'),
    ('EXOD', 21): (37, 36, M + '22,1 (Engels) is 21,37'),
    ('EXOD', 22): (30, 31, M + '22,1 (Engels) is 21,37'),
    ('LEV', 5): (26, 19, M + '6,1-7 (Engels) is 5,20-26'),
    ('LEV', 6): (23, 30, M + '6,1-7 (Engels) is 5,20-26'),
    ('NUM', 16): (35, 50, M + '16,36-50 (Engels) is 17,1-15'),
    ('NUM', 17): (28, 13, M + '16,36-50 (Engels) is 17,1-15'),
    ('NUM', 25): (19, 18, Z + 'de eerste woorden van 26,1 zijn 25,19'),
    ('NUM', 29): (39, 40, M + '29,40 (Engels) is 30,1'),
    ('NUM', 30): (17, 16, M + '29,40 (Engels) is 30,1'),
    ('DEUT', 5): (30, 33, M + 'de geboden 5,17-20 zijn samen 5,17, want 5,21 (Engels) is 5,18'),
    ('DEUT', 12): (31, 32, M + '12,32 (Engels) is 13,1'),
    ('DEUT', 13): (19, 18, M + '12,32 (Engels) is 13,1'),
    ('DEUT', 22): (29, 30, M + '22,30 (Engels) is 23,1'),
    ('DEUT', 23): (26, 25, M + '22,30 (Engels) is 23,1'),
    ('DEUT', 28): (69, 68, M + '29,1 (Engels) is 28,69'),
    ('DEUT', 29): (28, 29, M + '29,1 (Engels) is 28,69'),
    ('1SAM', 20): (42, 43, M + 'de laatste zin van 20,42 is 21,1, in de SV 20,43'),
    ('1SAM', 21): (16, 15, M + 'de laatste zin van 20,42 is 21,1'),
    ('2SAM', 18): (32, 33, Z + '18,33 (Engels) is 19,1'),
    ('2SAM', 19): (44, 43, Z + '18,33 (Engels) is 19,1'),
    ('1KGS', 4): (20, 34, M + '4,21-34 (Engels) is 5,1-14'),
    ('1KGS', 5): (32, 18, M + '4,21-34 (Engels) is 5,1-14'),
    ('2KGS', 11): (20, 21, M + '11,21 (Engels) is 12,1'),
    ('2KGS', 12): (22, 21, M + '11,21 (Engels) is 12,1'),
    ('1CHR', 5): (41, 26, M + '6,1-15 (Engels) is 5,27-41'),
    ('1CHR', 6): (66, 81, M + '6,1-15 (Engels) is 5,27-41'),
    ('1CHR', 12): (41, 40, Z + '12,4 (Engels) is 12,4-5'),
    ('2CHR', 1): (18, 17, M + '2,1 (Engels) is 1,18'),
    ('2CHR', 2): (17, 18, M + '2,1 (Engels) is 1,18'),
    ('2CHR', 13): (23, 22, M + '14,1 (Engels) is 13,23'),
    ('2CHR', 14): (14, 15, M + '14,1 (Engels) is 13,23'),
    ('NEH', 3): (38, 32, M + '4,1-6 (Engels) is 3,33-38'),
    ('NEH', 4): (17, 23, M + '4,1-6 (Engels) is 3,33-38'),
    ('NEH', 8): (18, 19, S + 'telt 8,1 (Engels) als twee verzen'),
    ('NEH', 9): (37, 38, M + '9,38 (Engels) is 10,1'),
    ('NEH', 10): (40, 39, M + '9,38 (Engels) is 10,1'),
    ('JOB', 38): (41, 38, S + '38,39-41 staat daar als 39,1-3'),
    ('JOB', 39): (30, 38, S + 'begint bij 38,39 en loopt door tot 40,5'),
    ('JOB', 40): (32, 28, S + 'begint bij 40,6 en loopt door tot 41,1'),
    ('JOB', 41): (26, 25, S + 'begint bij 41,2'),
    ('SONG', 6): (12, 13, M + '6,13 (Engels) is 7,1'),
    ('SONG', 7): (14, 13, M + '6,13 (Engels) is 7,1'),
    ('ISA', 64): (11, 12, M + '64,1 en 64,2 (Engels, merkteken "[1b]") zijn samen 64,1'),
    ('JER', 8): (23, 22, M + '9,1 (Engels) is 8,23'),
    ('JER', 9): (25, 26, M + '9,1 (Engels) is 8,23'),
    ('EZEK', 20): (44, 49, M + '20,45-49 (Engels) is 21,1-5'),
    ('EZEK', 21): (37, 32, M + '20,45-49 (Engels) is 21,1-5'),
    ('DAN', 3): (33, 30, M + '4,1-3 (Engels) is 3,31-33'),
    ('DAN', 4): (34, 37, M + '4,1-3 (Engels) is 3,31-33'),
    ('HOS', 1): (9, 12, M + '1,10-11 (Engels) is 2,1-2'),
    ('HOS', 2): (25, 22, M + '1,10-11 (Engels) is 2,1-2'),
    ('JOEL', 2): (27, 32, M + '2,28-32 (Engels) is 3,1-5'),
    ('JOEL', 3): (5, 21, M + '2,28-32 (Engels) is 3,1-5'),
    ('JOEL', 4): (21, 0, M + '3,1-21 (Engels) is hoofdstuk 4'),
    ('JONAH', 1): (16, 17, M + '1,17 (Engels) is 2,1'),
    ('JONAH', 2): (11, 10, M + '1,17 (Engels) is 2,1'),
    ('NAH', 1): (14, 15, M + '1,15 (Engels) is 2,1'),
    ('NAH', 2): (14, 13, M + '1,15 (Engels) is 2,1'),
    ('ZECH', 1): (17, 21, M + '1,18-21 (Engels) is 2,1-4'),
    ('ZECH', 2): (17, 13, M + '1,18-21 (Engels) is 2,1-4'),
    ('MAL', 3): (24, 18, M + '4,1-6 (Engels) is 3,19-24'),
    ('MAL', 4): (0, 6, M + 'bestaat niet, 4,1-6 (Engels) is 3,19-24'),
    ('JOHN', 1): (51, 52, S + 'telt 1,38 als twee verzen'),
    ('ROM', 7): (25, 26, S + 'telt 7,25 als twee verzen'),
}

# Duits nummer -> zelfde vers in de (Engelse) telling van de bron, met een woord dat erin staat.
STEEKPROEF = [
    ('GEN', 31, 54, 31, 54, 'Jakob'), ('GEN', 32, 1, 31, 55, 'Laban'), ('GEN', 32, 2, 32, 1, 'Engel'),
    ('GEN', 32, 29, 32, 28, 'Israel'), ('GEN', 32, 33, 32, 32, 'Spannader'),
    ('EXOD', 7, 26, 8, 1, 'Pharao'), ('EXOD', 7, 29, 8, 4, 'Frösche'), ('EXOD', 8, 1, 8, 5, 'Aaron'),
    ('EXOD', 8, 28, 8, 32, 'verhärtete'), ('EXOD', 21, 37, 22, 1, 'Ochsen'), ('EXOD', 22, 1, 22, 2, 'Dieb'),
    ('EXOD', 22, 30, 22, 31, 'Fleisch'),
    ('LEV', 5, 20, 6, 1, 'Mose'), ('LEV', 5, 26, 6, 7, 'versöhnen'), ('LEV', 6, 1, 6, 8, 'Mose'),
    ('LEV', 6, 23, 6, 30, 'verbrennen'),
    ('NUM', 17, 1, 16, 36, 'Mose'), ('NUM', 17, 16, 17, 1, 'Mose'), ('NUM', 17, 23, 17, 8, 'Mandeln'),
    ('NUM', 30, 1, 29, 40, 'Mose'), ('NUM', 30, 2, 30, 1, 'Stämme'), ('NUM', 30, 17, 30, 16, 'Satzungen'),
    ('DEUT', 5, 18, 5, 21, 'gelüsten'), ('DEUT', 6, 4, 6, 4, 'Höre'),
    ('DEUT', 13, 1, 12, 32, 'gebiete'), ('DEUT', 13, 2, 13, 1, 'Prophet'), ('DEUT', 13, 19, 13, 18, 'Stimme'),
    ('DEUT', 23, 1, 22, 30, 'Vaters'), ('DEUT', 23, 2, 23, 1, 'Gemeinde'), ('DEUT', 28, 69, 29, 1, 'Bundes'),
    ('DEUT', 29, 1, 29, 2, 'Mose'), ('DEUT', 29, 28, 29, 29, 'Geheimnis'),
    ('1SAM', 21, 2, 21, 1, 'Nobe'), ('1SAM', 21, 16, 21, 15, 'Unsinnigen'), ('1SAM', 24, 1, 23, 29, 'Engedi'),
    ('1SAM', 24, 2, 24, 1, 'Philistern'), ('1SAM', 24, 23, 24, 22, 'Saul'),
    ('2SAM', 19, 1, 18, 33, 'Absalom'), ('2SAM', 19, 2, 19, 1, 'Joab'), ('2SAM', 19, 44, 19, 43, 'Israel'),
    ('1KGS', 5, 1, 4, 21, 'Salomo'), ('1KGS', 5, 15, 5, 1, 'Hiram'), ('1KGS', 5, 32, 5, 18, 'Bauleute'),
    ('1KGS', 22, 54, 22, 53, 'Baal'),
    ('2KGS', 12, 1, 11, 21, 'Joas'), ('2KGS', 12, 2, 12, 1, 'Zibja'), ('2KGS', 12, 22, 12, 21, 'Amazja'),
    ('1CHR', 5, 27, 6, 1, 'Levis'), ('1CHR', 5, 41, 6, 15, 'Jozadak'), ('1CHR', 6, 1, 6, 16, 'Levis'),
    ('1CHR', 6, 66, 6, 81, 'Hesbon'), ('1CHR', 12, 6, 12, 5, 'Eleusai'), ('1CHR', 12, 41, 12, 40, 'Freude'),
    ('2CHR', 1, 18, 2, 1, 'Salomo'), ('2CHR', 2, 1, 2, 2, 'siebzigtausend'), ('2CHR', 13, 23, 14, 1, 'Abia'),
    ('2CHR', 14, 1, 14, 2, 'Asa'),
    ('NEH', 3, 33, 4, 1, 'Saneballat'), ('NEH', 4, 1, 4, 7, 'Saneballat'), ('NEH', 10, 1, 9, 38, 'Bund'),
    ('NEH', 10, 2, 10, 1, 'Nehemia'), ('NEH', 10, 40, 10, 39, 'Haus unsres'),
    ('JOB', 38, 41, 38, 41, 'Raben'), ('JOB', 39, 1, 39, 1, 'Gemsen'), ('JOB', 40, 1, 40, 1, 'Hiob'),
    ('JOB', 40, 25, 41, 1, 'Leviathan'), ('JOB', 41, 1, 41, 9, 'Hoffnung'), ('JOB', 41, 26, 41, 34, 'König'),
    ('PS', 23, 1, 23, 1, 'Hirte'), ('PS', 51, 4, 51, 2, 'Wasche'), ('PS', 51, 12, 51, 10, 'Herz'),
    ('PS', 42, 3, 42, 2, 'dürstet'), ('PS', 46, 11, 46, 10, 'stille'),
    ('ECCL', 4, 17, 5, 1, 'Fuß'), ('ECCL', 5, 1, 5, 2, 'Munde'), ('ECCL', 5, 19, 5, 20, 'Leben'),
    ('SONG', 7, 1, 6, 13, 'Sulamith'), ('SONG', 7, 2, 7, 1, 'Gang'), ('SONG', 7, 14, 7, 13, 'Lilien'),
    ('ISA', 8, 23, 9, 1, 'Sebulon'), ('ISA', 9, 1, 9, 2, 'Licht'), ('ISA', 9, 5, 9, 6, 'Kind'),
    ('ISA', 63, 19, 63, 19, 'Namen'), ('ISA', 64, 2, 64, 3, 'Wunder'), ('ISA', 64, 11, 64, 12, 'schweigen'),
    ('JER', 8, 23, 9, 1, 'Tränenquellen'), ('JER', 9, 1, 9, 2, 'Wüste'), ('JER', 9, 22, 9, 23, 'Weiser'),
    ('EZEK', 21, 1, 20, 45, 'HERRN'), ('EZEK', 21, 6, 21, 1, 'HERRN'), ('EZEK', 21, 37, 21, 32, 'Feuer'),
    ('DAN', 3, 31, 4, 1, 'Nebukadnezar'), ('DAN', 4, 1, 4, 4, 'Nebukadnezar'), ('DAN', 4, 34, 4, 37, 'Nebukadnezar'),
    ('DAN', 6, 1, 5, 31, 'Darius'), ('DAN', 6, 2, 6, 1, 'Darius'), ('DAN', 6, 29, 6, 28, 'Daniel'),
    ('HOS', 2, 1, 1, 10, 'Meer'), ('HOS', 2, 3, 2, 1, 'Brüdern'), ('HOS', 2, 25, 2, 23, 'Volk'),
    ('HOS', 12, 1, 11, 12, 'Ephraim'), ('HOS', 12, 2, 12, 1, 'Ostwind'), ('HOS', 12, 15, 12, 14, 'Ephraim'),
    ('HOS', 14, 1, 13, 16, 'Samaria'), ('HOS', 14, 2, 14, 1, 'Israel'), ('HOS', 14, 10, 14, 9, 'weise'),
    ('JOEL', 3, 1, 2, 28, 'Geist'), ('JOEL', 3, 5, 2, 32, 'anrufen'), ('JOEL', 4, 1, 3, 1, 'Gefängnis'),
    ('JOEL', 4, 21, 3, 21, 'Zion'),
    ('JONAH', 2, 1, 1, 17, 'Fisch'), ('JONAH', 2, 2, 2, 1, 'betete'), ('JONAH', 2, 11, 2, 10, 'Fisch'),
    ('MIC', 4, 14, 5, 1, 'Kriegerin'), ('MIC', 5, 1, 5, 2, 'Bethlehem'), ('MIC', 5, 14, 5, 15, 'Rache'),
    ('NAH', 2, 1, 1, 15, 'Boten'), ('NAH', 2, 2, 2, 1, 'Zerstreuer'), ('NAH', 2, 14, 2, 13, 'Zebaoth'),
    ('ZECH', 2, 1, 1, 18, 'Hörner'), ('ZECH', 2, 5, 2, 1, 'Meßschnur'), ('ZECH', 2, 17, 2, 13, 'Fleisch'),
    ('MAL', 3, 1, 3, 1, 'Engel'), ('MAL', 3, 19, 4, 1, 'Ofen'), ('MAL', 3, 23, 4, 5, 'Elia'),
    ('MAL', 3, 24, 4, 6, 'Väter'), ('JOHN', 3, 16, 3, 16, 'Welt'), ('ROM', 7, 25, 7, 25, 'Gemüte'),
    ('2COR', 13, 13, 13, 14, 'Gnade'),
]

# Aangevraagde plaatsen waar maar een deel van een bronvers staat: (Duits nummer, begin, einde).
DEELS = [
    ('PS', 51, 1, 'Ein Psalm', 'vorzusingen;'), ('PS', 51, 2, 'da der Prophet', 'eingegangen.'),
    ('PS', 51, 3, 'Gott, sei mir gnädig', 'Barmherzigkeit.'), ('PS', 3, 1, 'Ein Psalm', 'Absalom.'),
    ('PS', 18, 1, 'Ein Psalm', 'sprach:'), ('PS', 18, 2, 'Herzlich lieb', 'Stärke!'),
    ('PS', 88, 1, 'Ein Psalmlied', 'Esrahiten.'), ('PS', 88, 2, 'HERR, Gott', 'dir.'),
    ('PS', 60, 1, 'Ein gülden', 'lehren;'), ('PS', 60, 2, 'da er', 'zwölftausend.'),
    ('1SAM', 20, 42, 'Und Jonathan sprach', 'ewiglich.'), ('1SAM', 21, 1, 'Und Jonathan machte', 'Stadt.'),
    ('1KGS', 22, 43, 'Und er wandelte', 'wohl gefiel.'), ('1CHR', 12, 5, 'Jeremia', 'Gederathither,'),
    ('NUM', 25, 19, 'Und es geschah', 'Plage'), ('REV', 12, 18, 'Und ich trat', 'Meeres'),
    ('3JOHN', 1, 15, 'Friede', 'Namen.'),
]

MERK = re.compile(r'\[(?:(\d+):(\d+)|1b)\]')

K = 'https://www.bibelkommentare.de/bibel/luther1912/export/'
# Alleen verbeteringen waarvan een andere weergave van Luther 1912 de nieuwe lezing letterlijk heeft.
# (boek, hoofdstuk, vers in Duitse telling, oud, nieuw, bron)
VERBETERINGEN = [
    ('JOSH', 13, 30, 'nämlich Städte', 'nämlich sechzig Städte', 'https://gratis.bible/de/luth1912/josh/13/'),
    ('JUDG', 11, 25, 'gerechtet 518heeft oder', 'gerechtet oder', 'https://gratis.bible/de/luth1912/judg/11/'),
    ('RUTH', 1, 14, 'Opra', 'Orpa', K + 'ruth/1'),
    ('1SAM', 7, 11, 'Beht-Kar', 'Beth-Kar', K + '1-samuel/7'),
    ('MARK', 1, 13, 'Wüste Tage', 'Wüste vierzig Tage', K + 'markus/1'),
    ('JOHN', 2, 20, 'in 46 Jahren', 'in sechsundvierzig Jahren', K + 'johannes/2'),
]


def boekcodes(pad):
    """De 66 codes uit bookCanon.ts, in bijbelvolgorde."""
    blok = pad.read_text().split('const BOOK_CODES', 1)[1].split('};', 1)[0]
    codes = list(dict.fromkeys(re.findall(r":\s*'([0-9A-Z]+)'", blok)))
    assert len(codes) == 66 and codes[0] == 'GEN' and codes[-1] == 'REV', codes
    return codes


def opschriften(pad):
    """Psalm -> aantal verzen dat het opschrift telt."""
    tekst = pad.read_text()
    uit = {}
    for naam, n in (('TITLE_ONE', 1), ('TITLE_TWO', 2)):
        rij = re.search(rf'const {naam} = new Set\(\[(.*?)\]\)', tekst, re.S).group(1)
        uit.update({int(x): n for x in re.findall(r'\d+', rij)})
    return uit


def na_teken(tekst, teken, keer):
    """Plaats direct na de zoveelste keer dat `teken` gevolgd door een spatie voorkomt."""
    plekken = [m.end() for m in re.finditer(re.escape(teken) + r'(?=\s)', tekst)]
    return plekken[keer - 1]


def stukken(code, c, v, tekst, titels):
    """Een bronvers als [(Duits nummer, 'zelfde' of None, tekst)]."""
    schoon = MERK.sub('', tekst)
    if code == 'PS' and v == 1 and c in titels:
        eind = na_teken(schoon, *TITEL_EINDE.get(c, ('.', 1)))
        knip = [eind]
        if titels[c] == 2:
            knip.insert(0, na_teken(schoon[:eind], ';', TITEL_MIDDEN[c]))
        grenzen = [0, *knip, len(schoon)]
        return [((c, i + 1), schoon[a:b]) for i, (a, b) in enumerate(zip(grenzen, grenzen[1:]))]
    if (code, c, v) in EXTRA:
        rij = EXTRA[code, c, v]
        plek = []
        for woord, _ in rij:
            assert not woord or schoon.count(woord) == 1, (code, c, v, woord)
            plek.append(schoon.index(woord) if woord else 0)
        plek.append(len(schoon))
        return [(nr, schoon[a:b]) for (_, nr), a, b in zip(rij, plek, plek[1:])]
    uit, nr, begin = [], None, 0
    for m in MERK.finditer(tekst):
        if tekst[begin:m.start()].strip():
            uit.append((nr, tekst[begin:m.start()]))
        nr, begin = ((int(m[1]), int(m[2])) if m[1] else 'zelfde'), m.end()
    uit.append((nr, tekst[begin:]))
    return uit


def hernummer(code, hoofdstukken, titels):
    """Lijst van (hoofdstuk, vers, tekst, bronvers) in de Duitse telling."""
    uit, vorig, verschoven = [], None, False
    for c, hs in hoofdstukken.items():
        c = int(c)
        for v, tekst in hs['verses'].items():
            v = int(v)
            for nr, deel in stukken(code, c, v, tekst, titels):
                if nr == 'zelfde':
                    nr, verschoven = vorig, True
                elif nr:
                    verschoven = True
                elif verschoven and vorig[0] == c:
                    nr = (c, vorig[1] + 1)
                elif verschoven and vorig_bron == c:
                    nr = (c, 1)
                else:
                    nr, verschoven = (c, v), False
                uit.append((*nr, ' '.join(deel.split()), (c, v)))
                vorig, vorig_bron = nr, c
    return uit


def main():
    ap = argparse.ArgumentParser(description='Luther 1912 in de Duitse verstelling')
    ap.add_argument('--bron', type=Path, default=Path('/home/claude/bijbelapi-data/data/luth1912.json'))
    ap.add_argument('--sv', type=Path, default=REPO / 'public/data/bibles/statenvertaling.json')
    ap.add_argument('--uit', type=Path, default=Path('/home/claude/w/luther/luther1912.json'))
    a = ap.parse_args()

    codes = boekcodes(REPO / 'lib/bookCanon.ts')
    titels = opschriften(REPO / 'lib/leerpad/verseNumbering.ts')
    bron = {code: b['chapters'] for code, b in zip(codes, json.loads(a.bron.read_text())['books'].values(), strict=True)}

    boeken, samen, fout = {}, {}, {1: [], 2: [], 3: [], 4: []}
    for code, hoofdstukken in bron.items():
        boek = boeken[code] = {}
        vorig = (1, 0)
        for c, v, tekst, _ in hernummer(code, hoofdstukken, titels):
            if (c, v) == vorig:
                samen[code, c, v] = samen.get((code, c, v), 1) + 1
                boek[str(c)][str(v)] += ' ' + tekst
            else:
                # Controle 2: elk nummer volgt op het vorige, of begint een nieuw hoofdstuk.
                if (c, v) not in ((vorig[0], vorig[1] + 1), (vorig[0] + 1, 1)):
                    fout[2].append(f'{code} {c},{v} na {vorig[0]},{vorig[1]}')
                boek.setdefault(str(c), {})[str(v)] = tekst
            if not tekst:
                fout[2].append(f'{code} {c},{v} is leeg')
            vorig = (c, v)
    if samen != SAMEN:
        fout[2].append(f'samengevoegd {samen}, verwacht {SAMEN}')

    for code, c, v, oud, nieuw, _ in VERBETERINGEN:
        t = boeken[code][str(c)][str(v)]
        if t.count(oud) != 1:
            fout[1].append(f'{code} {c},{v}: "{oud}" staat er {t.count(oud)} keer')
        boeken[code][str(c)][str(v)] = t.replace(oud, nieuw)

    # Controle 1: niets weg, niets dubbel, geen resten van merktekens.
    # Vergeleken met de bron nadat de verbeteringen uit de tabel zijn teruggedraaid.
    def plat(teksten):
        return re.sub(r'\s+', '', ''.join(teksten))
    for code, hoofdstukken in bron.items():
        was = plat(MERK.sub('', t) for hs in hoofdstukken.values() for t in hs['verses'].values())
        terug = {c: dict(vs) for c, vs in boeken[code].items()}
        for b, c, v, oud, nieuw, _ in VERBETERINGEN:
            if b == code:
                terug[str(c)][str(v)] = terug[str(c)][str(v)].replace(nieuw, oud)
        nu = plat(t for hs in terug.values() for t in hs.values())
        rest = plat(t for hs in boeken[code].values() for t in hs.values())
        if was != nu:
            fout[1].append(f'{code}: tekst verschilt van de bron')
        if re.search(r'[\[\]\d]', rest):
            fout[1].append(f'{code}: rest van een merkteken')

    # Controle 3: aantallen naast de Statenvertaling (lege opvulverzen tellen daar niet mee).
    sv = {}
    for x in json.loads(a.sv.read_text())['verses']:
        if x['text'].strip():
            k = (codes[int(x['book']) - 1], int(x['chapter']))
            sv[k] = sv.get(k, 0) + 1
    de = {(code, int(c)): len(vs) for code, b in boeken.items() for c, vs in b.items()}
    anders = {k: (de.get(k, 0), sv.get(k, 0)) for k in {*de, *sv} if de.get(k, 0) != sv.get(k, 0)}
    for k in sorted({*anders, *AFWIJKING}):
        if anders.get(k) != AFWIJKING.get(k, ())[:2]:
            fout[3].append(f'{k}: Duits/SV {anders.get(k, "gelijk")}, in de lijst {AFWIJKING.get(k)}')

    # Controle 4: bekende verwijzingen.
    def vers(code, c, v):
        return boeken[code].get(str(c), {}).get(str(v), '')
    for code, c, v, bc, bv, woord in STEEKPROEF:
        moet = ' '.join(MERK.sub('', bron[code][str(bc)]['verses'][str(bv)]).split())
        for b, vc, vv, oud, nieuw, _ in VERBETERINGEN:
            if (b, vc, vv) == (code, c, v):
                moet = moet.replace(oud, nieuw)
        if vers(code, c, v) != moet or woord not in moet:
            fout[4].append(f'{code} {c},{v} is niet {bc}:{bv} van de bron met "{woord}": {vers(code, c, v)[:60]}')
    for code, c, v, begin, eind in DEELS:
        t = vers(code, c, v)
        if not (t.startswith(begin) and t.endswith(eind)):
            fout[4].append(f'{code} {c},{v}: {t[:80]}')

    verzen = sum(de.values())
    for nr, tekst in {
        1: f'tekst per boek gelijk aan de bron op {len(VERBETERINGEN)} verbeteringen na ({len(boeken)} boeken)',
        2: f'geen gaten of dubbele nummers ({len(de)} hoofdstukken, {verzen} verzen, {len(SAMEN)} samengevoegde plaatsen)',
        3: f'aantallen naast de Statenvertaling ({len(AFWIJKING)} verklaarde afwijkingen)',
        4: f'steekproef ({len(STEEKPROEF) + len(DEELS)} verwijzingen)',
    }.items():
        print(f'{"FOUT " if fout[nr] else "groen"} {nr}. {tekst}')
        for regel in fout[nr]:
            print('      ', regel)
    if any(fout.values()):
        print('Niets geschreven.')
        return 1

    a.uit.parent.mkdir(parents=True, exist_ok=True)
    a.uit.write_text(json.dumps({
        'metadata': {
            'id': 'luther1912', 'name': 'Lutherbibel 1912', 'language': 'de', 'year': 1912,
            'license': 'Public Domain', 'versification': 'german',
            'chapters': len(de), 'verses': verzen,
        },
        'books': boeken,
    }, ensure_ascii=False, indent=1) + '\n')
    print('Geschreven:', a.uit)
    return 0


if __name__ == '__main__':
    sys.exit(main())
