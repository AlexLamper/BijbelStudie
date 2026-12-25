import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "../../lib/pageMetadata";
import { PublicFrame } from "../../components/content/PublicFrame";
import CookieSettingsButton from "../../components/ui/CookieSettingsButton";

/**
 * Privacy policy for the website and the app (the app links here via
 * `privacyPolicyUrl`). Every statement is taken from the code, not assumed:
 * keep it in step with
 *  - lib/accountPurge.ts and /account-verwijderen (what deletion removes),
 *  - lib/dataRetention.ts and the TTL indexes in models/ (every bewaartermijn),
 *  - lib/analyticsSchema.ts (what the statistics can contain),
 *  - the SDKs in the app's pubspec.yaml and the providers in lib/ (ontvangers).
 * A new processor, data field or retention period means a change here and a new
 * "laatst bijgewerkt" date.
 */
export const metadata: Metadata = generatePageMetadata("privacyPolicy");

/** Prerendered: the text is the same for everyone. See app/bijbelstudie/[slug]/page.tsx. */
export const dynamic = "force-static";

const LAST_UPDATED = "25 december 2026";
const SUPPORT_EMAIL = "info@bijbelstudie.io";

type Item = { title: string; body: string };

const DATA: Item[] = [
  {
    title: "Account",
    body: "Je naam, e-mailadres en wachtwoord. Het wachtwoord slaan we alleen versleuteld op (als bcrypt-hash), nooit leesbaar. Log je in met Google of Apple, dan ontvangen we van hen een account-ID, je naam en je e-mailadres; bij Apple kan dat een privé-relayadres zijn. Optioneel: een profielfoto en een korte bio.",
  },
  {
    title: "Profielfoto",
    body: "Een profielfoto uploaden is optioneel. Upload je er een, dan slaan we die zelf op, in onze eigen database. Andere lezers zien je profielfoto overal waar je in BijbelStudie voorkomt, zoals in zoekresultaten, vriendenlijsten en berichten. Log je in met Google en upload je zelf niets, dan gebruiken we de foto van je Google-account. Je kunt je foto altijd weghalen met Foto verwijderen; daarna zien anderen weer een standaardplaatje. Verwijder je je account, dan wissen we je foto ook.",
  },
  {
    title: "Instellingen",
    body: "Je gekozen bijbelvertaling en commentaar, leesweergave, voorleesstem, herinneringstijd en tijdzone, en je antwoorden bij de introductie, zoals hoe je het liefst studeert.",
  },
  {
    title: "Studie en lezen",
    body: "Notities, markeringen en bladwijzers; gelezen hoofdstukken, je laatst gelezen plek en leesgeschiedenis; voortgang in studies, lessen, quizzen en leesplannen.",
  },
  {
    title: "Voortgang",
    body: "Je reeks (streak), XP, niveau en badges, en eerder gemaakte keuzes voor je boom (een onderdeel dat niet meer bestaat). Alleen als je zelf een openbaar profiel aanzet, zijn je voornaam, niveau, badges en de maand waarin je lid werd zichtbaar voor iedereen met de link.",
  },
  {
    title: "Ranglijst",
    body: "Je doet automatisch mee aan de ranglijst. Andere ingelogde lezers zien daar je voornaam, de eerste letter van je achternaam, je profielfoto, je XP en of je Pro hebt. Hoe je aan Pro komt, zien ze niet. Wil je dat niet, kies dan Niet meer meedoen op de pagina Ranglijst of bij Instellingen; je staat er dan niet meer op. Heb je Vindbaar voor andere lezers uitgezet, dan sta je er alleen op als je daar zelf voor kiest.",
  },
  {
    title: "Groepen (website)",
    body: "De groepen waarvan je lid bent, je berichten en reacties, notities die je met een groep deelt en je voortgang in de groep. De andere leden van die groep zien je naam, profielfoto, berichten en voortgang.",
  },
  {
    title: "Vriendenkring",
    body: "Je vrienden, verzoeken die je stuurt en krijgt, berichten en reacties die je deelt, wie je blokkeert of meldt en je instellingen voor de kring. Je vrienden zien je naam, profielfoto, reeks en wat je met de kring deelt. Standaard is elk account vindbaar: andere ingelogde lezers kunnen je vinden door op je naam te zoeken, of door de lijst met mensen in de Vriendenkring te bekijken. Zij zien dan alleen je naam, je profielfoto en het aantal vrienden dat jullie gemeen hebben, en kunnen je een vriendschapsverzoek sturen. Je kunt dit uitzetten bij Instellingen > Vriendenkring, onder Vindbaar voor andere lezers. Staat het uit, dan vindt niemand je meer op naam, in de lijst of via contacten; via een uitnodigingslink of code kun je dan nog steeds vrienden worden. Zolang je vindbaar bent, bewaren we ook een versleutelde code (een hash) van je e-mailadres en, als je dat invult, van je telefoonnummer, zodat iemand die jou in zijn contacten heeft je kan vinden. Het nummer en adres zelf zijn voor niemand te zien.",
  },
  {
    title: "Contacten (alleen in de app)",
    body: "Als je in de app je contacten verbindt, leest de app namen, telefoonnummers en e-mailadressen uit je adresboek. Namen blijven op je telefoon en gaan nooit naar ons. Van de nummers en e-mailadressen maakt de app eerst versleutelde codes (een hash met een geheime sleutel die alleen onze server kent); alleen die codes gaan naar onze server, om te zien wie van je contacten BijbelStudie gebruikt en vindbaar is. Dit staat los van zoeken op naam: ook als je je contacten niet verbindt, kunnen andere lezers je op naam vinden zolang je vindbaar bent. Staat Melding als een contact lid wordt aan, dan bewaren we die codes, gekoppeld aan jouw account, om je te laten weten als iemand uit je contacten later lid wordt en vindbaar is (hooguit één melding per dag). Zet je die melding uit of kies je Contacten vergeten, dan gooien we de codes direct weg. Nodig je iemand uit via WhatsApp of sms, dan verstuur je dat zelf vanuit die app; wij zien dat bericht niet.",
  },
  {
    title: "AI-assistent",
    body: "Je vraag, de eerdere berichten in hetzelfde gesprek en het hoofdstuk waar je bent (boek, hoofdstuk, vertaling en de tekst daarvan). We tellen per dag hoeveel vragen je stelt, voor de daglimiet. Meld je een antwoord met AI-antwoord melden, dan bewaren we de reden, je eventuele toelichting, je vraag, het AI-antwoord, waar in de app het stond, het AI-model, het platform, de app-versie en je apptype, gekoppeld aan je account (met naam en e-mailadres).",
  },
  {
    title: "Feedback",
    body: "Je bericht, beoordeling of antwoorden op korte vragen, de pagina waar je was, je browser- of apptype en context zoals de studie of les, het platform, de app-versie en grove categorieën (bijvoorbeeld hoe lang je BijbelStudie al gebruikt). Geef je feedback zonder account, dan alleen de naam en het e-mailadres die je zelf invult.",
  },
  {
    title: "Abonnementen en aankopen",
    body: "Of je Pro hebt, via welk platform (App Store, Google Play of de website), de status, looptijd en einddatum. Bij een abonnement via de website ook je klant- en abonnementsnummer bij Stripe en, als je opzegt, de reden die je opgeeft. Je kaart- of betaalgegevens komen nooit bij ons: die verwerken Apple, Google of Stripe.",
  },
  {
    title: "Gebruiksstatistieken",
    body: "Op de website meten we dit alleen als je daarmee akkoord gaat in de cookiebanner. We meten zelf een beperkt aantal gebeurtenissen: welk soort pagina je opent (zonder hoofdstuk of zoekterm), klikken op bepaalde knoppen en de stappen rond een abonnement (prijzen bekeken, plan gekozen, aankoop gestart, voltooid of afgebroken). Een gebeurtenis bevat alleen vaste waarden, zoals het platform of de gekozen looptijd, en nooit vrije tekst of je IP-adres. Ben je ingelogd, dan is ze gekoppeld aan je account; op de website zonder account aan een willekeurig nummer in je browser. De laadsnelheid van de website meten we anoniem met Vercel Speed Insights. Ga je akkoord, dan gebruiken we op de website ook Google Analytics. Dat meet welke pagina's je bekijkt en wat je daar ongeveer doet (zoals scrollen en klikken op links naar andere websites), via welke website of zoekmachine je binnenkwam, je apparaat- en browsertype, je taal en je land of regio. Het webadres sturen we mee zonder zoekopdrachten of andere gegevens erin. Google Analytics herkent je browser aan een willekeurig nummer in een cookie; we koppelen het niet aan je account en sturen geen naam, e-mailadres of account-ID mee.",
  },
  {
    title: "Technische gegevens",
    body: "Bij elk verzoek verwerkt onze server je IP-adres, je browser- of apptype en de opgevraagde pagina; die staan kort in de serverlogs van onze hostingpartij. Je IP-adres gebruiken we ook om misbruik te beperken (een maximum aantal verzoeken per uur of dag). Bij inloggen in de app slaan we het platform (iOS of Android) op bij je inlogsessie. Bij je account bewaren we op welk platform je het hebt aangemaakt (iOS, Android of de website) en wanneer je het voor het laatst op elk platform gebruikte, zonder apparaatmodel of IP-adres.",
  },
  {
    title: "Overig",
    body: "De tekst die je op de website laat voorlezen. Je e-mailadres als je een link aanvraagt om je wachtwoord te herstellen. Wat je ons zelf per e-mail stuurt, om je vraag te beantwoorden.",
  },
];

const DEVICE_ONLY = [
  "Je inloggegevens voor de app, in de beveiligde opslag van je telefoon (Keychain of Keystore)",
  "Gedownloade hoofdstukken en commentaren, zodat je offline kunt lezen",
  "Je recente zoekopdrachten. Een zoekopdracht gaat wel naar onze server om resultaten te vinden, maar we slaan hem daar niet op",
  "Wijzigingen die nog niet zijn gesynchroniseerd",
  "Herinneringen om te lezen: die plant de app op je apparaat in. Alleen meldingen uit je vriendenkring (een verzoek, een reactie, een contact dat lid wordt) sturen we op een iPhone via de pushdienst van Apple; daarvoor bewaren we een apparaatcode van je iPhone",
  "De namen in je contacten, en welke contacten je al hebt uitgenodigd. Alleen versleutelde codes van nummers en e-mailadressen gaan naar onze server",
  "Instellingen die alleen voor dit apparaat gelden, zoals het thema, en of we je al eens vroegen de app te beoordelen",
];

// TODO: vindbaar zijn (op naam, in de lijst en via contacten) staat sinds 2 december 2026
// standaard aan, en meedoen aan de ranglijst sinds 24 december 2026, en valt daarom niet meer onder "Toestemming". Welke grondslag hier hoort
// (uitvoering van de overeenkomst of gerechtvaardigd belang) en of een profielfoto daarbij
// een eigen vermelding nodig heeft, moet een jurist bepalen; hier is niets verzonnen.
const BASES: Item[] = [
  {
    title: "Uitvoering van de overeenkomst",
    body: "Je account aanmaken en inloggen; je notities, markeringen en voortgang opslaan en tussen je apparaten synchroniseren; groepen; antwoorden van de AI-assistent; voorlezen; Pro-toegang leveren en je abonnement beheren; de e-mail om je wachtwoord te herstellen.",
  },
  {
    title: "Gerechtvaardigd belang",
    body: "Beveiliging en het beperken van misbruik (serverlogs, limieten per IP-adres, inlogsessies); een tijdelijke beveiligingskopie van een verwijderd account, zodat een onterechte verwijdering te herstellen is; BijbelStudie verbeteren met je feedback, meldingen over AI-antwoorden en de gebruiksstatistieken van de app; de laadsnelheid anoniem meten. Deze verwerkingen zijn beperkt gehouden. Je kunt er bezwaar tegen maken.",
  },
  {
    title: "Toestemming",
    body: "De gebruiksstatistieken van de website, inclusief Google Analytics, waar we in de cookiebanner toestemming voor vragen; meldingen en herinneringen op je apparaat (via de toestemming van iOS of Android), een openbaar voortgangsprofiel, contactgegevens die je vrijwillig bij feedback invult, het verbinden van je contacten in de app (en het bewaren van de versleutelde codes voor meldingen als een contact lid wordt). Je kunt je toestemming altijd intrekken, bijvoorbeeld door meldingen of je openbare profiel uit te zetten, of via Cookie-instellingen op de website.",
  },
  {
    title: "Wettelijke plicht",
    body: "We bewaren de administratie van betalingen via de website zolang de fiscale bewaarplicht dat vereist.",
  },
];

type Recipient = { name: string; role: string; data: string; location: string };

const RECIPIENTS: Recipient[] = [
  {
    name: "Vercel Inc.",
    role: "Hosting van de website en de server van de app, serverlogs en Speed Insights",
    data: "Alle verzoeken, inclusief IP-adres en browser- of apptype",
    location: "Verenigde Staten",
  },
  {
    name: "MongoDB Inc. (MongoDB Atlas)",
    role: "Database",
    data: "Alles wat we volgens dit beleid opslaan",
    location: "Frankfurt, Duitsland (EU)",
  },
  {
    name: "Google (Gemini API)",
    role: "Antwoorden van de AI-assistent",
    data: "Je vraag, het gesprek en het hoofdstuk waarover je vraagt. Geen naam, e-mailadres of account-ID",
    location: "Verenigde Staten",
  },
  {
    name: "Google (Cloud Text-to-Speech)",
    role: "Voorlezen op de website",
    data: "De tekst die wordt voorgelezen. Geen accountgegevens",
    location: "Verenigde Staten",
  },
  {
    name: "Google (Google Analytics)",
    role: "Websitestatistieken, alleen als je daarmee akkoord gaat",
    data: "Bekeken pagina's zonder zoekopdrachten of andere gegevens in het webadres, de herkomst van je bezoek, apparaat- en browsertype, taal en een willekeurig nummer uit een cookie. Je IP-adres gebruikt Google alleen om je land of regio te bepalen en slaat het niet op. Geen naam, e-mailadres of account-ID",
    location: "Ierland en Verenigde Staten",
  },
  {
    name: "Apple (Apple Push Notification service)",
    role: "Meldingen uit je vriendenkring op een iPhone",
    data: "De tekst van de melding, zoals de voornaam van een vriend, en een apparaatcode van je iPhone. Geen e-mailadres of account-ID",
    location: "Verenigde Staten",
  },
  {
    name: "Resend Inc.",
    role: "E-mail om je wachtwoord te herstellen",
    data: "Je e-mailadres, naam en de inhoud van de e-mail",
    location: "Verenigde Staten",
  },
  {
    name: "RevenueCat Inc.",
    role: "Abonnementen in de app",
    data: "Je account-ID (een nummer), aankoop- en abonnementsgegevens van Apple of Google, en app- en apparaatinformatie zoals platform, app-versie en land",
    location: "Verenigde Staten",
  },
  {
    name: "Stripe",
    role: "Betalingen en abonnementen op de website",
    data: "Je e-mailadres, betaalgegevens en abonnement. Stripe is voor een deel ook zelf verantwoordelijk, bijvoorbeeld voor fraudebestrijding",
    location: "Ierland en Verenigde Staten",
  },
];

const RETENTION: Item[] = [
  {
    title: "Account, profiel, instellingen, notities, markeringen, bladwijzers, leesgeschiedenis, voortgang en groepsberichten",
    body: "Zolang je account bestaat. Verwijder je je account, dan wissen we ze direct.",
  },
  {
    title: "Profielfoto",
    body: "Zolang je account bestaat, of tot je Foto verwijderen kiest. Verwijder je je account, dan wissen we de foto direct.",
  },
  {
    title: "Versleutelde codes uit je contacten",
    body: "Zolang Melding als een contact lid wordt aanstaat en de app ze ververst. Ververst de app ze 180 dagen niet, dan wissen we ze automatisch. Zet je de melding uit, kies je Contacten vergeten of verwijder je je account, dan wissen we ze direct; ze gaan ook niet mee in de beveiligingskopie van een verwijderd account.",
  },
  {
    title: "Beveiligingskopie van een verwijderd account",
    body: "90 dagen. Daarna wordt de kopie automatisch en definitief gewist.",
  },
  {
    title: "Inlogsessies",
    body: "In de app verloopt een sessie 90 dagen na het laatste gebruik; de sessiegegevens wissen we automatisch 30 dagen na het verlopen. Op de website verloopt je sessie 30 dagen na je laatste bezoek. Uitloggen of je account verwijderen beëindigt je sessies direct.",
  },
  {
    title: "Verwijderde notities, markeringen en bladwijzers",
    body: "Een kenmerk dat iets is verwijderd, zodat je andere apparaten dat ook doen: 180 dagen, daarna automatisch gewist.",
  },
  {
    title: "AI-assistent",
    body: "Gesprekken bewaren we niet bij je account; het aantal vragen per dag wel, zolang je account bestaat. Korte eerste vragen bewaren we met het antwoord maximaal 1 jaar in een cache zonder koppeling aan jou, zodat dezelfde vraag bij hetzelfde hoofdstuk niet opnieuw naar de AI gaat.",
  },
  {
    title: "Feedback en meldingen over AI-antwoorden",
    body: "Maximaal 2 jaar gekoppeld aan jou. Daarna, of direct als je je account verwijdert, halen we je account, naam, e-mailadres, contactgegevens en browser- of apptype weg, en bij een melding over een AI-antwoord ook je vraag en toelichting. De reden en het AI-antwoord blijven bewaard, net als wat je in gewone feedback hebt geschreven. Zet daar dus geen persoonlijke gegevens in, of vraag ons de tekst te verwijderen.",
  },
  {
    title: "Gebruiksstatistieken",
    body: "400 dagen, daarna automatisch gewist. Verwijder je je account, dan koppelen we ze direct los.",
  },
  {
    title: "Google Analytics",
    body: "14 maanden bij Google, daarna automatisch gewist. De cookies _ga en _ga_34DVLFFCBS vervallen 2 jaar na je laatste bezoek, en we verwijderen ze direct als je je toestemming intrekt.",
  },
  {
    title: "Link om je wachtwoord te herstellen",
    body: "1 uur geldig.",
  },
  {
    title: "IP-adressen voor het beperken van misbruik",
    body: "Alleen in het werkgeheugen van de server, maximaal 24 uur. Serverlogs bewaart Vercel kort, volgens zijn eigen logtermijnen.",
  },
  {
    title: "Betalingen via de website",
    body: "De betalingsadministratie bij Stripe bewaren we 7 jaar, vanwege de fiscale bewaarplicht.",
  },
];

const RIGHTS = [
  "Inzage: vragen welke gegevens we van je hebben.",
  "Correctie: je naam, profiel en instellingen pas je zelf aan; voor andere gegevens helpen we je.",
  "Verwijdering: je hele account, of losse notities, markeringen en bladwijzers, die je zelf kunt wissen.",
  "Beperking: vragen dat we je gegevens tijdelijk niet gebruiken.",
  "Overdraagbaarheid: je gegevens ontvangen in een gangbaar, machineleesbaar bestand.",
  "Bezwaar: tegen verwerking op basis van ons gerechtvaardigd belang, zoals de gebruiksstatistieken.",
  "Toestemming intrekken: voor alles wat op toestemming berust.",
];

function Card({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <section
      id={id}
      className="rounded-card border border-line bg-surface px-4 py-[18px] scroll-mt-24 sm:px-[22px]"
    >
      {children}
    </section>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[15px] font-bold leading-7 text-ink">{children}</h2>;
}

function ItemList({ items }: { items: Item[] }) {
  return (
    <div className="mt-2 space-y-3">
      {items.map((item) => (
        <div key={item.title}>
          <h3 className="text-[13.5px] font-semibold text-ink">{item.title}</h3>
          <p className={bodyClass}>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

const bodyClass = "break-words text-[13.5px] leading-[1.7] text-ink-body";
const linkClass = "font-semibold text-teal hover:text-teal-dark dark:text-teal-400 dark:hover:text-teal-300";

function Mail() {
  return (
    <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
      {SUPPORT_EMAIL}
    </a>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <PublicFrame
      eyebrow="Privacy"
      title="Privacybeleid"
      lead={
        <>
          Welke gegevens BijbelStudie verwerkt, waarom, met wie we ze delen, hoe lang we ze bewaren en welke rechten je
          hebt. Dit beleid geldt voor de website www.bijbelstudie.io en de BijbelStudie-app voor iPhone, iPad en
          Android. Laatst bijgewerkt: {LAST_UPDATED}.
        </>
      }
    >
      <Card>
        <CardTitle>In het kort</CardTitle>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>We verkopen je gegevens niet en tonen geen advertenties.</li>
          <li>
            Elk account is standaard vindbaar op naam voor andere ingelogde lezers, met je naam, profielfoto en aantal
            gemeenschappelijke vrienden. Uitzetten kan bij Instellingen &gt; Vriendenkring.
          </li>
          <li>Geen advertentiecookies. Op de website meten we het gebruik, ook met Google Analytics, alleen als je daarmee akkoord gaat.</li>
          <li>Je vragen aan de AI-assistent gaan naar Google (Gemini) om een antwoord te maken, zonder je naam of e-mailadres.</li>
          <li>
            Je kunt je account en alle bijbehorende gegevens altijd verwijderen, in de app of via{" "}
            <Link href="/account-verwijderen" className={linkClass}>
              bijbelstudie.io/account-verwijderen
            </Link>
            .
          </li>
        </ul>
      </Card>

      <Card>
        <CardTitle>1. Wie wij zijn</CardTitle>
        <p className={`${bodyClass} mt-1`}>
          BijbelStudie (KvK-nummer 92873324) is verantwoordelijk voor de verwerking van je persoonsgegevens zoals in dit
          beleid beschreven. De
          website en de app delen één account, dus dit beleid geldt voor allebei. Vragen over privacy stuur je naar{" "}
          <Mail />.
        </p>
      </Card>

      <Card>
        <CardTitle>2. Welke gegevens we verwerken</CardTitle>
        <ItemList items={DATA} />
        <h3 className="mt-4 text-[13.5px] font-semibold text-ink">Over je geloof</h3>
        <p className={bodyClass}>
          We vragen niet naar je geloofsovertuiging. Toch kan het gebruik van een bijbelstudie-app, en wat je schrijft in
          notities, groepsberichten of vragen aan de AI, iets zeggen over je levensbeschouwing. We gebruiken die gegevens
          alleen om de functies te leveren die je zelf gebruikt. We maken er geen profielen van en gebruiken of delen ze
          niet voor andere doelen.
        </p>
      </Card>

      <Card>
        <CardTitle>3. Gegevens die alleen op je apparaat blijven</CardTitle>
        <p className={`${bodyClass} mt-1`}>De app bewaart dit alleen op je telefoon of tablet. Verwijder je de app, dan is het weg.</p>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          {DEVICE_ONLY.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>

      <Card>
        <CardTitle>4. Waarvoor we gegevens gebruiken, en op welke grond</CardTitle>
        <ItemList items={BASES} />
        <p className={`${bodyClass} mt-3`}>
          We gebruiken je gegevens niet voor advertenties, verkopen ze niet en nemen geen besluiten over je die alleen op
          automatische verwerking berusten en die je in aanmerkelijke mate treffen.
        </p>
      </Card>

      <Card>
        <CardTitle>5. De AI-assistent</CardTitle>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>
            Je vraag, de eerdere berichten in hetzelfde gesprek en het hoofdstuk waarover je vraagt, gaan naar de Gemini
            API van Google. Je naam, e-mailadres en account-ID sturen we niet mee.
          </li>
          <li>
            Google verwerkt die gegevens volgens de voorwaarden van de Gemini API en bewaart ze een beperkte tijd om
            misbruik op te sporen en aan wettelijke verplichtingen te voldoen.
          </li>
          <li>Zet geen persoonlijke gegevens van jezelf of anderen in je vraag.</li>
          <li>
            Antwoorden van de AI kunnen onjuist of onvolledig zijn. Lees ze kritisch en leg ze naast de Bijbel zelf. Klopt
            een antwoord niet, of is het ongepast? Gebruik dan <strong>AI-antwoord melden</strong> bij het antwoord.
          </li>
        </ul>
      </Card>

      <Card>
        <CardTitle>6. Met wie we gegevens delen</CardTitle>
        <p className={`${bodyClass} mt-1`}>
          We verkopen je gegevens niet. Deze dienstverleners verwerken gegevens in onze opdracht:
        </p>
        <div className="mt-2 space-y-3">
          {RECIPIENTS.map((r) => (
            <div key={r.name}>
              <h3 className="text-[13.5px] font-semibold text-ink">{r.name}</h3>
              <p className={bodyClass}>
                {r.role}. Gegevens: {r.data}. Locatie: {r.location}.
              </p>
            </div>
          ))}
        </div>
        <h3 className="mt-4 text-[13.5px] font-semibold text-ink">Zelfstandige partijen</h3>
        <ul className={`${bodyClass} list-disc space-y-1 pl-5`}>
          <li>
            <strong>Apple en Google</strong>, als je met hen inlogt of via de App Store of Google Play koopt. Zij
            verwerken dat onder hun eigen privacybeleid; wij ontvangen alleen wat hierboven staat.
          </li>
          <li>
            <strong>Wikimedia Foundation</strong>: sommige foto&apos;s bij studies laadt de app rechtstreeks van
            Wikimedia Commons. Wikimedia ziet daarbij je IP-adres, zoals bij elke website.
          </li>
          <li>
            <strong>Andere gebruikers</strong>: leden van je groepen, andere ingelogde lezers die je naam, profielfoto
            en aantal gemeenschappelijke vrienden zien zolang je vindbaar bent, ingelogde lezers die
            de ranglijst bekijken zolang je meedoet, en iedereen met de link als je een
            openbaar profiel aanzet.
          </li>
          <li>
            <strong>Overheidsinstanties</strong>, alleen als de wet ons daartoe verplicht.
          </li>
        </ul>
        <p className={`${bodyClass} mt-3`}>
          Bijbelteksten, commentaren en de dagtekst halen we op bij onze eigen dienst bijbelapi.com. Daarbij gaan geen
          persoonsgegevens mee.
        </p>
        <h3 className="mt-4 text-[13.5px] font-semibold text-ink">Buiten de Europese Unie</h3>
        <p className={bodyClass}>
          Een deel van deze partijen verwerkt gegevens in de Verenigde Staten. Dat mag op grond van het EU-VS Data
          Privacy Framework, voor partijen die daarbij zijn aangesloten, of op grond van de standaardcontractbepalingen
          van de Europese Commissie in de verwerkersovereenkomst met die partij.
        </p>
      </Card>

      <Card>
        <CardTitle>7. Hoe lang we gegevens bewaren</CardTitle>
        <ItemList items={RETENTION} />
        <p className={`${bodyClass} mt-3`}>
          Apple, Google, RevenueCat en Stripe bewaren hun eigen administratie van aankopen volgens hun eigen termijnen.
        </p>
      </Card>

      <Card>
        <CardTitle>8. Je account verwijderen</CardTitle>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>
            <strong>In de app:</strong> Profiel &gt; Account verwijderen. Je account en gegevens worden meteen
            verwijderd.
          </li>
          <li>
            <strong>Zonder de app:</strong> mail <Mail /> met als onderwerp &quot;Account verwijderen&quot;. We
            verwijderen je account binnen 30 dagen en laten het je weten.
          </li>
          <li>Een abonnement stopt niet vanzelf: zeg het apart op waar je het hebt afgesloten.</li>
        </ul>
        <p className={`${bodyClass} mt-2`}>
          Wat we precies verwijderen en wat anoniem blijft, staat op{" "}
          <Link href="/account-verwijderen" className={linkClass}>
            Account verwijderen
          </Link>
          .
        </p>
      </Card>

      <Card>
        <CardTitle>9. Je rechten</CardTitle>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          {RIGHTS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={`${bodyClass} mt-2`}>
          Stuur je verzoek naar <Mail />. We kunnen je vragen te bevestigen dat het account van jou is, en reageren
          binnen een maand. Ben je het niet eens met hoe we met je gegevens omgaan, dan kun je een klacht indienen bij de{" "}
          <a href="https://autoriteitpersoonsgegevens.nl" rel="noopener" className={linkClass}>
            Autoriteit Persoonsgegevens
          </a>
          .
        </p>
      </Card>

      <Card id="cookies">
        <CardTitle>10. Cookies en opslag in je browser</CardTitle>
        <p className={`${bodyClass} mt-1`}>
          Noodzakelijke cookies gebruiken we altijd; daarvoor is geen toestemming nodig, omdat de website zonder
          die cookies niet werkt:
        </p>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>
            <strong>Inlogcookies</strong> (next-auth): houden je ingelogd en beveiligen het inloggen. Tot 30 dagen na je laatste bezoek.
          </li>
          <li>
            <strong>Taal</strong> (i18next): de taal van de website. 1 jaar.
          </li>
          <li>
            <strong>Betalen</strong> (Stripe): alleen tijdens het afrekenen, om de betaling af te handelen en fraude
            te voorkomen.
          </li>
        </ul>
        <p className={`${bodyClass} mt-2`}>
          Met je toestemming, die we in de cookiebanner vragen, gebruiken we daarnaast:
        </p>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>
            <strong>Gebruiksstatistieken</strong>: een willekeurig nummer in de opslag van je browser (bs_anon_id),
            zodat we onze eigen statistieken kunnen bijhouden. Kies je &quot;Alleen noodzakelijk&quot;, dan slaan we dit
            nummer niet op en meten we niets.
          </li>
          <li>
            <strong>Google Analytics</strong> (_ga en _ga_34DVLFFCBS): herkennen je browser bij een volgend bezoek,
            zodat we bezoeken en bezoekers kunnen tellen. 2 jaar.
          </li>
        </ul>
        <p className={`${bodyClass} mt-2`}>
          Je keuze bewaren we in de opslag van je browser (bs-cookie-consent-v2). Wil je die wijzigen of intrekken,
          gebruik dan de knop hieronder of Cookie-instellingen onderaan de website; daarna vragen we het opnieuw. Trek
          je je toestemming in, dan stoppen we direct met meten en verwijderen we de cookies van Google Analytics.
          Verder bewaren we in je browser instellingen zoals je gekozen commentaar en voorleesstem. We gebruiken geen
          advertentiecookies; Vercel Speed Insights meet de laadsnelheid anoniem en zonder cookies of opslag in je
          browser. Wis je cookies, dan ben je uitgelogd. De app gebruikt geen cookies.
        </p>
        <CookieSettingsButton
          label="Cookiekeuze wijzigen"
          className="mt-3 rounded-full border border-line px-4 py-2 text-[13.5px] font-semibold text-ink transition-colors hover:bg-sunken"
        />
      </Card>

      <Card>
        <CardTitle>11. Kinderen</CardTitle>
        <p className={`${bodyClass} mt-1`}>
          BijbelStudie is bedoeld voor mensen van 16 jaar en ouder. Ben je jonger dan 16, gebruik BijbelStudie dan alleen
          met toestemming van je ouder of voogd. Blijkt dat we zonder die toestemming gegevens hebben van iemand onder de
          16, dan verwijderen we die. Ouders kunnen hiervoor mailen naar <Mail />.
        </p>
      </Card>

      <Card>
        <CardTitle>12. Beveiliging</CardTitle>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>Alle verbindingen van de website en de app lopen via HTTPS.</li>
          <li>
            Wachtwoorden slaan we op als bcrypt-hash. De app bewaart je inlogtokens in de beveiligde opslag van je
            apparaat; onze server bewaart daarvan alleen een hash.
          </li>
          <li>Alleen de beheerder heeft toegang tot de productiedatabase.</li>
          <li>We beperken het aantal verzoeken per IP-adres en per account om misbruik tegen te gaan.</li>
          <li>
            Bij een datalek met risico&apos;s voor je privacy melden we dat aan de Autoriteit Persoonsgegevens en, als
            dat nodig is, aan jou.
          </li>
        </ul>
      </Card>

      <Card>
        <CardTitle>13. Wijzigingen</CardTitle>
        <p className={`${bodyClass} mt-1`}>
          Verandert BijbelStudie, dan passen we dit beleid aan. Bovenaan staat wanneer het voor het laatst is bijgewerkt.
          Belangrijke wijzigingen maken we duidelijk zichtbaar in de app of op de website.
        </p>
      </Card>

      <Card>
        <CardTitle>14. Contact</CardTitle>
        <p className={`${bodyClass} mt-1`}>
          Vragen over dit beleid of over je gegevens? Mail <Mail />.
        </p>
      </Card>
    </PublicFrame>
  );
}
