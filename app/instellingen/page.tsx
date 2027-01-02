"use client"

import { tr, rich } from "../../lib/i18n";
import { useEffect, useState } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { ChevronDown, ChevronRight, Loader2, Minus, Monitor, Moon, Plus, Sun } from "lucide-react"
import { useGeneralSettings } from "../../hooks/useGeneralSettings"
import { useReadingPreferences } from "../../hooks/useReadingPreferences"
import { Switch } from "../../components/ui/switch"
import { CLOUD_VOICES } from "../../lib/cloudVoices"
import { useIsPro } from "../../hooks/useIsPro"
import { openProOffer } from "../../lib/proOffer"
import SubscriptionSection from "../../components/settings/SubscriptionSection"
import PublicProfileSection from "../../components/settings/PublicProfileSection"
import VriendenkringSection from "../../components/settings/VriendenkringSection"
import { VRIENDENKRING_SECTION } from "../../components/settings/vriendenkringCopy"
import PasswordSection from "../../components/settings/PasswordSection"
import DeleteAccountSection from "../../components/settings/DeleteAccountSection"
import FeedbackPromptsSetting from "../../components/settings/FeedbackPromptsSetting"
import RetentionSettings from "../../components/settings/RetentionSettings"
import AppShell from "../../components/shell/AppShell"
import { INSTELLINGEN_SECTIES, INTENT_EVENT, consumeHash, readIntent, scrollToSetting, settingHash, writeParam } from "../../lib/commands/deepLink"
import { Skeleton } from "../../components/kit/primitives"
import { ConfirmDialog } from "../../components/ui/ConfirmDialog"
import RankingToggle from "../../components/ranking/RankingToggle"
import { APP_STORE_URL } from "../../lib/appStore"
import { DEFAULT_BIBLE, HAS_COMMENTARIES, HAS_IMPRINT, siteBibleChoices } from "../../lib/i18n/content"
import { CONTENT_LANG } from "../../lib/i18n/locale"

interface OptionItem { id: string; name: string; language?: string }

const ALL_VERSIONS: OptionItem[] = [
  // Nederlands
  { id: 'statenvertaling',      name: tr("app.instellingen.page.statenvertaling"),         language: 'nl' },
  { id: 'hsv',                  name: tr("app.instellingen.page.herziene-statenvertaling"), language: 'nl' },
  { id: 'openvertaling',        name: 'OpenVertaling',           language: 'nl' },
  { id: 'canisiusbijbel',       name: tr("app.instellingen.page.canisiusvertaling"),       language: 'nl' },
  { id: 'heilige_schrift_1917', name: tr("app.instellingen.page.de-heilige-schrift"),      language: 'nl' },
  // English
  { id: 'kjv',       name: tr("app.instellingen.page.king-james-version"),        language: 'en' },
  { id: 'asv',       name: tr("app.instellingen.page.american-standard-version"), language: 'en' },
  { id: 'net',       name: tr("app.instellingen.page.net-bible"),                 language: 'en' },
  { id: 'web',       name: tr("app.instellingen.page.world-english-bible"),       language: 'en' },
  { id: 'geneva',    name: tr("app.instellingen.page.geneva-bible-1599"),       language: 'en' },
  { id: 'coverdale', name: tr("app.instellingen.page.coverdale-bible-1535"),    language: 'en' },
]
const AVAILABLE_VERSIONS = siteBibleChoices(ALL_VERSIONS, (b): OptionItem => b)

const LANGUAGE_LABELS: Record<string, string> = {
  nl: tr("app.instellingen.page.nederlands"),
  en: tr("app.instellingen.page.english"),
  de: tr("app.instellingen.page.deutsch"),
  af: tr("app.instellingen.page.afrikaans"),
}

const FONT_SIZES = ["sm", "base", "lg", "xl"] as const

/** The stored value is an internal token; the row shows the Dutch word for it. */
const FONT_SIZE_LABELS: Record<string, string> = {
  sm: tr("app.instellingen.page.klein"),
  base: tr("app.instellingen.page.normaal"),
  lg: tr("app.instellingen.page.groot"),
  xl: tr("app.instellingen.page.extra-groot"),
}

const FONT_FAMILIES = [
  { value: "serif", label: tr("app.instellingen.page.schreef") },
  { value: "sans", label: tr("app.instellingen.page.schreefloos") },
  { value: "mono", label: tr("app.instellingen.page.monospaced") },
] as const
const LINE_HEIGHTS = [
  { value: "normal", label: tr("app.instellingen.page.compact") },
  { value: "relaxed", label: tr("app.instellingen.page.normaal") },
  { value: "loose", label: tr("app.instellingen.page.ruim") },
] as const
const LETTER_SPACINGS = [
  { value: "tight", label: tr("app.instellingen.page.strak") },
  { value: "normal", label: tr("app.instellingen.page.normaal") },
  { value: "wide", label: tr("app.instellingen.page.breed") },
] as const

// Fallback verse text per translation in case fetch fails
const FALLBACK_VERSE: Record<string, string> = {
  statenvertaling: tr("app.instellingen.page.want-alzo-lief-heeft-god-de"),
  canisiusbijbel: tr("app.instellingen.page.want-god-had-de-wereld-zo"),
  heilige_schrift_1917: tr("app.instellingen.page.want-alzo-lief-heeft-god-de-2"),
}

/** A closing line of explanation under a panel's rows. */
const FOOTNOTE = "bs-meta py-[14px] last:pb-0"

type Section = "lezen" | "meldingen" | "vriendenkring" | "account" | "abonnement" | "over"

/**
 * The section buttons across the top of the page.
 *
 * The design draws seven: Weergave · Leesweergave · Meldingen · Account ·
 * Abonnement · Privacy · Over. Five are here. Weergave (the theme) was folded
 * into Leesweergave as its first card - one control did not earn its own
 * button. Privacy has no settings of its own
 * on the web - the one privacy control that exists is "Openbaar profiel", which
 * belongs to the account and therefore sits under Account, and the policy
 * itself is a page, which is under Over with the other documents. Say the word
 * and it can become a seventh button that repeats those two.
 *
 * Vriendenkring is its own button rather than a card under Account: it is what
 * other people can see of you and find you by, which is a different question
 * from your password, and it is the one section somebody opens
 * on purpose after a verzoek arrives.
 */
const SECTIONS: { id: Section; label: string }[] = [
  { id: "lezen", label: tr("app.instellingen.page.leesweergave") },
  { id: "meldingen", label: tr("app.instellingen.page.meldingen") },
  { id: "vriendenkring", label: tr("app.instellingen.page.vriendenkring") },
  { id: "account", label: tr("app.instellingen.page.account") },
  { id: "abonnement", label: tr("app.instellingen.page.abonnement") },
  { id: "over", label: tr("app.instellingen.page.over") },
]

/**
 * /instellingen.
 *
 * The sections are a row of tabs ABOVE the panels rather than a list down the
 * left, and only the chosen one is drawn. Beside them is a 360 px rail with the
 * live reading preview and the reset - the preview is a result, not a setting,
 * so it belongs next to the controls rather than among them.
 *
 * Nothing about what this page reads or writes moved: the same
 * /api/v1/preferences GET and PATCH for the reminder, the same
 * /api/commentaries, the same /api/bible/chapter preview fetch, and the same
 * `useGeneralSettings` / `useReadingPreferences` writes behind every control.
 */
export default function SettingsPage() {
  const { settings, updateSettings, loading: settingsLoading } = useGeneralSettings()
  const isPro = useIsPro()
  const { preferences, updatePreferences } = useReadingPreferences()
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [section, setSection] = useState<Section>("lezen")
  const [commentaries, setCommentaries] = useState<OptionItem[]>([])
  const [commentariesLoading, setCommentariesLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [previewVerse, setPreviewVerse] = useState<string>("")
  const [previewLoading, setPreviewLoading] = useState(false)
  const [reminderEnabled, setReminderEnabled] = useState(false)
  const [reminderMinutes, setReminderMinutes] = useState(480)

  useEffect(() => setMounted(true), [])

  // Deep links (command palette): ?sectie=<tab> picks the tab, #instelling-*
  // scrolls to that control. Read on mount and again on INTENT_EVENT, because
  // a push to /instellingen while already here does not remount the page.
  useEffect(() => {
    function applyIntent() {
      const sectie = readIntent("sectie", INSTELLINGEN_SECTIES)
      if (sectie) setSection(sectie)
      const anchor = settingHash()
      if (anchor) {
        // Consumed once acted on: the mount read and the palette's event can
        // both arrive for one navigation, and must not scroll and flash twice.
        consumeHash()
        void scrollToSetting(anchor)
      }
    }
    applyIntent()
    window.addEventListener(INTENT_EVENT, applyIntent)
    return () => window.removeEventListener(INTENT_EVENT, applyIntent)
  }, [])

  // The reminder lives on the server so the phone and the browser agree on it;
  // the notification itself is still scheduled locally by the app.
  useEffect(() => {
    fetch("/api/v1/preferences")
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (!data?.preferences) return
        setReminderEnabled(Boolean(data.preferences.reminderEnabled))
        if (typeof data.preferences.reminderMinutes === "number") {
          setReminderMinutes(data.preferences.reminderMinutes)
        }
      })
      .catch(() => {})
  }, [])

  function saveReminder(next: { reminderEnabled?: boolean; reminderMinutes?: number }) {
    if (next.reminderEnabled !== undefined) setReminderEnabled(next.reminderEnabled)
    if (next.reminderMinutes !== undefined) setReminderMinutes(next.reminderMinutes)

    void fetch("/api/v1/preferences", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...next,
        reminderTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      }),
    }).catch(() => {})
  }

  const reminderTime = `${String(Math.floor(reminderMinutes / 60)).padStart(2, "0")}:${String(reminderMinutes % 60).padStart(2, "0")}`

  useEffect(() => {
    if (HAS_COMMENTARIES) fetch("/api/commentaries")
      .then(r => r.ok ? r.json() : [])
      .then((c) => setCommentaries(c))
      .catch(() => {})
      .finally(() => setCommentariesLoading(false))
  }, [])

  // Fetch preview verse when translation changes
  useEffect(() => {
    if (!settings.translation || settingsLoading) return
    setPreviewLoading(true)
    fetch(`/api/bible/chapter?version=${settings.translation}&book=Johannes&chapter=3`)
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        const verse = data?.["16"] || FALLBACK_VERSE[settings.translation] || data?.verses?.["16"] || ""
        setPreviewVerse(verse)
      })
      .catch(() => setPreviewVerse(FALLBACK_VERSE[settings.translation] || ""))
      .finally(() => setPreviewLoading(false))
  }, [settings.translation, settingsLoading])

  function adjustFontSize(delta: number) {
    const idx = FONT_SIZES.indexOf(preferences.fontSize as (typeof FONT_SIZES)[number])
    const next = Math.max(0, Math.min(FONT_SIZES.length - 1, idx + delta))
    updatePreferences({ fontSize: FONT_SIZES[next] })
  }

  function resetReadingPrefs() {
    setConfirmReset(false)
    updatePreferences({
      fontSize: "base",
      fontFamily: "serif",
      lineHeight: "relaxed",
      letterSpacing: "normal",
      highContrast: false,
      showVerseNumbers: true,
    })
  }

  const activeVersion = AVAILABLE_VERSIONS.find(v => v.id === settings.translation)
  const activeCommentary = commentaries.find(c => c.id === settings.commentary)

  return (
    <AppShell title={tr("app.instellingen.page.instellingen")}>
      <div className="flex flex-col gap-[22px]">
        {/* The sections, as tabs above the panels. */}
        <div className="bs-tabs flex-none max-md:overflow-x-auto max-md:overflow-y-hidden" role="tablist" aria-label={tr("app.instellingen.page.instellingen")}>
          {SECTIONS.map(item => {
            const active = item.id === section
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSection(item.id)
                  writeParam("sectie", item.id)
                }}
                className={`flex-none whitespace-nowrap ${active ? "bs-on" : ""}`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {/* Below lg the rail drops under the panels, full width. */}
        <div className="grid items-start gap-[22px] [grid-template-columns:minmax(0,1fr)] lg:[grid-template-columns:minmax(0,1fr)_360px]">
          {/* ── The panels ───────────────────────────────────────── */}
          <div className="flex min-w-0 flex-col gap-[14px]">
            {section === "lezen" && (
              <SectionCard title={tr("app.instellingen.page.weergave")}>
                <Row id="instelling-thema" label={tr("app.instellingen.page.thema")} hint={tr("app.instellingen.page.volgt-je-systeem-als-je-systeem")}>
                  {mounted && (
                    <div className="bs-seg" role="group" aria-label={tr("app.instellingen.page.thema")}>
                      {[
                        { value: "light", label: tr("app.instellingen.page.licht"), icon: Sun },
                        { value: "dark", label: tr("app.instellingen.page.donker"), icon: Moon },
                        { value: "system", label: tr("app.instellingen.page.systeem"), icon: Monitor },
                      ].map(opt => {
                        const active = theme === opt.value
                        const Icon = opt.icon
                        return (
                          <button
                            key={opt.value}
                            onClick={() => setTheme(opt.value)}
                            aria-pressed={active}
                            className={`!gap-1.5 ${active ? "bs-on" : ""}`}
                          >
                            <Icon size={15} aria-hidden /> {opt.label}
                          </button>
                        )
                      })}
                    </div>
                  )}
                </Row>
                <Row label={tr("app.instellingen.page.huidig-thema")} hint={tr("app.instellingen.page.wat-de-app-op-dit-moment")}>
                  {mounted && (
                    <p className="font-bold text-ink">
                      {resolvedTheme === "dark" ? tr("app.instellingen.page.donker") : tr("app.instellingen.page.licht")}
                    </p>
                  )}
                </Row>
              </SectionCard>
            )}

            {section === "lezen" && (
              <>
                <SectionCard title={tr("app.instellingen.page.bijbel-commentaren")}>
                  <Row
                    id="instelling-vertaling"
                    label={tr("app.instellingen.page.standaard-bijbelvertaling")}
                    hint={tr("app.instellingen.page.wordt-geopend-als-je-een-nieuw")}
                  >
                    <NativeSelect
                      value={settings.translation}
                      onChange={(val) => updateSettings({ translation: val })}
                      disabled={settingsLoading}
                      options={AVAILABLE_VERSIONS.map(v => ({ value: v.id, label: v.name }))}
                      groups={(() => {
                        const byLang = new Map<string, OptionItem[]>()
                        for (const v of AVAILABLE_VERSIONS) {
                          const lang = v.language || 'nl'
                          if (!byLang.has(lang)) byLang.set(lang, [])
                          byLang.get(lang)!.push(v)
                        }
                        const order = [...new Set([CONTENT_LANG, 'nl', 'en', 'de', 'af'])]
                        return [...byLang.keys()]
                          .sort((a, b) => order.indexOf(a) - order.indexOf(b))
                          .map(lang => ({
                            label: LANGUAGE_LABELS[lang] || lang.toUpperCase(),
                            options: byLang.get(lang)!.map(v => ({ value: v.id, label: v.name })),
                          }))
                      })()}
                      fallbackLabel={settingsLoading ? tr("app.instellingen.page.laden") : tr("app.instellingen.page.selecteer-vertaling")}
                      ariaLabel={tr("app.instellingen.page.standaard-bijbelvertaling")}
                    />
                  </Row>

                  {HAS_COMMENTARIES && <Row
                    id="instelling-commentaar"
                    label={tr("app.instellingen.page.standaard-commentaar")}
                    hint={tr("app.instellingen.page.wordt-geladen-naast-de-tekst-voor")}
                  >
                    <NativeSelect
                      value={settings.commentary}
                      onChange={(val) => updateSettings({ commentary: val })}
                      disabled={settingsLoading || commentariesLoading}
                      options={commentaries.map(c => ({ value: c.id, label: c.name }))}
                      fallbackLabel={settingsLoading || commentariesLoading ? tr("app.instellingen.page.laden") : tr("app.instellingen.page.selecteer-commentaar")}
                      ariaLabel={tr("app.instellingen.page.standaard-commentaar")}
                    />
                  </Row>}

                  {settings.translation === DEFAULT_BIBLE && !settingsLoading && (
                    <p className={FOOTNOTE}>{rich(tr("app.instellingen.page.de-is-de-standaard-vertaling-hierin"), { strong: <strong className="font-semibold text-ink">{tr("app.instellingen.page.statenvertaling")}</strong> })}</p>
                  )}
                </SectionCard>

                <SectionCard title={tr("app.instellingen.page.leesweergave")}>
                  <Row id="instelling-tekstgrootte" label={tr("app.instellingen.page.tekstgrootte")} hint={tr("app.instellingen.page.huidig", { fontSize: FONT_SIZE_LABELS[preferences.fontSize] || preferences.fontSize })}>
                    <div className="bs-seg items-center" role="group" aria-label={tr("app.instellingen.page.tekstgrootte")}>
                      <button
                        type="button"
                        onClick={() => adjustFontSize(-1)}
                        disabled={preferences.fontSize === FONT_SIZES[0]}
                        aria-label={tr("app.instellingen.page.tekstgrootte-verkleinen")}
                        className="!w-8 !px-0 !text-ink disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <Minus size={16} strokeWidth={2.4} aria-hidden />
                      </button>
                      <span aria-hidden className="!w-[46px] !px-0 select-none font-serif text-lg font-medium !text-ink">{tr("app.instellingen.page.aa")}</span>
                      <button
                        type="button"
                        onClick={() => adjustFontSize(1)}
                        disabled={preferences.fontSize === FONT_SIZES[FONT_SIZES.length - 1]}
                        aria-label={tr("app.instellingen.page.tekstgrootte-vergroten")}
                        className="!w-8 !px-0 !text-ink disabled:cursor-not-allowed disabled:opacity-30"
                      >
                        <Plus size={16} strokeWidth={2.4} aria-hidden />
                      </button>
                    </div>
                  </Row>

                  <Row id="instelling-regelafstand" label={tr("app.instellingen.page.regelafstand")}>
                    <SegmentedControl
                      label={tr("app.instellingen.page.regelafstand")}
                      value={preferences.lineHeight}
                      onChange={(v) => updatePreferences({ lineHeight: v })}
                      options={LINE_HEIGHTS.map(l => ({ value: l.value, label: l.label }))}
                    />
                  </Row>

                  <Row id="instelling-lettertype" label={tr("app.instellingen.page.lettertype")} hint={tr("app.instellingen.page.schreef-voor-bijbeltekst-schreefloos-voor-de")}>
                    <SegmentedControl
                      label={tr("app.instellingen.page.lettertype")}
                      value={preferences.fontFamily}
                      onChange={(v) => updatePreferences({ fontFamily: v })}
                      options={FONT_FAMILIES.map(f => ({
                        value: f.value,
                        label: f.label,
                        className: f.value === "serif" ? "font-serif" : f.value === "mono" ? "font-mono" : "",
                      }))}
                    />
                  </Row>

                  <Row id="instelling-letterafstand" label={tr("app.instellingen.page.letterafstand")}>
                    <SegmentedControl
                      label={tr("app.instellingen.page.letterafstand")}
                      value={preferences.letterSpacing}
                      onChange={(v) => updatePreferences({ letterSpacing: v })}
                      options={LETTER_SPACINGS.map(l => ({ value: l.value, label: l.label }))}
                    />
                  </Row>

                  <Row id="instelling-versnummers" label={tr("app.instellingen.page.versnummers-tonen")}>
                    <Switch
                      checked={preferences.showVerseNumbers}
                      onCheckedChange={(v) => updatePreferences({ showVerseNumbers: v })}
                      aria-label={tr("app.instellingen.page.versnummers-tonen")}
                    />
                  </Row>
                </SectionCard>

                <SectionCard title={tr("app.instellingen.page.voorlezen")}>
                  <Row
                    id="instelling-stem"
                    label={tr("app.instellingen.page.standaard-stem")}
                    hint={tr("app.instellingen.page.wordt-gebruikt-zodra-je-op-een")}
                  >
                    <div className="bs-seg" role="group" aria-label={tr("app.instellingen.page.standaard-stem")}>
                      {CLOUD_VOICES.map(v => {
                        const active = settings.ttsVoice === v.id
                        return (
                          <button
                            key={v.id}
                            onClick={() => updateSettings({ ttsVoice: v.id })}
                            disabled={settingsLoading}
                            aria-pressed={active}
                            className={`disabled:opacity-50 ${active ? "bs-on" : ""}`}
                          >
                            {v.gender === "F" ? tr("app.instellingen.page.vrouw") : tr("app.instellingen.page.man")}
                          </button>
                        )
                      })}
                    </div>
                  </Row>

                  <p className={FOOTNOTE}>{rich(tr("app.instellingen.page.je-kunt-de-stem-altijd-per"), { strong: <strong className="font-semibold text-ink">{tr("app.instellingen.page.standaard")}</strong> })}</p>
                  {/* app/api/tts serves these voices to Pro only; a free
                      account reads with the browser's own voice. */}
                  {!isPro && (
                    <div className="flex items-center gap-6 py-[14px] last:pb-0 max-sm:flex-col max-sm:items-start max-sm:gap-3">
                      <p className="bs-meta flex-1">{tr("app.instellingen.page.de-natuurlijke-stemmen-horen-bij-pro")}</p>
                      <button
                        type="button"
                        onClick={() =>
                          openProOffer({
                            surface: "tts",
                            reason: tr("app.instellingen.page.de-natuurlijke-voorleesstemmen-horen-bij-pro"),
                          })
                        }
                        className="bs-btn bs-btn-p bs-btn-sm flex-none"
                      >{tr("app.instellingen.page.bekijk-pro")}</button>
                    </div>
                  )}
                </SectionCard>
              </>
            )}

            {section === "meldingen" && (
              <SectionCard title={tr("app.instellingen.page.meldingen")}>
                <Row
                  id="instelling-herinneringen"
                  label={tr("app.instellingen.page.herinneringen")}
                  hint={tr("app.instellingen.page.hooguit-een-per-dag-op-jouw")}
                >
                  <Switch
                    checked={reminderEnabled}
                    onCheckedChange={(v) => saveReminder({ reminderEnabled: v })}
                    aria-label={tr("app.instellingen.page.herinneringen")}
                  />
                </Row>

                <Row
                  id="instelling-herinneringstijd"
                  label={tr("app.instellingen.page.studieherinnering")}
                  labelFor="instellingen-tijdstip"
                  hint={reminderEnabled ? tr("app.instellingen.page.elke-dag-om", { reminderTime: reminderTime }) : tr("app.instellingen.page.zet-de-herinnering-aan-om-een")}
                >
                  <div className="flex items-center gap-[14px]">
                    <input
                      id="instellingen-tijdstip"
                      type="time"
                      value={reminderTime}
                      disabled={!reminderEnabled}
                      onChange={(e) => {
                        const [h, m] = e.target.value.split(":").map(Number)
                        if (Number.isInteger(h) && Number.isInteger(m)) {
                          saveReminder({ reminderMinutes: h * 60 + m })
                        }
                      }}
                      className="bs-field !h-10 !w-[130px] text-[14px] font-semibold tabular-nums text-ink disabled:opacity-60"
                    />
                  </div>
                </Row>

                <p className={FOOTNOTE}>{tr("app.instellingen.page.de-herinnering-wordt-door-de-mobiele")}</p>
              </SectionCard>
            )}

            {section === "meldingen" && <RetentionSettings />}

            {section === "meldingen" && <FeedbackPromptsSetting />}

            {section === "vriendenkring" && (
              <SectionCard
                id="instelling-vriendenkring"
                title={VRIENDENKRING_SECTION.title}
                subtitle={VRIENDENKRING_SECTION.subtitle}
              >
                <div>
                  <VriendenkringSection />
                </div>
              </SectionCard>
            )}

            {section === "account" && (
              <SectionCard title={tr("app.instellingen.page.privacy")} subtitle={tr("app.instellingen.page.of-anderen-je-profielpagina-kunnen-openen")}>
                <PublicProfileSection />
                <RankingToggle />
              </SectionCard>
            )}

            {section === "account" && <PasswordSection />}
            {section === "account" && <DeleteAccountSection />}

            {section === "abonnement" && (
              <SectionCard id="instelling-abonnement" title={tr("app.instellingen.page.abonnement")} subtitle={tr("app.instellingen.page.je-plan-facturen-en-opzeggen")}>
                <div>
                  <SubscriptionSection />
                  {HAS_IMPRINT && (
                    <div className="mt-[14px] border-t border-line-soft">
                      <AboutRow href="/kuendigen" label={tr("app.kuendigen.page.titel")} />
                      <AboutRow href="/widerruf" label={tr("app.widerruf.page.titel")} />
                    </div>
                  )}
                </div>
              </SectionCard>
            )}

            {section === "over" && (
              <SectionCard id="instelling-over" title={tr("app.instellingen.page.over-bijbelstudie")}>
                <div>
                  <AboutRow href="/privacybeleid" label={tr("app.instellingen.page.privacybeleid")} />
                  <AboutRow href="/algemene-voorwaarden" label={tr("app.instellingen.page.algemene-voorwaarden")} />
                  {HAS_IMPRINT && <AboutRow href="/impressum" label={tr("app.instellingen.page.impressum")} />}
                  <AboutRow href="/help" label={tr("app.instellingen.page.help")} />
                  <AboutRow href="/contact" label={tr("app.instellingen.page.contact")} />
                  <AboutRow href={APP_STORE_URL} label={tr("app.instellingen.page.ook-als-iphone-app")} external />
                </div>
              </SectionCard>
            )}
          </div>

          {/* ── The rail ─────────────────────────────────────────── */}
          <aside className="flex min-w-0 flex-col gap-[14px] lg:sticky lg:top-0">
            <div className="bs-card">
              <h2 className="bs-h3 text-ink">{tr("app.instellingen.page.voorbeeld")}</h2>
              {previewLoading ? (
                <div className="mt-2 space-y-2" role="status" aria-label={tr("app.instellingen.page.voorbeeld-laden")}>
                  <Skeleton className="h-3.5 w-full" />
                  <Skeleton className="h-3.5 w-5/6" />
                  <Skeleton className="h-3.5 w-4/5" />
                </div>
              ) : (
                <p
                  className={[
                    "mt-2 transition-all",
                    preferences.fontFamily === "sans" ? "font-sans" :
                      preferences.fontFamily === "mono" ? "font-mono" : "font-serif",
                    preferences.fontSize === "sm" ? "text-[15px]" :
                      preferences.fontSize === "lg" ? "text-[19px]" :
                      preferences.fontSize === "xl" ? "text-[21px]" : "text-[17px]",
                    preferences.lineHeight === "normal" ? "leading-[1.55]" :
                      preferences.lineHeight === "loose" ? "leading-[2.05]" : "leading-[1.9]",
                    preferences.letterSpacing === "tight" ? "tracking-tight" :
                      preferences.letterSpacing === "wide" ? "tracking-wide" : "tracking-normal",
                  ].join(" ")}
                  style={{ color: "var(--scripture)" }}
                >
                  {preferences.showVerseNumbers && (
                    <sup className="mr-1 align-super font-sans text-[11px] font-semibold tracking-normal text-ink-muted">16</sup>
                  )}
                  {previewVerse}
                </p>
              )}
              <p className="bs-small mt-3">{tr("app.instellingen.page.het-voorbeeld-verandert-mee-met-de")}</p>
              {!settingsLoading && (
                <>
                  <div className="bs-divider my-3" />
                  <p className="bs-meta truncate">{rich(tr("app.instellingen.page.vertaling"), { b: <b className="text-ink">{activeVersion?.name || settings.translation}</b> })}</p>
                  {HAS_COMMENTARIES && <p className="bs-meta mt-0.5 truncate">{rich(tr("app.instellingen.page.commentaar"), { b: <b className="text-ink">{activeCommentary?.name || settings.commentary}</b> })}</p>}
                </>
              )}
            </div>

            <div id="instelling-standaard-herstellen" className="bs-card scroll-mt-6">
              <h2 className="bs-h3 text-ink">{tr("app.instellingen.page.snel-terugzetten")}</h2>
              <p className="bs-meta mb-3 mt-0.5">{tr("app.instellingen.page.zet-de-leesweergave-terug-naar-de")}</p>
              <button type="button" onClick={() => setConfirmReset(true)} className="bs-btn bs-btn-s bs-btn-full">{tr("app.instellingen.page.standaard-herstellen")}</button>
            </div>
          </aside>
        </div>
      </div>

      <ConfirmDialog
        open={confirmReset}
        onCancel={() => setConfirmReset(false)}
        onConfirm={resetReadingPrefs}
        title={tr("app.instellingen.page.standaard-herstellen")}
        description={tr("app.instellingen.page.weet-je-zeker-dat-je-de")}
        confirmLabel={tr("app.instellingen.page.terugzetten")}
      />
    </AppShell>
  )
}

/* ── Sub components ───────────────────────────────────────────── */

/** One panel: a heading, an optional lead, then the rows. */
function SectionCard({
  id, title, subtitle, children,
}: {
  /** An `instelling-*` anchor for deep links from the command palette. */
  id?: string
  title: string
  subtitle?: string
  children: React.ReactNode
}) {
  return (
    <div id={id} className="bs-card flex-none scroll-mt-6">
      <h2 className="bs-h2 text-ink">{title}</h2>
      {subtitle && <p className="bs-meta mt-0.5">{subtitle}</p>}
      <div className="bs-rows">{children}</div>
    </div>
  )
}

/** One setting: the label and its hint on the left, the control on the right. */
function Row({
  id, label, labelFor, hint, children,
}: {
  /** An `instelling-*` anchor for deep links from the command palette. */
  id?: string
  label: string
  /** Set when the control is a single field, so the label actually labels it. */
  labelFor?: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div
      id={id}
      className="flex scroll-mt-6 flex-col gap-2.5 py-[14px] last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
    >
      <div className="min-w-0 flex-1">
        {labelFor ? (
          <label htmlFor={labelFor} className="block font-semibold text-ink">{label}</label>
        ) : (
          <p className="font-semibold text-ink">{label}</p>
        )}
        {hint && <p className="bs-meta mt-0.5">{hint}</p>}
      </div>
      <div className="flex flex-shrink-0 items-center sm:justify-end max-md:min-w-0 max-md:max-w-full">{children}</div>
    </div>
  )
}

function SegmentedControl({
  label, value, onChange, options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string; className?: string }[]
}) {
  return (
    <div className="bs-seg max-md:max-w-full max-md:overflow-x-auto" role="group" aria-label={label}>
      {options.map(opt => {
        const active = value === opt.value
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            aria-pressed={active}
            className={`${opt.className || ""} ${active ? "bs-on" : ""}`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

/**
 * The native select, dressed for the page.
 *
 * `appearance-none` strips the browser's own arrow, so the control draws one
 * back: without it the field reads as a line of text on a plate and nothing says
 * it opens a list.
 */
function NativeSelect({
  value, onChange, options, groups, disabled, fallbackLabel, ariaLabel,
}: {
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
  groups?: { label: string; options: { value: string; label: string }[] }[]
  disabled?: boolean
  fallbackLabel?: string
  ariaLabel?: string
}) {
  return (
    <div className="relative w-full min-w-[148px] sm:w-[250px]">
      <select
        value={value}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.value)}
        className="bs-field !h-10 cursor-pointer appearance-none truncate !pr-9 text-[14px] font-semibold text-ink disabled:cursor-not-allowed disabled:opacity-60"
      >
        {disabled && fallbackLabel ? (
          <option value="">{fallbackLabel}</option>
        ) : groups && groups.length > 0 ? (
          groups.map(g => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </optgroup>
          ))
        ) : (
          options.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))
        )}
      </select>
      {disabled ? (
        <Loader2 size={14} aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-ink-muted" />
      ) : (
        <ChevronDown size={15} strokeWidth={2} aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted" />
      )}
    </div>
  )
}

/** One row in the Over section: a name and where it goes. */
function AboutRow({
  href, label, external = false,
}: {
  href: string
  label: string
  external?: boolean
}) {
  const className = "flex h-[50px] items-center gap-3 font-semibold text-ink no-underline"
  const arrow = <ChevronRight size={18} aria-hidden className="ml-auto flex-none text-ink-muted" />
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
      {arrow}
    </a>
  ) : (
    <Link href={href} className={className}>
      {label}
      {arrow}
    </Link>
  )
}
