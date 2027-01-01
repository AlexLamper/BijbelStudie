import { tr } from "./i18n";
import type { NextAuthOptions } from "next-auth";
import { expireOwnCompIfDue } from "./compedPro";
import { pendingProGift, type ProGiftNotice } from "./proGift";
import { decode as defaultDecode, encode as defaultEncode } from "next-auth/jwt";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import connectMongoDB from "./mongodb";
import User from "../models/User";
import { isAdminEmail } from "./adminEmails";
import { resolveIsPro } from "./mobilePremium";
import { emailMatchFilters, findUserByEmail, normaliseEmail } from "./userLookup";
import { recordPlatformSeen } from "./clientPlatform";
import { touchReverseTrial } from "./reverseTrial";
import { checkLogin } from "./signupGuard";
import {
  TRIAL_ACCOUNT_FIELDS,
  accountLimits,
  applyTouch,
  isCompOnly,
  isNothing,
  trialState,
  trialSummary,
  type TrialAccountFields,
} from "./reverseTrialRules";

/** How long a website session lasts without a visit: a year. */
export const SESSION_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID ?? "",
      clientSecret: process.env.GOOGLE_SECRET ?? "",
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: tr("lib.authOptions.email"), type: "email" },
        password: { label: tr("lib.authOptions.password"), type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) return null;
        if (typeof credentials.email !== "string" || typeof credentials.password !== "string") return null;
        try {
          // A blocked guesser gets the same answer as a wrong password.
          if (!(await checkLogin(req?.headers ?? {}, credentials.email))) return null;
          await connectMongoDB();
          const user = await findUserByEmail(credentials.email);
          if (!user || !user.password) return null;
          const valid = await bcrypt.compare(credentials.password, user.password);
          if (!valid) return null;
          return { id: user._id.toString(), name: user.name, email: user.email, image: user.image };
        } catch {
          return null;
        }
      },
    }),
  ],

  pages: {
    signIn: "/inloggen",
    error: "/inloggen",
  },

  secret: process.env.NEXTAUTH_SECRET,

  // A year, sliding: the session cookie is re-issued with a fresh year
  // whenever the site reads the session (every page load does, through
  // `/api/auth/session`), at most once a day (`updateAge`). Someone who visits
  // at least once a year is never signed out. The default was 30 days.
  session: {
    strategy: "jwt",
    maxAge: SESSION_MAX_AGE_SECONDS,
    updateAge: 24 * 60 * 60,
  },

  // Silently discard stale/corrupt JWT cookies instead of throwing errors
  jwt: {
    maxAge: SESSION_MAX_AGE_SECONDS,
    async encode(params) {
      return defaultEncode(params);
    },
    async decode(params) {
      try {
        return await defaultDecode(params);
      } catch {
        // Old cookie encrypted with a different secret - treat as no session
        return null;
      }
    },
  },

  callbacks: {
    /**
     * Applies a rename to the token itself when the client calls
     * `update({ name })`. The session callback below already overrides the name
     * it hands to the app, but `getToken()` reads the raw token - middleware and
     * the mobile API routes go through it - so leaving the claim stale would let
     * the two disagree about who the user is.
     */
    async jwt({ token, trigger, session: update }) {
      if (trigger === "update") {
        const next = (update as { name?: unknown } | undefined)?.name;
        if (typeof next === "string" && next.trim()) token.name = next.trim();
      }
      return token;
    },

    async signIn({ user, profile }) {
      try {
        if (!user.email) return false;
        await connectMongoDB();
        // Case-insensitive: a Google sign-in must find the account created by
        // a credentials registration with different casing, not shadow-create
        // a second one.
        const existingUser = await findUserByEmail(user.email);
        if (!existingUser) {
          await User.create({
            name: user.name || profile?.name || tr("lib.authOptions.gebruiker"),
            email: normaliseEmail(user.email),
            image: user.image || "",
            bio: "",
            signupPlatform: "web",
          });
        }
        return true;
      } catch (error) {
        console.error("Fout bij inloggen:", error);
        return false;
      }
    },

    async session({ session }) {
      if (session.user?.email) {
        try {
          await connectMongoDB();
          // This runs on every session read - once per page render and once per
          // API call - so it fetches only the fields it uses instead of
          // hydrating the whole user document.
          type SessionUserRow = {
            _id: unknown;
            name?: string;
            image?: string | null;
            isAdmin?: boolean;
            subscribed?: boolean;
            storePremium?: boolean;
            preferences?: { onboardingCompleted?: boolean; studyStyle?: string };
            proGiftNotice?: ProGiftNotice | null;
          } & TrialAccountFields;
          const fields =
            "name image isAdmin subscribed storePremium preferences.onboardingCompleted preferences.studyStyle proGiftNotice " +
            TRIAL_ACCOUNT_FIELDS;
          // Case-insensitive, the same two filters findUserByEmail tries. A
          // plain `{ email: session.user.email }` is case-SENSITIVE, so an
          // account whose stored address was written before emails were
          // normalised found nobody here - and "nobody" is indistinguishable
          // from "a brand-new account" in the fields below.
          const [exactFilter, insensitiveFilter] = emailMatchFilters(session.user.email);
          let user =
            (await User.findOne(exactFilter).select(fields).lean<SessionUserRow>()) ??
            (await User.findOne(insensitiveFilter).select(fields).lean<SessionUserRow>());
          // A gift ("1 maand Pro cadeau", an invite week) past its end date
          // ends here, on read, instead of in a daily job.
          if (user && (await expireOwnCompIfDue(user))) {
            user = { ...user, subscribed: false, compedProUntil: null };
          }
          if (user) {
            // The reverse trial counts website visits as active days. Almost
            // always a no-op; on the first visit of a day it records the day
            // (or starts / closes the trial) and the row is patched in place,
            // so Pro below is already right for this very render.
            const plan = await touchReverseTrial(user, { platform: "web" });
            if (!isNothing(plan)) user = applyTouch(user, plan, new Date());
          }
          if (user) {
            // Everything below was read from the account, so it may be trusted
            // to mean what it says. Without this flag an absent field is
            // ambiguous: `onboardingCompleted` is undefined both for an account
            // that has never answered the questions AND for one whose lookup
            // threw or found nothing, and the second case is what re-opened the
            // five-step first-run flow over a returning user's page. The gate
            // in lib/onboardingGate.ts reads this, not the bare flag.
            session.user.profileResolved = true;
            session.user.id = String(user._id);
            // The display name is read from Mongo rather than taken from the
            // JWT. Nothing refreshes a token's `name` claim, so after a rename
            // on /profiel the navbar and the dashboard greeting went on showing
            // whatever the name was at sign-in - until the user signed out and
            // back in. This is one more field on a query that already runs.
            if (user.name) session.user.name = user.name;
            // Likewise the photo: it changes on an upload or a removal, here or
            // in the app, and the JWT's `picture` claim never would.
            session.user.image = user.image || null;
            const isAdmin = user.isAdmin || isAdminEmail(session.user.email) || false;
            session.user.isAdmin = isAdmin;
            // Store purchases count here too. `subscribed` alone is the Stripe
            // flag, so someone who bought BijbelStudie Pro in the iOS app was
            // Pro on their phone and paywalled on the website with the same
            // account. `resolveIsPro` is the same helper /api/v1/me uses, so
            // the two surfaces cannot disagree about who has paid.
            session.user.isSubscribed = resolveIsPro(user, isAdmin);
            // The reverse trial and the limits this account has right now, for
            // the paywall, the recap and the gates that mirror the routes.
            const now = new Date();
            const trial = user.reverseTrial ?? null;
            session.user.trial = trialSummary(trial, session.user.isSubscribed, now);
            // A week or month given from /beheer, not opened yet.
            session.user.proGift = pendingProGift(user, now);
            // Pro that is nothing but the reverse trial: the pricing page keeps
            // the plans on offer instead of saying "je huidige plan".
            session.user.proIsTrial =
              session.user.isSubscribed && !isAdmin && isCompOnly(user) && trialState(trial, now) === "active";
            session.user.limits = accountLimits(trial, session.user.isSubscribed, now);
            session.user.onboardingCompleted = user.preferences?.onboardingCompleted || false;
            // Onboarding's guided-vs-self answer. It rides along on this query
            // - which the root layout already runs on every render - so the
            // sidebar can be ordered correctly in the server-rendered HTML
            // instead of rearranging itself once a client fetch comes back.
            // Left undefined when unanswered; the reader defaults it.
            if (user.preferences?.studyStyle) session.user.studyStyle = user.preferences.studyStyle;
            // Only a website cookie reaches this callback - the apps send a
            // bearer token, read through getToken() - so this is "used the
            // website". Throttled to one write an hour inside the helper.
            await recordPlatformSeen(user._id, "web");
          }
        } catch {
          // Non-critical - return session without extra fields
        }
      }
      return session;
    },
  },
};
