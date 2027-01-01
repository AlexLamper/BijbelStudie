# Nulmeting

Bewijst dat de Nederlandse site en app gelijk blijven terwijl de code geschikt wordt voor meer talen.
Vastgelegd op 1 januari 2027, commit 3baee5fd.

| Bestand | Inhoud |
|---|---|
| `baseline.json.gz` | 1.306 openbare pagina's: status, doorverwijzing, titel, beschrijving, canonical, robots, hreflang, koppen, links, structured data |
| `api-baseline.json.gz` | 170 antwoorden van de API die de app leest: 11 bijbels, 5 commentaren, grondtekst, kruisverwijzingen, studies. Alleen vingerafdrukken, geen tekst |

## Voor elke samenvoeging naar main

```
npm run nulmeting -- /tmp/na.json.gz --base https://<preview>.vercel.app
npm run nulmeting:vergelijk -- scripts/nulmeting/baseline.json.gz /tmp/na.json.gz

npm run nulmeting:api -- /tmp/api.json.gz --base https://<preview>.vercel.app
npm run nulmeting:vergelijk -- scripts/nulmeting/api-baseline.json.gz /tmp/api.json.gz
```

Regel: 0 verschillen, of niet samenvoegen. Is een verschil bedoeld (bijvoorbeeld nieuwe tekst door een andere
sessie), leg dan eerst op `main` een nieuwe nulmeting vast en vergelijk daarna opnieuw.

Verschillen in alleen de lopende tekst tellen niet mee, omdat sommige pagina's per dag wisselen. Met `--tekst`
tellen ze wel mee; twee metingen vlak na elkaar horen ook dan 0 te geven.

## Wat dit niet controleert

- Schermen achter de inlog, behalve met `lokaal/bewijs.sh` (19 schermen, leeg testaccount).
- De app zelf. De tests daarvan staan alleen op de computer van Alex, niet op GitHub.
- Betalingen en e-mails.

## Alles in een keer, lokaal en gratis

`scripts/nulmeting/lokaal/bewijs.sh` bouwt `main` en deze tak, zet een wegwerpdatabase neer en vergelijkt de openbare
pagina's, de API en 19 schermen achter de inlog. Er is geen Vercel-preview voor nodig. Met `--taal de` bouwt hij een taal
en laat die draaien op poort 3103.
