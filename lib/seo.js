import {
  legalName,
  phoneTel,
  schemaStreetAddress,
  addressLocality,
  addressRegion,
  postalCode,
  addressCountry,
  website,
} from "./nap";

export const HOME_TITLE = "Sunshine Learning Hub — Help Your Child Shine | Angeles City";
export const HOME_DESCRIPTION =
  "Play, therapy and learning for ages 2–10 in Angeles City, Pampanga. Speech, OT, SPED, and playschool — call or visit Sunshine Learning Hub.";
const OG_IMAGE = { url: "/banner.jpg", width: 1200, height: 630, alt: legalName };

/** Per-route metadata with absolute canonical, OG and Twitter card (contract §3). */
export function buildMetadata({ path, title, description }) {
  const url = path === "/" ? website : `${website}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: legalName,
      images: [OG_IMAGE],
      type: "website",
      locale: "en_PH",
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

const address = {
  "@type": "PostalAddress",
  streetAddress: schemaStreetAddress,
  addressLocality,
  addressRegion,
  postalCode,
  addressCountry,
};

/** Sitewide LocalBusiness. No hours, languages, ratings, reviews, geo or email (contract §4). */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: legalName,
    url: website,
    telephone: phoneTel,
    address,
    image: `${website}/banner.jpg`,
    priceRange: "$$",
  };
}

/** Service schema for one SEO landing (contract §4.2). */
export function serviceJsonLd(landing) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: landing.serviceName,
    serviceType: landing.serviceName,
    provider: {
      "@type": "LocalBusiness",
      name: legalName,
      url: website,
      telephone: phoneTel,
      address,
    },
    areaServed: [
      { "@type": "City", name: addressLocality },
      { "@type": "AdministrativeArea", name: addressRegion },
    ],
    url: `${website}${landing.path}`,
  };
}
