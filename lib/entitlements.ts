import { tr } from "./i18n";
/**
 * What a free account may do, in numbers. The one place each limit is decided.
 *
 * Pure constants, no Mongoose: the routes that enforce these (web AND the v1
 * app API) import them, and so does the copy on /abonnement, the help pages
 * and the paywalls. Before this file the numbers lived beside each route, and
 * web and app drifted apart - notes were capped on the website and unlimited
 * in the app, and creating a group was Pro on the website and free in the app.
 * A limit that only one client enforces is not a limit.
 *
 * tests/abonnementContent.test.ts pins the pricing-page copy to these values:
 * a pricing page that names a different number than the code enforces is a
 * false entitlement claim, not a typo.
 */

/** AI questions per day on a free account. */
export const FREE_AI_DAILY_CAP = 3;

/**
 * AI questions per day with Pro. A soft anti-abuse ceiling, which is why the
 * copy says "200 per dag" and never "onbeperkt".
 */
export const PRO_AI_DAILY_CAP = 200;

/**
 * Notes a free account may write, website and app together. Highlights and the
 * answers a finished lesson stores (tag "studie") are not counted - see
 * `limitedNotesFilter` in lib/noteXp.ts. Existing notes above the limit stay
 * readable and editable; only creating a new one is refused.
 */
export const FREE_NOTE_LIMIT = 5;

/**
 * Study groups a free account may lead (create) at once. Joining a group is
 * always free and never counted. One free group lets a kring leader bring their
 * kring in - every member then meets the app on a free account - while running
 * more than one group is Pro.
 */
export const FREE_GROUP_LIMIT = 1;

export function canCreateGroup(groupsLed: number, isPro: boolean): boolean {
  return isPro || groupsLed < FREE_GROUP_LIMIT;
}

/** Shown when a free account tries to start a second group, on the website and in the app. */
export const GROUP_LIMIT_MESSAGE =
  tr("lib.entitlements.met-een-gratis-account-leid-je", { groepen: FREE_GROUP_LIMIT === 1 ? tr("lib.entitlements.een-groep") : tr("lib.entitlements.groepen", { count: FREE_GROUP_LIMIT }) }) +
  tr("lib.entitlements.met-pro-start-je-zoveel-groepen");

/**
 * Cross-references a free reader sees per verse, website and app together.
 * They are the top-ranked ones (the list is sorted by OpenBible votes), so the
 * free taste is the best material; the rest of the list is Pro. A verse with
 * this many references or fewer shows no lock at all. Enforced by
 * `gateCrossRefs` in lib/proContent.ts - server-side on /api/v1/crossrefs.
 */
export const FREE_CROSS_REFS = 2;

/* -------------------------------------------------------------------------- */
/* Reverse trial and the personal limit                                       */
/* -------------------------------------------------------------------------- */

/**
 * A new account starts with Pro for its first REVERSE_TRIAL_DAYS *active* days:
 * Dutch calendar days on which the reader actually opened the app or the
 * website, counted on the server, both clients together. Nothing is asked for
 * up front. The bookkeeping is lib/reverseTrial.ts; the rules are pure, in
 * lib/reverseTrialRules.ts.
 */
export const REVERSE_TRIAL_DAYS = 3;

/**
 * The four things a reader leans on during those days, tracked per account
 * while the trial runs. The order is the tie-break when two score the same:
 * the costlier feature to serve wins, so a tie never hands out the cheaper
 * personal limit.
 *  - ai: questions to the AI-assistent;
 *  - notes: notes written (and verses highlighted, at half weight);
 *  - study: Pro study material opened - a Matthew Henry / Calvijn / Dachsel /
 *    kanttekeningen chapter, the grondtekst, the cross-references;
 *  - audio: background music, a chapter read aloud with a natural voice, a
 *    book downloaded for offline reading;
 *  - studies: the guided lessons - steps worked through (quiz and reflection
 *    included) and lessons finished. Free for everyone, without limit, unless
 *    it becomes this account's personal limit.
 * Studies lead the tie-break: they are what readers come back for (Alex, Nov
 * 2026: 106 enrolments in 30 days, "volgende stap" the most clicked control).
 */
export type ProFeature = "studies" | "ai" | "notes" | "study" | "audio";
export const PRO_FEATURE_KEYS: readonly ProFeature[] = ["studies", "ai", "notes", "study", "audio"];

export function isProFeature(value: unknown): value is ProFeature {
  return typeof value === "string" && (PRO_FEATURE_KEYS as readonly string[]).includes(value);
}

/**
 * The tiny allowances. After the trial, the ONE feature a reader used most
 * keeps a taste of what it was, and nothing more; every other feature gets the
 * normal free limits above. Bible reading is never limited.
 */
/** AI questions per day when AI is the personal limit (instead of FREE_AI_DAILY_CAP). */
export const TINY_AI_DAILY_CAP = 1;
/**
 * Notes an account may hold before writing a new one is refused, when notes
 * are the personal limit: none. Every existing note stays readable and
 * editable, highlights stay free, only a NEW note is Pro.
 */
export const TINY_NOTE_LIMIT = 0;
/**
 * Chapters a day for which the Pro study material opens in full when study is
 * the personal limit: the paid commentaries and the grondtekst of that chapter,
 * all of it. Every other chapter that day shows the lock, without the free
 * preview. KingComments stays free in full, always (a licensing fact).
 */
export const TINY_STUDY_CHAPTERS_PER_DAY = 1;
/** Cross-references per verse when study is the personal limit (instead of FREE_CROSS_REFS). */
export const TINY_CROSS_REFS = 1;
/**
 * Music tracks or chapters read aloud with a natural voice, together, per day,
 * when audio is the personal limit. On a normal free account these are Pro
 * only (0); offline download stays Pro either way.
 */
export const TINY_AUDIO_PER_DAY = 1;
/**
 * Anti-abuse ceiling behind TINY_AUDIO_PER_DAY on the website's natural voices,
 * which are billed per character: one reading a day is counted by the reading
 * the browser names, and this caps what a client that lies about that can
 * spend. Longer than the longest chapter (Psalm 119).
 */
export const TINY_TTS_DAILY_CHARS = 40_000;

/**
 * What one account may do right now. `null` means unlimited (Pro). Both
 * clients receive this object (`limits` on /api/v1/me and in the website
 * session) and mirror it; the routes enforce it.
 */
export interface Limits {
  /** AI questions per day. */
  aiDaily: number;
  /** Notes an account may hold before a new one is refused; null = unlimited. */
  notes: number | null;
  /** Cross-references per verse; null = all. */
  crossRefs: number | null;
  /**
   * null: the normal free preview of paid study material (FREE_COMMENTARY_CHARS,
   * FREE_ORIGINAL_VERSES), as often as you like - or everything, for Pro.
   * A number: that many chapters a day in full, nothing beyond.
   */
  studyChaptersPerDay: number | null;
  /** Music tracks / natural-voice readings per day; null = unlimited, 0 = Pro only. */
  audioPerDay: number | null;
  /** Offline download of whole books. */
  offline: boolean;
  /** New lessons a day; null = as many as you like (Pro, and every free account but one). */
  lessonsPerDay: number | null;
  /** The feature with a personal limit, or null when every limit is the normal one. */
  limitedFeature: ProFeature | null;
}

export const PRO_LIMITS: Limits = {
  aiDaily: PRO_AI_DAILY_CAP,
  notes: null,
  crossRefs: null,
  studyChaptersPerDay: null,
  audioPerDay: null,
  offline: true,
  lessonsPerDay: null,
  limitedFeature: null,
};

export const FREE_LIMITS: Limits = {
  aiDaily: FREE_AI_DAILY_CAP,
  notes: FREE_NOTE_LIMIT,
  crossRefs: FREE_CROSS_REFS,
  studyChaptersPerDay: null,
  audioPerDay: 0,
  offline: false,
  lessonsPerDay: null,
  limitedFeature: null,
};

/** The limits for an account: Pro, the normal free ones, or free with one personal limit. */
export function limitsFor(isPro: boolean, limitedFeature: ProFeature | null = null): Limits {
  if (isPro) return PRO_LIMITS;
  switch (limitedFeature) {
    case "ai":
      return { ...FREE_LIMITS, aiDaily: TINY_AI_DAILY_CAP, limitedFeature };
    case "notes":
      return { ...FREE_LIMITS, notes: TINY_NOTE_LIMIT, limitedFeature };
    case "study":
      return {
        ...FREE_LIMITS,
        crossRefs: TINY_CROSS_REFS,
        studyChaptersPerDay: TINY_STUDY_CHAPTERS_PER_DAY,
        limitedFeature,
      };
    case "audio":
      return { ...FREE_LIMITS, audioPerDay: TINY_AUDIO_PER_DAY, limitedFeature };
    case "studies":
      // Lessons are no longer capped per day: energy (lib/learn/energy.ts) is
      // the only limit, the same for every free account.
      return FREE_LIMITS;
    default:
      return FREE_LIMITS;
  }
}

/** What the trial counted. Every field optional: a counter that never moved is absent. */
export interface TrialUsage {
  ai?: number;
  notes?: number;
  highlights?: number;
  study?: number;
  audio?: number;
  /** Lessons finished. */
  lessons?: number;
  /** Lesson steps worked through for the first time (quiz and reflection are steps). */
  lessonSteps?: number;
  /** Not a feature: chapters read, for the recap only. */
  chapters?: number;
}

/** A highlight is a tap; a note is a sentence. Half weight keeps a highlighter from outranking a writer. */
export const HIGHLIGHT_WEIGHT = 0.5;

/**
 * A lesson step is a tap on "volgende stap" through one part of a lesson;
 * a lesson has five or six. Four steps weigh one point, so a finished lesson
 * (1 for finishing it, plus its steps) counts about two and a half - about
 * as much as two or three AI questions, which is roughly the effort.
 */
export const LESSON_STEP_WEIGHT = 0.25;

/** Below this score a feature was not really used, and is never the personal limit. */
export const MIN_TOP_FEATURE_SCORE = 1;

function count(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0;
}

export function featureScores(usage: TrialUsage | null | undefined): Record<ProFeature, number> {
  const u = usage ?? {};
  return {
    ai: count(u.ai),
    notes: count(u.notes) + count(u.highlights) * HIGHLIGHT_WEIGHT,
    study: count(u.study),
    audio: count(u.audio),
    studies: count(u.lessons) + count(u.lessonSteps) * LESSON_STEP_WEIGHT,
  };
}

/**
 * The feature this reader used most during the trial, or null when they used
 * none of the four (then every limit is the normal free one). Ties go to the
 * earlier entry in PRO_FEATURE_KEYS.
 */
export function pickTopFeature(usage: TrialUsage | null | undefined): ProFeature | null {
  const scores = featureScores(usage);
  let best: ProFeature | null = null;
  for (const feature of PRO_FEATURE_KEYS) {
    if (feature === "studies") continue;
    const score = scores[feature];
    if (score < MIN_TOP_FEATURE_SCORE) continue;
    if (best === null || score > scores[best]) best = feature;
  }
  return best;
}

/** "1 vraag" / "9 vragen". */
function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

/** "in 3 dagen" for the days the trial actually ran. */
function inDays(days: number): string {
  return days > 0 ? tr("lib.entitlements.in", { aantal: plural(days, tr("lib.entitlements.dag"), tr("lib.entitlements.dagen")) }) : "";
}

/**
 * The reader's own numbers, as the paywall and the recap lead with them:
 * "Je stelde 9 vragen aan de AI in 3 dagen". Null when there is nothing to
 * say. The app has the same sentences in personal_plan.dart.
 */
export function usageHeadline(feature: ProFeature, usage: TrialUsage | null | undefined, days: number): string | null {
  const u = usage ?? {};
  switch (feature) {
    case "ai": {
      const n = count(u.ai);
      return n > 0 ? tr("lib.entitlements.je-stelde-aan-de-ai", { vragen: plural(n, tr("lib.entitlements.vraag"), tr("lib.entitlements.vragen")), days: inDays(days) }) : null;
    }
    case "notes": {
      const notes = count(u.notes);
      if (notes > 0) return tr("lib.entitlements.je-schreef", { notities: plural(notes, tr("lib.entitlements.notitie"), tr("lib.entitlements.notities")), days: inDays(days) });
      const marks = count(u.highlights);
      return marks > 0 ? tr("lib.entitlements.je-markeerde", { verzen: plural(marks, tr("lib.entitlements.vers"), tr("lib.entitlements.verzen")), days: inDays(days) }) : null;
    }
    case "study": {
      const n = count(u.study);
      return n > 0 ? tr("lib.entitlements.je-opende-commentaar-grondtekst-of-kruisverwijzi", { keer: plural(n, tr("lib.entitlements.keer"), tr("lib.entitlements.keer")), days: inDays(days) }) : null;
    }
    case "audio": {
      const n = count(u.audio);
      return n > 0 ? tr("lib.entitlements.je-luisterde-naar-muziek-of-voorlezen", { keer: plural(n, tr("lib.entitlements.keer"), tr("lib.entitlements.keer")), days: inDays(days) }) : null;
    }
    case "studies": {
      const lessons = count(u.lessons);
      if (lessons > 0) return tr("lib.entitlements.je-deed", { lessen: plural(lessons, tr("lib.entitlements.les"), tr("lib.entitlements.lessen")), days: inDays(days) });
      const steps = count(u.lessonSteps);
      return steps > 0 ? tr("lib.entitlements.je-zette-in-je-lessen", { stappen: plural(steps, tr("lib.entitlements.stap"), tr("lib.entitlements.stappen")), days: inDays(days) }) : null;
    }
  }
}

/**
 * What a free account keeps of each feature when it is the personal limit -
 * the sentence the recap, the paywall and /abonnement use. Each one names
 * exactly the TINY_* value above.
 */
export const PERSONAL_LIMIT_LINES: Record<ProFeature, string> = {
  ai: tr("lib.entitlements.per-dag-aan-de-ai-assistent", { vragen: plural(TINY_AI_DAILY_CAP, tr("lib.entitlements.vraag"), tr("lib.entitlements.vragen")) }),
  notes: tr("lib.entitlements.geen-nieuwe-notities-je-bestaande-notities"),
  study: tr("lib.entitlements.elke-dag-met-al-het-commentaar", { hoofdstukken: plural(TINY_STUDY_CHAPTERS_PER_DAY, tr("lib.entitlements.hoofdstuk"), tr("lib.entitlements.hoofdstukken")), kruisverwijzingen: plural(TINY_CROSS_REFS, tr("lib.entitlements.kruisverwijzing"), tr("lib.entitlements.kruisverwijzingen")) }),
  audio: tr("lib.entitlements.muzieknummer-of-voorgelezen-hoofdstuk-per-dag", { tINY_AUDIO_PER_DAY: TINY_AUDIO_PER_DAY }),
  studies: tr("lib.entitlements.alle-studies-met-30-energie-per"),
};

/** The feature's name in running text: "Je AI-vragen", "Je notities"... */
export const PRO_FEATURE_NAMES: Record<ProFeature, string> = {
  ai: tr("lib.entitlements.ai-vragen"),
  notes: tr("lib.entitlements.notities"),
  study: tr("lib.entitlements.studiemateriaal"),
  audio: tr("lib.entitlements.muziek-en-voorlezen"),
  studies: tr("lib.entitlements.de-lessen"),
};

/**
 * The line a gate shows when the PERSONAL limit refuses something - the server
 * message on the website and in the app. Each one says what is left, so the
 * refusal never reads as "this is broken".
 */
export function personalLimitReason(feature: ProFeature): string {
  switch (feature) {
    case "ai":
      return tr("lib.entitlements.je-gratis-ai-vraag-voor-vandaag", { tINY_AI_DAILY_CAP: TINY_AI_DAILY_CAP });
    case "notes":
      return tr("lib.entitlements.nieuwe-notities-schrijven-hoort-bij-pro");
    case "study":
      return tr("lib.entitlements.je-gratis-hoofdstuk-met-al-het", { tINY_STUDY_CHAPTERS_PER_DAY: TINY_STUDY_CHAPTERS_PER_DAY });
    case "audio":
      return tr("lib.entitlements.je-gratis-muzieknummer-of-voorgelezen-hoofdstuk", { tINY_AUDIO_PER_DAY: TINY_AUDIO_PER_DAY });
    case "studies":
      return tr("lib.entitlements.je-energie-voor-vandaag-is-op");
  }
}

/**
 * What stays free, in words, for an account with [limited] as its personal
 * limit (null: the normal free account). The recap and /abonnement read this,
 * so the list can never promise a number the routes do not allow.
 */
export function freeIncludes(limited: ProFeature | null): string[] {
  const lines = [
    tr("lib.entitlements.de-bijbel-lezen-in-alle-vertalingen"),
    tr("lib.entitlements.alle-begeleide-studies-met-30-energie"),
    tr("lib.entitlements.het-kingcomments-commentaar"),
  ];
  if (limited !== "ai") lines.push(tr("lib.entitlements.ai-vragen-per-dag", { cap: FREE_AI_DAILY_CAP }));
  if (limited !== "notes") lines.push(tr("lib.entitlements.notities-markeren-onbeperkt", { limit: FREE_NOTE_LIMIT }));
  else lines.push(tr("lib.entitlements.onbeperkt-markeren"));
  if (limited !== "study") lines.push(tr("lib.entitlements.kruisverwijzingen-per-vers", { refs: FREE_CROSS_REFS }));
  return lines;
}

/** "a, b en c". */
export function dutchList(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return tr("lib.entitlements.en", { join: items.slice(0, -1).join(", "), items: items[items.length - 1] });
}

/*
 * REVERSE_TRIAL_SUMMARY and EXISTING_ACCOUNT_TRIAL_LINE used to live here and
 * described the free Pro days to a new reader. They are gone because the
 * sentence is no longer true for anyone arriving today: no new trial starts
 * (lib/promo.ts, lib/reverseTrialRules.ts `REVERSE_TRIAL_ENABLED`), so public
 * copy may not announce one.
 *
 * What remains below is for the readers who DID have those days: their
 * personal limit is still enforced, so the help pages still have to explain
 * it. That copy is written in the past tense for exactly that reason.
 */

/** Energy in words, for the help pages. */
export const ENERGY_NOTE =
  tr("lib.entitlements.een-gratis-account-heeft-30-energie");

export const PERSONAL_LIMIT_SUMMARY =
  tr("lib.entitlements.wat-je-in-je-gratis-pro") +
  tr("lib.entitlements.bij-ai-vragen", { ai: PERSONAL_LIMIT_LINES.ai }) +
  tr("lib.entitlements.bij-notities", { notes: PERSONAL_LIMIT_LINES.notes }) +
  tr("lib.entitlements.bij-studiemateriaal", { study: PERSONAL_LIMIT_LINES.study }) +
  tr("lib.entitlements.bij-muziek-en-voorlezen", { audio: PERSONAL_LIMIT_LINES.audio }) +
  tr("lib.entitlements.al-het-andere-houdt-de-gewone") +
  tr("lib.entitlements.de-bijbel-lezen-blijft-altijd-gratis");
