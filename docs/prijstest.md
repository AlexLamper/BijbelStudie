# Prijstest Pro (`bs-prijs-1`)

Levert een duidelijk lagere prijs meer op? Twee groepen (`lib/priceTest.ts`):

| Groep      | Website (Stripe)   | App (stores)       |
|------------|--------------------|--------------------|
| `controle` | €9,99 / €89,99     | €12,99 / €99,99    |
| `lager`    | €7,99 / €69,99     | €9,99 / €79,99     |

~20% lager in plaats van 5-10%: zo'n klein verschil is met de huidige
aantallen lezers niet van toeval te onderscheiden.

## Hoe het werkt

- Wie voor het eerst prijzen ziet (`/api/pricing`), komt willekeurig in een
  groep en houdt die: op het account (`User.priceTests`) en voor gasten in de
  cookie `bs_prijs`. Bij registreren neemt het account de groep over.
- Website en app gebruiken dezelfde groep (`GET /api/v1/price-test`).
- `/api/checkout` kiest de Stripe-prijs op de server, nooit uit de request.
- `/api/analytics` en `/api/v1/analytics` zetten `arm` + `price_test` op
  pricing_viewed, plan_selected, checkout_started, checkout_completed, ...
  Resultaat: **/beheer/prijstest**.
- Overstappen maand -> jaar blijft in de eigen groep. Bestaande abonnees
  houden altijd hun prijs.

## Aanzetten - website

Alleen `PRICE_TEST=on` in Vercel (Production). De Stripe-prijzen van `lager`
maakt de site zelf aan bij het eerste gebruik (lib/priceTestStripe.ts): op het
product van de prijs van vandaag, vaste lookup key
(`bijbelstudie_pro_monthly_lager`, `bijbelstudie_pro_annual_lager`). Een
`STRIPE_PRICE_ID_LAGER` / `STRIPE_ANNUAL_PRICE_ID_LAGER` in de omgeving gaat
altijd voor.

## Aanzetten - app

1. App Store Connect / Play Console: `bijbelstudie_pro_monthly_lager` (€9,99)
   en `bijbelstudie_pro_yearly_lager` (€79,99) in dezelfde abonnementsgroep.
2. RevenueCat: offering `prijs_lager` met `$rc_monthly` en `$rc_annual`, aan
   entitlement `pro`. De huidige offering blijft current (controle).
3. Vercel: `PRICE_TEST_APP=on`.

## Beslissen

Op **jaarwaarde per bezoeker**, niet op conversie. Wacht tot beide groepen
genoeg bezoekers hebben (de pagina rekent het uit).

- Winnaar: `PRICE_TEST_WINNER=lager` (of `controle`).
- Verdeling: `PRICE_TEST_WEIGHTS=1,1`.
- Uit: `PRICE_TEST` weghalen.

De homepage en de structured data tonen de huidige prijs (€9,99); de
prijzenpagina, de Pro-popup, de upgradekaart en de instellingen tonen die van
de groep.
