"use client";

/**
 * Cancelling (§ 312k BGB) and withdrawing (§ 356a BGB) without signing in, for
 * /kuendigen and /widerruf. No persuasion step and no login wall: both are
 * forbidden here. The confirmation stays on screen so it can be printed.
 */
import { useState, type FormEvent } from "react";
import { tr } from "../../lib/i18n";
import { BRAND } from "../../lib/i18n/brand";
import { INTL_LOCALE, SITE_TIME_ZONE } from "../../lib/i18n/locale";

type Kind = "kuendigung" | "widerruf";
type Receipt = { receivedAt: string; mailed: boolean; cancelDate: string | null; lines: string[] };

const cardClass = "rounded-card border border-line bg-surface px-4 py-[18px] text-[13.5px] leading-[1.7] text-ink-body sm:px-[22px]";
const inputClass = "mt-1 block h-[38px] w-full rounded-[9px] border border-line bg-surface px-3 text-[14px] text-ink";
const labelClass = "block font-semibold text-ink";
const buttonClass = "h-[38px] w-full rounded-[9px] bg-teal px-5 text-[13px] font-semibold text-white hover:bg-teal-dark disabled:opacity-60 sm:w-auto print:hidden";

export function ContractForm({ kind }: { kind: Kind }) {
  const [extraordinary, setExtraordinary] = useState(false);
  const [onDate, setOnDate] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/kuendigen", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...fields, kind }),
      });
      const data = await response.json();
      if (!response.ok) setError(data.error);
      else setReceipt(data);
    } catch {
      setError(tr("components.content.ContractForm.versturen-mislukt", { email: BRAND.email }));
    }
    setBusy(false);
  }

  if (receipt) {
    const format = (value: string, time: boolean) =>
      new Intl.DateTimeFormat(INTL_LOCALE, {
        timeZone: SITE_TIME_ZONE, day: "2-digit", month: "2-digit", year: "numeric",
        ...(time ? { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZoneName: "short" } : {}),
      }).format(new Date(value));
    return (
      <div className={cardClass} role="status">
        <h2 className="text-[15px] font-bold leading-7 text-ink">{tr("components.content.ContractForm.ontvangen")}</h2>
        <p>{tr("components.content.ContractForm.ontvangen-op", { time: format(receipt.receivedAt, true) })}</p>
        <div className="my-3 break-words">
          {receipt.lines.map((line, i) => <p key={i}>{line}</p>)}
        </div>
        {receipt.cancelDate && <p>{tr("components.content.ContractForm.eindigt-op", { date: format(receipt.cancelDate, false) })}</p>}
        <p>{receipt.mailed
          ? tr("components.content.ContractForm.bevestiging-gemaild")
          : tr("components.content.ContractForm.bewaar-deze-pagina")}</p>
        <button type="button" onClick={() => window.print()} className={`mt-3 ${buttonClass}`}>
          {tr("components.content.ContractForm.afdrukken")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={`flex flex-col gap-4 ${cardClass}`}>
      <p>{kind === "widerruf" ? tr("components.content.ContractForm.uitleg-herroepen") : tr("components.content.ContractForm.uitleg-opzeggen")}</p>
      <label className={labelClass}>
        {tr("components.content.ContractForm.naam")}
        <input name="name" required maxLength={120} autoComplete="name" className={inputClass} />
      </label>
      <label className={labelClass}>
        {tr("components.content.ContractForm.e-mail-van-je-account")}
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
      </label>

      {kind === "kuendigung" && (
        <>
          <label className={labelClass}>
            {tr("components.content.ContractForm.soort-opzegging")}
            <select name="type" className={inputClass} onChange={(e) => setExtraordinary(e.target.value === "extraordinary")}>
              <option value="ordinary">{tr("components.content.ContractForm.gewone-opzegging")}</option>
              <option value="extraordinary">{tr("components.content.ContractForm.om-een-belangrijke-reden")}</option>
            </select>
          </label>
          {extraordinary && (
            <label className={labelClass}>
              {tr("components.content.ContractForm.reden")}
              <textarea name="reason" required maxLength={1000} rows={4} className={`${inputClass} h-auto py-2`} />
            </label>
          )}
          <label className={labelClass}>
            {tr("components.content.ContractForm.wanneer")}
            <select name="when" className={inputClass} onChange={(e) => setOnDate(e.target.value === "date")}>
              <option value="asap">{tr("components.content.ContractForm.zo-snel-mogelijk")}</option>
              <option value="date">{tr("components.content.ContractForm.op-een-datum")}</option>
            </select>
          </label>
          {onDate && (
            <label className={labelClass}>
              {tr("components.content.ContractForm.datum")}
              <input name="date" type="date" required className={inputClass} />
            </label>
          )}
        </>
      )}

      {error && <p role="alert" className="font-semibold text-red-600 dark:text-red-400">{error}</p>}
      <div>
        <button type="submit" disabled={busy} className={buttonClass}>
          {kind === "widerruf" ? tr("components.content.ContractForm.herroeping-bevestigen") : tr("components.content.ContractForm.nu-opzeggen")}
        </button>
      </div>
    </form>
  );
}
