# Bronnen - what else could go in the library

A survey of public-domain material that would be worth adding to `/bronnen`
(and to the app's Bronnen tab), written after the Kerkorde van Dordrecht and
the kanttekeningen were added. Every entry says what it is, why a reader
studying the Bible would want it, where a usable text actually lives, and what
it would cost to ship. Links were checked on 2026-12-08.

The licensing bar is the one `lib/content/bronnen/catalog.ts` already states:
the text we ship must be public domain in the wording we ship it in. A modern
rewording ("hertaling") of a public-domain work is a new work with its own
rights, so it is out even when the original is 400 years old. A faithful
*transcription* of a public-domain printing is not: it adds no authorship, and
it is the cheapest way to get an exact text.

## Tier 1 - clearly worth doing

### 1. Psalmberijming 1773, with the Eenige Gezangen

**What.** The 150 psalms in the 1773 state rhyming, plus the twelve Eenige
Gezangen - the psalter bound behind the Statenvertaling for two centuries, and
still the one sung in a large part of our audience's churches.

**Why.** It is the single piece of the kerkboek the library does not have, and
the one a reader is most likely to want open beside the Bible. It also gives
the app something it has nowhere else: a psalm to read in verse next to the
psalm in prose.

**Source.** DBNL published a *diplomatic* digital edition of the whole 1773
kerkboek - set from the printed book, with its typesetting errors recorded
rather than silently fixed, and marked auteursrechtvrij:
<https://www.dbnl.org/tekst/_boe008boek01_01/>. It carries XML and a plain
text download, so this is a parsing job, not a transcription job. The same
project holds Datheen 1566 (<https://www.dbnl.org/tekst/dath001psal01_01/>),
Van Haecht 1583 and Marnix 1591, should a historical psalter ever be wanted.

**Cost.** Medium. ~1500 stanzas; the work is in the parser and in deciding how
a stanza is modelled (the Bronnen block types are heading / paragraph / qa, and
a stanza is none of those - a `verse` block type, or paragraphs with the stanza
number in `number`). Verification is cheap: the edition records its own
zetfouten, and the 1898 kerkboek scan already used for the other works is a
second witness.

**Bonus.** That same DBNL edition contains the Catechismus, the Nederlandse
Geloofsbelijdenis, the Kort Begrip, the gebeden, the eight formulieren, the
Ziekentroost and the creeds of Nicea and Athanasius - in a 1773 printing. That
makes it an independent witness for nine works we already ship, and a cheap way
to re-verify them.

### 2. The chapter summaries ("Inhoud") of the Statenvertaling

**What.** The one-paragraph summary the Statenvertaling prints above every
chapter ("God schept den hemel ende de aarde, vers 1-2, en het licht, op den
eersten dagh, 3 ..."), and the introduction above every book.

**Why.** It is the oldest and shortest chapter introduction there is, written
by the same hands as the kanttekeningen, and it answers the question a reader
has before reading: what happens here.

**Status.** The data is already in `bijbelapi-data`
(`data/studie/openvertaling/<book>.json`, fields `intro` and
`chapters[n].summary`), and `scripts/kanttekeningen/build_kanttekeningen.py`
can already emit it: `--with-summaries`. It is **off** because that layer
exists only in OpenVertaling's modern wording - there is no 1888 text for it in
the dataset - and mixing a hertaling into a source billed as "the
kanttekeningen as printed" is exactly what this library does not do.

**Cost.** Small, once a decision is made. Either ship it labelled as a
hertaling (the flag already writes "(hertaald)" into the heading), or transcribe
the 1657/1888 wording, which statenvertaling.net carries per chapter
(<https://www.statenvertaling.net/bijbel/gene/1.html>) and which the 1773 DBNL
edition above does not.

### 3. The kanttekeningen on the apocryphal books

**What.** 16 apocryphal books with their own kanttekeningen, in the data
already, excluded from the build because the app's Statenvertaling has 66
books and there is nothing to attach them to.

**Why.** The Statenvertaling printed the apocrypha with the warning of the
Synod of Dordt in front of them, and the historical books of the Maccabees are
read for the period between the testaments.

**Cost.** Small for the commentary side (delete one `continue` in the build
script), large for the Bible side - it means adding the apocryphal text to the
Statenvertaling itself, a new books list, versification, reader navigation.
Only worth it if the apocrypha are wanted as readable text anyway.

## Tier 2 - wanted, but no verifiable text found

### 4. Borstius' vragenboekje

**What.** Jacobus Borstius (1612-1680), *Eenige korte vragen voor de kleyne
kinderen* - the first question book a child in this tradition meets, before
Ledeboer and Hellenbroek, both of which the library has.

**Status.** Searched Internet Archive (including the KB's early-european-books
collection), DBNL, Project Gutenberg and the KB's SRU catalogue: no digitised
printing of any edition is reachable. The copies that circulate online
(theologienet.nl and friends) are modern respellings published by present-day
foundations, which the licensing bar rules out. Delpher probably holds a
scan - its catalogue lists editions from 1711 and 1756 - but Delpher's text is
not available over an API from here.

**What would unblock it.** A scan or a photograph of any pre-1900 printing. Then
it is a short job: the booklet runs to roughly sixty questions.

### 5. Statenvertaling front matter (1637)

**What.** The *Opdracht aan de Staten-Generaal* and the *Voorreden aan den
Christelijken Leser*, in which the translators explain how they translated and
why - including what they did with the divine name.

**Why.** It is the best short answer there is to "how did the Statenvertaling
come about", and it is primary rather than about the subject.

**Status.** The scans and transcriptions are on bijbelsdigitaal.nl (Nederlands-
Vlaams Bijbelgenootschap). The 1637 text is public domain; what needs checking
before use is the terms on *their transcription*, which is recent work.

## Tier 3 - possible, lower value per unit of work

- **Acta and Post-acta of the Synod of Dordt**, and the older church orders
  (Wezel 1568, Emden 1571, Dordrecht 1578, Middelburg 1581, 's-Gravenhage
  1586). All of them are in the same Kerkelijk Handboekje (1905) the Kerkorde
  came from, in the same original spelling, already proven workable:
  <https://archive.org/details/kerkelijkhandboe00bies>. Historical interest
  rather than Bible study, except the *Formulier van ondertekening*, which is
  short and is quoted often.
- **Nadere Reformatie classics in their own wording** (à Brakel's *Redelijke
  Godsdienst*, Smytegelt, Comrie, Van der Groe). All out of copyright, all of
  real use for study - but the editions that circulate online are modern
  respellings, and the original printings are not on DBNL or Archive in a form
  found here. Same blocker as Borstius.
- **The classics in old Dutch translation** - Augustine's *Belijdenissen*,
  à Kempis' *Navolging*, Bunyan's *Christenreize*, Josephus. A 19th-century
  Dutch translation is public domain, but each needs a located printing, and
  none of them is Reformed-confessional material in the way everything else in
  `/bronnen` is. These fit the old external-links list better than the library
  of shipped texts.

## Not to be added

- Anything from GBS Bijbel Online (bijbel-statenvertaling.com): the
  foundation's own editions, marked with a copyright sign.
- Hellenbroek *hertaald* (GBS, 2017), the Gihonbron/theologienet modern
  renderings of the Kerkorde and the vragenboekjes, and any other present-day
  respelling. The underlying text is free; that typing of it is not ours.
- The UBS parallel passages that sit next to the cross references in the
  OpenVertaling dataset: CC BY-SA, and deliberately left out of the study layer
  by `scripts/openvertaling/build_ov.py`.
