import { tr } from "./i18n";
import { isCopyRestricted } from './bibleCopyPolicy';
// System prompt for the AI assistant (Bible Q&A). Dutch, interconfessional,
// restricted to Bible/faith topics. Rebuilt per request with the current
// reading context appended. Answers to first-turn questions are cached by
// lib/aiAnswerCache.ts - bump its PROMPT_VERSION when changing this prompt.

export const MAX_CHAPTER_CONTEXT_CHARS = 8000;

export const AI_SYSTEM_PROMPT_BASE = tr("lib.aiPrompt.je-bent-de-ai-assistent-van");

export function formatChapterText(verses: Record<string, string>): string {
  const text = Object.keys(verses)
    .map(Number)
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b)
    .map((n) => `${n}. ${verses[String(n)]}`)
    .join("\n");
  if (text.length <= MAX_CHAPTER_CONTEXT_CHARS) return text;
  return text.slice(0, MAX_CHAPTER_CONTEXT_CHARS) + tr("lib.aiPrompt.tekst-ingekort");
}

export function buildSystemInstruction(
  book: string | null,
  chapter: number | null,
  versionName: string | null,
  chapterText: string | null,
): string {
  if (!book || !chapter) return AI_SYSTEM_PROMPT_BASE;
  let ctx = tr("lib.aiPrompt.huidige-leescontext-de-gebruiker-leest-op", { book: book, chapter: chapter });
  if (versionName) ctx += ` (${versionName})`;
  ctx += ".";
  if (chapterText) {
    ctx += tr("lib.aiPrompt.de-tekst-van-dit-hoofdstuk", { chapterText: chapterText });
  }
  // Licensed text (lib/bibleCopyPolicy.ts): the model sees the chapter so it
  // can explain it, but must not become a way to get the text out in bulk.
  if (isCopyRestricted(versionName)) {
    ctx +=
      tr("lib.aiPrompt.auteursrecht-deze-vertaling-is-auteursrechtelijk")
      + tr("lib.aiPrompt.hoogstens-een-vers-per-antwoord-letterlijk")
      + tr("lib.aiPrompt.geef-nooit-meerdere-verzen-een-hoofdstuk")
      + tr("lib.aiPrompt.letterlijk-weer-ook-niet-als-de")
      + tr("lib.aiPrompt.dat-dat-niet-mag-en-dat");
  }
  return AI_SYSTEM_PROMPT_BASE + ctx;
}
