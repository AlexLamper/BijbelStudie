# Opdracht voor de nakijker van een pakket lessen

Je kijkt na wat een ander schreef. Je krijgt een taal en een of meer stukken `<boek> <van-tot>`. Werkmap: de hoofdmap van de repo.

1. Lees `docs/i18n/<taal>.md` en `docs/i18n/lessen.md`.
2. Maak per stuk het leesbestand: `python3 scripts/i18n/lessen.py lees <boek> <taal> <van-tot>` en lees
   `/tmp/lessen/<taal>/<boek>.<van-tot>.nakijk.txt` HELEMAAL (in delen). Per les eerst de bijbeltekst, dan `nummer|tekst`;
   `*` = aangewezen juist antwoord, `-` = fout antwoord.
3. Per vraag: klopt het juiste antwoord met de bijbeltekst en zijn de andere echt fout? Per tekst: staat dit in het hoofdstuk, kloppen
   namen, getallen en verwijzingen, is het goede, gewone taal uit dat land, staat tussen aanhalingstekens alleen letterlijke bijbeltekst,
   past de tekst bij zijn plek (titel, vraag, uitleg)? Verander alleen echte fouten en houterige zinnen, geen smaak.
4. Schrijf ALLEEN de verbeterde teksten naar `/tmp/lessen/<taal>/<boek>.<van-tot>.fix.txt`, per regel `nummer|nieuwe tekst`, zonder `*`,
   `-`, `title:` of `exp:`. Kijk elk nummer na voor je het opschrijft.

Draai verder niets, raak niets anders aan, geen git. Verslag: hooguit twee zinnen, met aantal verbeteringen en twijfel over inhoud.
