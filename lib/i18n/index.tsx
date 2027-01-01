/**
 * The interface text, in the one language this build is for.
 *
 * A build serves one language (lib/i18n/locale.ts). `./dict/nl.json` below is
 * swapped for `./dict/<locale>.json` by next.config.ts, so a page ships only its
 * own language and `tr` is a plain function: it works in server and client
 * components, in route handlers and in constants at the top of a file.
 *
 * nl.json is the source. scripts/i18n/extract.mjs fills it from the code,
 * scripts/i18n/check.mjs refuses a language with a missing or broken text.
 */
import { Fragment, type ReactNode } from "react";
import dict from "./dict/nl.json";
import { refLabel } from "./books";

export type TextKey = keyof typeof dict;

/** Places in a sentence that hold a Bible book or reference; these get the name the reader knows. */
const BOOK_PLACES = /^(book|bookName|boek|ref|reference|passage|bijbel)\d*$/;
const show = (name: string, value: string) => (BOOK_PLACES.test(name) ? refLabel(value) : value);

export function tr(key: TextKey, params?: Record<string, unknown>): string {
  const text: string = dict[key] ?? key;
  return params
    ? text.replace(/\{(\w+)\}/g, (all, name) => (name in params ? show(name, String(params[name])) : all))
    : text;
}

/**
 * A sentence with React nodes in it: rich("Lees {a} verder", { a: <Link/> }).
 * The order of the words stays in the dictionary, so every language can put
 * the link where its grammar wants it.
 */
export function rich(text: string, parts: Record<string, ReactNode>): ReactNode {
  return text.split(/(\{\w+\})/g).map((piece, i) => {
    const name = /^\{(\w+)\}$/.exec(piece)?.[1];
    return <Fragment key={i}>{name && name in parts ? (typeof parts[name] === "string" ? show(name, parts[name]) : parts[name]) : piece}</Fragment>;
  });
}
