/**
 * Frozen NAP (name / address / phone) — single source of truth.
 * Strings must match `.team/contracts/seo-geo-analytics.md` §1 and any citation/docs checklist.
 * Do not add hours, languages, Facebook URL, or a GBP Place ID until the Founder confirms them.
 */
export const legalName = "Sunshine Learning Hub";
export const phoneDisplay = "0928 681 5672";
export const phoneTel = "+639286815672";
export const streetAddress = "128 Don Pepe Henson Avenue";
export const barangay = "Barangay Ninoy Aquino";
export const addressLocality = "Angeles City";
export const addressRegion = "Pampanga";
export const postalCode = "2009";
export const addressCountry = "PH";
export const addressFull =
  "128 Don Pepe Henson Avenue, Barangay Ninoy Aquino, Angeles City, Pampanga 2009";
export const website = "https://sunshine-learning.com";
/** Citation / ops only — do not render on-site until the Founder publishes it. */
export const email = "sunshinelearninghubac@gmail.com";
/** Google Maps *search* URL (query = name + address). Not a Place ID. */
export const mapsUrl = `https://www.google.com/maps/search/?api=1&zoom=17&query=${encodeURIComponent(
  `${legalName} ${addressFull}`,
)}`;
/** Street line used in schema.org PostalAddress (street + barangay). */
export const schemaStreetAddress = `${streetAddress}, ${barangay}`;

export const NAP = Object.freeze({
  legalName,
  phoneDisplay,
  phoneTel,
  streetAddress,
  barangay,
  addressLocality,
  addressRegion,
  postalCode,
  addressCountry,
  addressFull,
  website,
  email,
  mapsUrl,
  schemaStreetAddress,
});
