"use client";

import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { normaliseReferralCode, REFERRAL_REWARD_DAYS } from "../../lib/referralRules";
import { forgetInviteCode, rememberInviteCode } from "../../lib/inviteStorage";

const TEAL = "#0D9488";

/** "ABCD2345" → "ABCD 2345", easier to read over from one screen to another. */
function spaced(code: string): string {
  return `${code.slice(0, 4)} ${code.slice(4)}`;
}

/**
 * The code-dependent half of /uitnodiging.
 *
 * Signed out: keep the code in this browser and send the visitor to sign up;
 * components/referral/ReferralClaim.tsx uses it once the account exists. The
 * code is also shown, for a visitor who would rather sign up in the app, where
 * it is typed in under Profiel.
 *
 * Signed in: offer to use it right here - the global claimer only runs when a
 * page first loads, which for this visitor has already happened.
 */
export default function InviteDetails() {
  const params = useSearchParams();
  const code = normaliseReferralCode(params.get("code"));
  // Needs the SessionProvider that app/uitnodiging/page.tsx mounts: the root
  // layout has none, and without one this returns undefined in a production
  // build.
  const { status, update } = useSession();
  const router = useRouter();
  const [claiming, setClaiming] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  // The page is force-static, and a static render gets empty search params, so
  // the served HTML cannot know the code. Rendering before mount would put
  // "Deze uitnodiging klopt niet" in the HTML of every valid link and then fail
  // hydration once the browser read the real code; nothing is drawn until the
  // browser has it.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (code && status === "unauthenticated") rememberInviteCode(code);
  }, [code, status]);

  async function claimHere() {
    if (!code) return;
    setClaiming(true);
    try {
      const res = await fetch("/api/v1/referral/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = (await res.json().catch(() => null)) as { granted?: boolean; message?: string } | null;
      if (res.ok) {
        forgetInviteCode();
        setResult({
          ok: true,
          message:
            data?.granted === false && data.message ? data.message : tr("app.uitnodiging.InviteDetails.je-week-pro-is-gestart-veel"),
        });
        await update();
        router.refresh();
      } else {
        setResult({ ok: false, message: data?.message ?? tr("app.uitnodiging.InviteDetails.dat-lukte-niet-probeer-het-later") });
      }
    } catch {
      setResult({ ok: false, message: tr("app.uitnodiging.InviteDetails.dat-lukte-niet-probeer-het-later") });
    } finally {
      setClaiming(false);
    }
  }

  if (!mounted) return null;

  if (!code) {
    return (
      <>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-ink">{tr("app.uitnodiging.InviteDetails.deze-uitnodiging-klopt-niet")}</h1>
        <p className="mx-auto mt-2 text-sm leading-relaxed text-ink-muted">{tr("app.uitnodiging.InviteDetails.de-link-is-niet-compleet-of")}</p>
        <Link
          href="/registreren"
          className="press mt-8 inline-flex h-12 w-full items-center justify-center rounded-xl text-[15px] font-semibold text-white no-underline"
          style={{ backgroundColor: TEAL }}
        >{tr("app.uitnodiging.InviteDetails.gratis-account-maken")}</Link>
      </>
    );
  }

  return (
    <>
      <h1 className="mt-5 text-2xl font-bold tracking-tight text-ink">{tr("app.uitnodiging.InviteDetails.je-bent-uitgenodigd")}</h1>
      <p className="mx-auto mt-2 text-sm leading-relaxed text-ink-muted">{rich(tr("app.uitnodiging.InviteDetails.maak-een-gratis-account-aan-bij"), { span: <span style={{ color: TEAL }}>{tr("app.uitnodiging.InviteDetails.studie")}</span>, dagen: REFERRAL_REWARD_DAYS === 7 ? tr("app.uitnodiging.InviteDetails.een-week") : tr("app.uitnodiging.InviteDetails.dagen", { rEFERRAL_REWARD_DAYS: REFERRAL_REWARD_DAYS }) })}</p>

      {status === "authenticated" ? (
        <div className="mt-8">
          {result ? (
            <p className={`text-sm font-semibold ${result.ok ? "text-teal" : "text-ink-muted"}`} role="status">
              {result.message}
            </p>
          ) : (
            <button
              type="button"
              onClick={claimHere}
              disabled={claiming}
              data-track="referral_claim_web"
              className="press inline-flex h-12 w-full items-center justify-center rounded-xl text-[15px] font-semibold text-white disabled:opacity-60"
              style={{ backgroundColor: TEAL }}
            >
              {claiming ? tr("app.uitnodiging.InviteDetails.bezig") : tr("app.uitnodiging.InviteDetails.uitnodiging-gebruiken")}
            </button>
          )}
          <Link
            href="/dashboard"
            className="mt-4 inline-block text-sm font-semibold no-underline"
            style={{ color: TEAL }}
          >{tr("app.uitnodiging.InviteDetails.naar-je-dashboard")}</Link>
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-stretch gap-3">
          <Link
            href="/registreren"
            data-track="referral_invite_register"
            className="press inline-flex h-12 w-full items-center justify-center rounded-xl text-[15px] font-semibold text-white no-underline"
            style={{ backgroundColor: TEAL }}
          >{tr("app.uitnodiging.InviteDetails.gratis-account-maken")}</Link>
          <Link
            href="/inloggen"
            className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-line bg-surface text-sm font-semibold text-ink no-underline"
          >{tr("app.uitnodiging.InviteDetails.ik-heb-net-een-account-gemaakt")}</Link>
        </div>
      )}

      <div className="mt-10 rounded-xl border border-line bg-surface px-4 py-4">
        <p className="text-[12px] font-medium uppercase tracking-wide text-ink-faint">{tr("app.uitnodiging.InviteDetails.je-uitnodigingscode")}</p>
        <p className="mt-1 text-xl font-bold tracking-[0.12em] text-ink tabular-nums">{spaced(code)}</p>
        <p className="mt-2 text-[12.5px] leading-relaxed text-ink-muted">{tr("app.uitnodiging.InviteDetails.liever-de-app-maak-daar-een")}</p>
      </div>

      <p className="mt-6 text-[12px] leading-relaxed text-ink-faint">{tr("app.uitnodiging.InviteDetails.de-week-pro-stopt-vanzelf-je")}</p>
    </>
  );
}
