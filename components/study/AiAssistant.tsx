'use client';

import { refLabel } from "../../lib/i18n/books";
import { tr, rich } from "../../lib/i18n";
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SessionContext } from 'next-auth/react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Loader2, Send, X } from 'lucide-react';
import AiAssistantIcon from '../ui/AiAssistantIcon';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { track, trackNow } from "../../lib/analytics";
import { openProOffer } from "../../lib/proOffer";
import { FREE_AI_DAILY_CAP, PRO_AI_DAILY_CAP, personalLimitReason } from "../../lib/entitlements";
import AiAnswerThumbs from '../feedback/AiAnswerThumbs';
import AiDisclaimerDialog, { useAiDisclaimerAccepted } from './AiDisclaimerDialog';
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '../ui/dialog';
import { cn } from '../../lib/utils';
import { btn } from '../kit/Btn';
import s from './reader.module.css';

interface AiAssistantProps {
  book: string;
  chapter: number;
  version: string | null;
  // Question handed off from the floating popup; auto-sent once on mount.
  initialQuestion?: string | null;
  onInitialQuestionConsumed?: () => void;
  /**
   * Replaces the generic starters with prompts that fit the current step of a
   * guided lesson. Kept as a prop rather than putting step logic in here: this
   * component is also mounted outside the study flow.
   */
  starterQuestions?: string[];
  /** Prefills the composer without sending, e.g. after selecting a verse. */
  draft?: string | null;
  onDraftConsumed?: () => void;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface QuotaState {
  configured: boolean;
  used: number;
  cap: number;
  unlimited: boolean;
}

/**
 * One line of the newline-delimited stream from POST /api/ai/chat.
 *
 * `meta` arrives first, then `delta` per fragment, then exactly one terminator:
 * `done`, `blocked` (safety filter ate the answer) or `error`. An `error` with
 * `partial: true` means words already arrived and are worth keeping.
 */
interface StreamEvent {
  type: 'meta' | 'delta' | 'done' | 'blocked' | 'error';
  text?: string;
  reply?: string;
  used?: number;
  cap?: number | null;
  error?: string;
  code?: string;
  partial?: boolean;
}

const STARTER_QUESTIONS = [
  tr("components.study.AiAssistant.wat-is-de-kernboodschap-van-dit"),
  tr("components.study.AiAssistant.leg-de-historische-achtergrond-van-dit"),
  tr("components.study.AiAssistant.wat-betekent-dit-hoofdstuk-voor-mijn"),
  tr("components.study.AiAssistant.welke-andere-bijbelgedeelten-sluiten-hierop-aan"),
];

const MAX_MESSAGE_LENGTH = 2000;

/**
 * Escalating reassurance while an answer is generating, so a slow reply reads
 * as "still working" instead of "broken" and the user stays on the page.
 *
 * Since the answer streams, this covers only the gap before the FIRST token -
 * from then on the text itself is the progress indicator and this disappears.
 * A cached answer returns almost immediately and never reaches stage 1. Past
 * ~10s the request is almost certainly inside the retry path in lib/aiGemini.ts
 * - the primary model retried after a 600ms backoff, then the fallback - which
 * is slow but still progressing.
 *
 * The copy deliberately never claims the answer is nearly ready, and never
 * names a mechanism the client cannot observe: from here the only knowable
 * fact is that the request is still open.
 */
const WAIT_STAGES = [
  { afterMs: 0, text: tr("components.study.AiAssistant.bezig-met-antwoorden") },
  { afterMs: 4_000, text: tr("components.study.AiAssistant.het-antwoord-wordt-opgesteld") },
  {
    afterMs: 10_000,
    text: tr("components.study.AiAssistant.dit-duurt-wat-langer-dan-gewoonlijk"),
  },
  {
    afterMs: 25_000,
    text: tr("components.study.AiAssistant.het-kan-nu-druk-zijn-bij"),
  },
] as const;

// The model answers in markdown; here it takes the type of the page.
const heading = (props: React.HTMLAttributes<HTMLHeadingElement>) => <h3 className="font-bold text-ink" {...props} />;

const markdownComponents = {
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => <ul className="list-disc space-y-1 pl-5" {...props} />,
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => <ol className="list-decimal space-y-1 pl-5" {...props} />,
  h1: heading,
  h2: heading,
  h3: heading,
  strong: (props: React.HTMLAttributes<HTMLElement>) => <strong className="font-semibold text-ink" {...props} />,
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="rounded-sm bg-surface px-3.5 py-2.5" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="bs-link" target="_blank" rel="noopener noreferrer" {...props} />
  ),
};

export default function AiAssistant({
  book,
  chapter,
  version,
  initialQuestion,
  starterQuestions,
  draft,
  onDraftConsumed,
  onInitialQuestionConsumed,
}: AiAssistantProps) {
  const disclaimerAccepted = useAiDisclaimerAccepted();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [quota, setQuota] = useState<QuotaState | null>(null);
  const [quotaHit, setQuotaHit] = useState(false);
  // Read directly from context, not `useSession`: this component is also
  // mounted inside the /studie flow's AiDock, on routes with no
  // SessionProvider, where the hook throws. Without a provider the status is
  // simply unknown and the proactive guard below never fires - the 401 the
  // API still returns for an anonymous call opens the same dialog.
  const sessionCtx = useContext(SessionContext);
  const signedOut = sessionCtx?.status === 'unauthenticated';
  const [loginPromptOpen, setLoginPromptOpen] = useState(false);
  // True from the first streamed token until the answer ends. The skeleton is
  // for an empty panel; once words are arriving they are the better progress
  // indicator, and showing both would be a placeholder next to the real thing.
  const [streaming, setStreaming] = useState(false);
  const [waitStage, setWaitStage] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lastSentInitialRef = useRef<string | null>(null);

  // Load quota state on mount
  useEffect(() => {
    let cancelled = false;
    fetch('/api/ai/chat')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        setQuota({
          configured: !!data.configured,
          used: data.used ?? 0,
          cap: data.cap ?? FREE_AI_DAILY_CAP,
          unlimited: !!data.unlimited,
        });
        if (!data.unlimited && data.used >= data.cap) setQuotaHit(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Advance the reassurance copy while a request is in flight. Resetting on
  // every change of `loading` means the message disappears the instant the
  // answer lands - nothing here delays anything.
  useEffect(() => {
    if (!loading) {
      setWaitStage(0);
      return;
    }
    const timers = WAIT_STAGES.slice(1).map((stage, i) =>
      setTimeout(() => setWaitStage(i + 1), stage.afterMs),
    );
    return () => timers.forEach(clearTimeout);
  }, [loading]);

  // Auto-scroll on new messages, and when the waiting copy grows a line.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading, waitStage]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      // Signed out, the reader gets the sign-in dialog straight away instead of a request
      // that can only come back 401 - mirrors SpeakButton's guard for
      // voorlezen. The question stays in the composer, untouched.
      if (signedOut) {
        setLoginPromptOpen(true);
        return;
      }

      setError(null);
      setLoading(true);
      setStreaming(false);
      setInput('');
      const history = messages.slice(-10);
      setMessages((prev) => [...prev, { role: 'user', content: trimmed }]);

      // Puts the composer back exactly as the user left it, so a failure costs
      // them the wait but never the typing.
      const undoSend = () => {
        setMessages((prev) => prev.slice(0, -1));
        setInput(trimmed);
      };

      try {
        const res = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: trimmed, history, book, chapter, version }),
        });

        // Only a live generation streams. A cache hit, and every refusal the
        // server can decide before calling Gemini, still answers as one JSON
        // object with its own status code.
        const body = res.body;
        const streamed =
          res.ok && (res.headers.get('content-type') ?? '').includes('ndjson') && !!body;

        if (!streamed || !body) {
          const data = await res.json().catch(() => null);

          if (!res.ok) {
            if (data?.code === 'QUOTA_EXCEEDED') {
              setQuotaHit(true);
              // The moment the limit bites is the moment the offer means
              // something. A Pro reader at the 200 ceiling gets no offer.
              if ((data.cap ?? FREE_AI_DAILY_CAP) < PRO_AI_DAILY_CAP) {
                openProOffer({
                  surface: 'ai_limit',
                  // A personal limit (after the reverse trial) says so in the
                  // server's own words; the offer leads with the reader's numbers.
                  reason: data.personal
                    ? personalLimitReason('ai')
                    : tr("components.study.AiAssistant.je-hebt-je-gratis-ai-vragen", { fREE_AI_DAILY_CAP: data.cap ?? FREE_AI_DAILY_CAP, pRO_AI_DAILY_CAP: PRO_AI_DAILY_CAP }),
                });
              }
              setQuota((q) => (q ? { ...q, used: data.used ?? q.used } : q));
              // Remove the optimistically added user message
              setMessages((prev) => prev.slice(0, -1));
            } else if (res.status === 401) {
              // The session lapsed between the guard above and this request
              // landing - same dialog, not the raw "Niet geauthenticeerd".
              undoSend();
              setLoginPromptOpen(true);
            } else {
              setError(data?.error || tr("components.study.AiAssistant.er-ging-iets-mis-probeer-het"));
              undoSend();
            }
            return;
          }

          setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
          setQuota((q) =>
            q ? { ...q, used: typeof data.used === 'number' ? data.used : q.used } : q,
          );
          if (data.cap !== null && typeof data.used === 'number' && data.used >= data.cap) {
            setQuotaHit(true);
          }
          return;
        }

        const reader = body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let answer = '';
        let started = false;
        let capFromMeta: number | null = null;

        // Appends into the assistant bubble, creating it on the first fragment.
        // Replacing only the last entry keeps the earlier messages
        // referentially stable while tokens arrive.
        const paint = (content: string) => {
          if (!started) {
            started = true;
            setStreaming(true);
            setMessages((prev) => [...prev, { role: 'assistant', content }]);
            return;
          }
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = { role: 'assistant', content };
            return next;
          });
        };

        const apply = (event: StreamEvent) => {
          switch (event.type) {
            case 'meta':
              if (typeof event.cap === 'number') capFromMeta = event.cap;
              if (typeof event.used === 'number') {
                const used = event.used;
                setQuota((q) => (q ? { ...q, used } : q));
              }
              break;
            case 'delta':
              answer += event.text ?? '';
              paint(answer);
              break;
            case 'blocked':
              answer = event.reply ?? '';
              paint(answer);
              if (typeof event.used === 'number') {
                const used = event.used;
                setQuota((q) => (q ? { ...q, used } : q));
              }
              break;
            case 'done':
              if (typeof event.used === 'number') {
                const used = event.used;
                setQuota((q) => (q ? { ...q, used } : q));
                if (capFromMeta !== null && used >= capFromMeta) setQuotaHit(true);
              }
              break;
            case 'error':
              // Words that already arrived are kept: half an answer is worth
              // more than a panel that erases itself and blames the network.
              setError(event.error || tr("components.study.AiAssistant.er-ging-iets-mis-probeer-het"));
              if (!event.partial) undoSend();
              break;
          }
        };

        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          let newline = buffer.indexOf('\n');
          while (newline >= 0) {
            const line = buffer.slice(0, newline).trim();
            buffer = buffer.slice(newline + 1);
            if (line) {
              try {
                apply(JSON.parse(line) as StreamEvent);
              } catch {
                // A malformed line is not worth failing the whole answer over;
                // the terminating event still decides the outcome.
              }
            }
            newline = buffer.indexOf('\n');
          }
        }

        // The connection ended without ever producing a token - a dropped
        // stream rather than a refusal. Hand the question back.
        if (!started) {
          setError(tr("components.study.AiAssistant.er-ging-iets-mis-probeer-het"));
          undoSend();
        }
      } catch {
        setError(tr("components.study.AiAssistant.er-ging-iets-mis-controleer-je"));
        // Only the user's own message is rolled back; a partial answer that
        // already arrived stays on screen.
        setMessages((prev) =>
          prev.length > 0 && prev[prev.length - 1].role === 'user' ? prev.slice(0, -1) : prev,
        );
        setInput(trimmed);
      } finally {
        setLoading(false);
        setStreaming(false);
      }
    },
    [messages, loading, book, chapter, version, signedOut],
  );

  /**
   * Prefills the composer from a verse selection, without sending.
   *
   * Deliberately not auto-sent, unlike `initialQuestion`: picking a verse means
   * "I want to ask something about this", and the user still has to say what.
   */
  useEffect(() => {
    if (!draft) return;
    setInput(draft);
    onDraftConsumed?.();
  }, [draft, onDraftConsumed]);

  // Auto-send the question handed off from the floating popup (once per hand-off).
  useEffect(() => {
    // A handed-off question waits until the warning has been clicked away.
    if (!disclaimerAccepted) return;
    if (!initialQuestion) {
      lastSentInitialRef.current = null;
      return;
    }
    if (lastSentInitialRef.current === initialQuestion) return;
    lastSentInitialRef.current = initialQuestion;
    sendMessage(initialQuestion);
    onInitialQuestionConsumed?.();
  }, [initialQuestion, sendMessage, onInitialQuestionConsumed, disclaimerAccepted]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const autoGrow = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
  };

  const notConfigured = quota !== null && !quota.configured;

  const cap = quota?.cap ?? FREE_AI_DAILY_CAP;
  const canSend = !loading && input.trim().length > 0;

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div ref={scrollRef} className={cn(s.scroll, 'px-5 pb-3 pt-[18px] max-md:px-4')}>
        <div className="mb-3.5 border-b border-line pb-3.5">
          <h2 className="bs-h3 flex items-center gap-2 text-ink">
            <AiAssistantIcon size={19} className="flex-none text-[#0D9488]" />{tr("components.study.AiAssistant.ai-assistent")}</h2>
          <p className="bs-meta mt-[5px]">{rich(tr("components.study.AiAssistant.stel-vragen-over-of-over-de"), { bijbel: book ? refLabel(`${book} ${chapter}`) : tr("components.study.AiAssistant.de-bijbel") })}</p>
        </div>

        {notConfigured && <p className="bs-body">{tr("components.study.AiAssistant.de-ai-assistent-is-momenteel-niet")}</p>}

        {/* Starter questions (empty state) */}
        {!notConfigured && messages.length === 0 && !quotaHit && (
          <div className="flex flex-col gap-2.5">
            {(starterQuestions?.length ? starterQuestions : STARTER_QUESTIONS).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                disabled={loading}
                className="bs-tile mb-0 w-full text-left text-[14.5px] font-semibold text-ink"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-3.5">
          {messages.map((m, i) =>
            m.role === 'user' ? (
              <div key={i} className={cn(s.in, 'flex justify-end')}>
                <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-[16px_16px_4px_16px] bg-teal-dark px-[15px] py-2.5 text-[14.5px] text-white">
                  {m.content}
                </div>
              </div>
            ) : (
              <div key={i} className={cn(s.in, 'flex flex-col items-start')}>
                <div className="bs-body flex max-w-[92%] flex-col gap-[9px] break-words rounded-[16px_16px_16px_4px] bg-line-soft px-4 py-3">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                    {m.content}
                  </ReactMarkdown>
                </div>
                {/* Thumbs once the answer is complete, never under one still streaming. */}
                {!(loading && i === messages.length - 1) && (
                  <AiAnswerThumbs
                    question={messages[i - 1]?.role === 'user' ? messages[i - 1].content : ''}
                    answer={m.content}
                  />
                )}
              </div>
            ),
          )}

          {/* Only until the first words arrive; from then on the text itself
              shows that something is happening. */}
          {loading && !streaming && (
            <div>
              <span className={s.sk} style={{ height: 12 }} />
              <span className={s.sk} style={{ height: 12, width: '92%', marginTop: 8 }} />
              <span className={s.sk} style={{ height: 12, width: '66%', marginTop: 8 }} />
              {/* Keyed on the stage so each new line fades in. */}
              <p key={waitStage} role="status" aria-live="polite" className={cn(s.in, 'bs-small mt-2.5')}>
                {WAIT_STAGES[waitStage].text}
              </p>
            </div>
          )}

          {error && <p role="alert" className="bs-body rounded-sm bg-danger-wash px-4 py-3 text-danger-ink">{error}</p>}
        </div>
      </div>

      {!notConfigured && (
        <div className="relative z-20 flex-none border-t border-line bg-surface px-5 pb-5 pt-2.5 max-md:px-4 max-md:pb-4">
          {quotaHit && !quota?.unlimited ? (
            <AiLimit cap={cap} />
          ) : (
            <>
              {quota && !quota.unlimited && (
                <p className="bs-small bs-num mb-2">{rich(tr("components.study.AiAssistant.van-vragen-vandaag"), { used: quota.used, cap: quota.cap })}</p>
              )}
              <div className="flex items-end gap-2.5">
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    autoGrow();
                  }}
                  onKeyDown={handleKeyDown}
                  maxLength={MAX_MESSAGE_LENGTH}
                  placeholder={tr("components.study.AiAssistant.stel-een-vraag-over-de-bijbel")}
                  aria-label={tr("components.study.AiAssistant.stel-een-vraag-over-de-bijbel-2")}
                  disabled={loading}
                  className="bs-field min-h-[47px] min-w-0 flex-1 resize-none text-[14.5px] text-ink placeholder:text-ink-faint disabled:opacity-60 max-md:text-[16px]"
                />
                <button
                  type="button"
                  onClick={() => sendMessage(input)}
                  disabled={!canSend}
                  aria-label={tr("components.study.AiAssistant.versturen")}
                  className={btn(canSend ? 'p' : 'off', 'md', false, 'w-12 flex-none px-0')}
                >
                  {loading ? <Loader2 size={19} className="animate-spin motion-reduce:animate-none" aria-hidden /> : <Send size={19} aria-hidden />}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      <AiDisclaimerDialog open={disclaimerAccepted === false} />
      <AiLoginDialog open={loginPromptOpen} onClose={() => setLoginPromptOpen(false)} />
    </div>
  );
}

/** The day's questions are used up. Counted like every other Pro prompt. */
function AiLimit({ cap }: { cap: number }) {
  const body = tr("components.study.AiAssistant.je-hebt-je-voor-vandaag-gesteld", { vragen: cap === 1 ? tr("components.study.AiAssistant.gratis-vraag") : tr("components.study.AiAssistant.gratis-vragen", { cap: cap }), pRO_AI_DAILY_CAP: PRO_AI_DAILY_CAP });
  const reported = useRef(false);
  useEffect(() => {
    if (reported.current) return;
    reported.current = true;
    track('paywall_hit', { surface: 'ai_limit' });
  }, []);

  return (
    <div className="px-2.5 pt-1.5 text-center">
      <h3 className="bs-h3 text-ink">{tr("components.study.AiAssistant.dagelijkse-limiet-bereikt")}</h3>
      <p className="bs-meta mx-auto mb-3 mt-1 max-w-[380px]">{body}</p>
      <button
        type="button"
        onClick={() => {
          trackNow('paywall_cta_clicked', { surface: 'ai_limit' });
          openProOffer({ surface: 'ai_limit', reason: body });
        }}
        className="bs-btn bs-btn-pro"
      >{tr("components.study.AiAssistant.meer-vragen-met-pro")}</button>
    </div>
  );
}

/**
 * What a reader whose session ended sees on asking the AI-assistant a question.
 *
 * The chat and quota endpoints both refuse an anonymous caller with a plain
 * 401, which used to reach the reader as the raw "Niet geauthenticeerd" text
 * inside the amber error panel - a fault report for something that is not a
 * fault. This says what is going on and offers the way in, mirroring
 * SpeakButton's `SpeakLoginDialog` for the same situation on voorlezen.
 *
 * Built on the Radix dialog primitives directly rather than the generic
 * `Modal` wrapper, for the lighter scrim and a z-index above the /studie
 * flow's own overlays (the AiDock backdrop and panel sit at z-40/z-50).
 */
function AiLoginDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  // The path to return to, read when the dialog opens so it includes the
  // query (chapter, translation). app/inloggen passes it through safeRedirect.
  const [next, setNext] = useState('/');
  useEffect(() => {
    if (open && typeof window !== 'undefined') {
      setNext(window.location.pathname + window.location.search);
    }
  }, [open]);
  const target = encodeURIComponent(next);

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogPortal>
        <DialogOverlay className="z-[80] bg-slate-900/50 backdrop-blur-[2px]" />
        <DialogPrimitive.Content
          className="bs-modal fixed left-1/2 top-1/2 z-[80] w-[calc(100%-2rem)] max-w-[400px] -translate-x-1/2 -translate-y-1/2 outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 motion-reduce:animate-none"
        >
          <div className="flex items-start gap-3">
            <DialogTitle className="bs-h2 flex-1 text-ink">{tr("components.study.AiAssistant.log-in-om-de-ai-assistent")}</DialogTitle>
            <DialogClose className="bs-icon-btn -mr-2 -mt-2 flex-none" aria-label={tr("components.study.AiAssistant.sluiten")}>
              <X size={20} aria-hidden />
            </DialogClose>
          </div>
          <DialogDescription className="bs-body mt-2">{tr("components.study.AiAssistant.met-een-gratis-account-stel-je")}</DialogDescription>
          <div className="mt-5 flex justify-end gap-2.5">
            <DialogClose asChild>
              <button type="button" className={btn('s')}>{tr("components.study.AiAssistant.annuleren")}</button>
            </DialogClose>
            <Link href={`/inloggen?next=${target}`} onClick={onClose} className={btn('p')}>{tr("components.study.AiAssistant.inloggen")}</Link>
          </div>
          <p className="bs-meta mt-4 text-right">{rich(tr("components.study.AiAssistant.nog-geen-account"), { link: <Link href={`/registreren?next=${target}`} onClick={onClose} className="bs-link">{tr("components.study.AiAssistant.gratis-registreren")}</Link> })}
          </p>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
