# Opdracht voor de schrijver van een pakket lessen

Je krijgt een taal en een of meer stukken `<boek> <van-tot>`. Werkmap: de hoofdmap van de repo.

1. Lees `docs/i18n/<taal>.md` en "Zo schrijf je" in `docs/i18n/lessen.md`.
2. Lees per stuk HELEMAAL `/tmp/lessen/<taal>/<boek>.<van-tot>.lees.txt` (in delen met offset en limit). Per les staat eerst de
   bijbeltekst van die taal, dan genummerde Nederlandse teksten: `nummer|tekst`. `*` na de streep = juist antwoord, `-` = fout antwoord.
3. Schrijf `/tmp/lessen/<taal>/<boek>.<van-tot>.txt`: voor ELK nummer precies een regel `nummer|tekst in de taal`, zelfde volgorde,
   zonder `*` of `-`, zonder lege regels of iets anders. Schrijf in delen (eerste deel met Write, daarna `cat >> bestand <<'EOF'`).
   Werk les voor les en kijk steeds naar het nummer in het leesbestand; een verschoven nummer maakt de hele les stuk.
4. Draai `python3 scripts/i18n/lessen.py voeg <boek> <taal> <van-tot>` en `python3 scripts/i18n/lessen.py keur <boek> <taal>`. Is een boek over
   meer pakketten verdeeld, dan zijn "ONTBREEKT"-regels van andere hoofdstukken geen fout van jou.
5. Verbeter fouten met een klein bestand `<boek>.<van-tot>-b.txt` (alleen de verbeterde regels), dan weer voeg (met jouw `<van-tot>`) en keur, tot jouw
   hoofdstukken 0 fouten geven. Kijk elk aandachtspunt na (citaten moeten letterlijk in de bijbeltekst staan).

Raak niets anders aan, geen git, geen `bouw`, geen eigen agents. Verslag: hooguit twee zinnen.
