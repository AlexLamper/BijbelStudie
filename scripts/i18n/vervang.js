/**
 * For a build in another language: a file from lib/content or lib/data is
 * replaced by the file with the same path in lib/content.<taal> or
 * lib/data.<taal>, if that exists. Used by next.config.ts, checked per file by
 * scripts/i18n/inhoud.mjs.
 */
const fs = require("fs");
const path = require("path");

/** What has a version per language, relative to lib/. */
const TRANSLATABLE = /^(content\/|data\/curated-studies\.ts$|data\/study-lessons\/)/;

const resolveFile = base =>
  ["", ".ts", ".tsx", ".json", "/index.ts", "/index.tsx"].map(end => base + end)
    .find(file => fs.existsSync(file) && fs.statSync(file).isFile());

/** A callback for NormalModuleReplacementPlugin; rewrites the request before webpack resolves it. */
function vervang(root, locale) {
  const lib = path.join(root, "lib");
  const own = new RegExp(`^(content|data)\\.${locale}(?=/|$)`);
  const inLib = file => path.relative(lib, file).split(path.sep).join("/");

  return result => {
    const { request, context } = result;
    let base;
    if (request.startsWith(".")) base = path.resolve(context, request);
    else if (request.startsWith("@/")) base = path.join(root, request.slice(2));
    else return;

    let file = resolveFile(base);
    // A translated file may import a neighbour that has no translation (types, index).
    if (!file && own.test(inLib(base))) file = resolveFile(path.join(lib, inLib(base).replace(own, "$1")));
    if (!file) return;

    const rel = inLib(file);
    const translated = TRANSLATABLE.test(rel) && path.join(lib, rel.replace(/^(content|data)/, `$1.${locale}`));
    // The second test lets a translated file import its own original.
    if (translated && fs.existsSync(translated) && result.contextInfo?.issuer !== translated) result.request = translated;
    else if (file !== resolveFile(base)) result.request = file;
  };
}

module.exports = { vervang, TRANSLATABLE };
