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
  /** Street and number, postcode and town. Set in Vercel, not here: this repository is public. A deployment without it fails. */
  address: process.env.NEXT_PUBLIC_IMPRINT_ADDRESS ?? "",
};

// Fails the build on Vercel, so an imprint without an address cannot go live.
if (HAS_IMPRINT && !IMPRINT.address.trim() && process.env.VERCEL) {
  throw new Error("Impressum onvolledig: zet NEXT_PUBLIC_IMPRINT_ADDRESS in Vercel voordat deze taal wordt gedeployd.");
}
