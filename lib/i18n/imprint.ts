/**
 * Who runs the site, for /impressum (§ 5 DDG). Only facts: never fill in an
 * address, telephone or VAT number that the owner did not give.
 */
import { BRAND } from "./brand";
import { HAS_IMPRINT } from "./content";

export const IMPRINT = {
  name: "AL Design",
  owner: "Alex Lamper",
  kvk: "92873324",
  email: BRAND.email,
  /** STILL TO BE FILLED IN: street and number, postcode and town. A deployment without it fails. */
  address: "",
};

// Fails the build on Vercel, so an imprint without an address cannot go live.
if (HAS_IMPRINT && !IMPRINT.address.trim() && process.env.VERCEL) {
  throw new Error("Impressum onvolledig: vul `address` in lib/i18n/imprint.ts in voordat deze taal wordt gedeployd.");
}
