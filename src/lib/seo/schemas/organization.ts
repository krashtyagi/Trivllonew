import trivlloData from "@/../trivllo.json";
import {
  LEGAL_NAME,
  LOGO_URL,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  VERIFIED_SOCIAL_PROFILES,
} from "../config";

const BRAND_ALTERNATE_NAMES = [
  "trivllo",
  "TRIVLLO",
  "trivllo.com",
  "www.trivllo.com",
  "Trivllo Travel",
  "Trivllo India",
  LEGAL_NAME,
];

export function generateOrganizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    alternateName: BRAND_ALTERNATE_NAMES,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}${LOGO_URL}`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}${OG_IMAGE}`,
    description:
      "Trivllo (trivllo.com) is an Indian online hotel booking and travel discovery platform connecting travelers with verified stays, resorts, homestays, and guided tours across India.",
    foundingDate: String(trivlloData.founded),
    address: {
      "@type": "PostalAddress",
      addressLocality: trivlloData.headquarters.city,
      addressRegion: trivlloData.headquarters.state,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    knowsAbout: [
      "Hotel Booking in India",
      "Verified Hotels and Resorts",
      "Homestays and Boutique Stays",
      "Guided Tours in India",
      "Holiday Packages",
      "Indian Travel Destinations",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${SITE_NAME} Travel Services`,
      itemListElement: trivlloData.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service,
        },
      })),
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "hello@trivllo.com",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        contactType: "partnerships",
        email: "partners@trivllo.com",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        contactType: "administrative",
        email: trivlloData.contact.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: VERIFIED_SOCIAL_PROFILES,
  };
}

export function generateWebSiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: ["trivllo", "TRIVLLO", "trivllo.com", "www.trivllo.com", "Trivllo Travel", "Trivllo India"],
    description:
      "Discover and book verified hotels, boutique stays, resorts, homestays, and guided tours across India on Trivllo (trivllo.com).",
    inLanguage: "en-IN",
    url: `${SITE_URL}/`,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/hotels/destination?city={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function generateTravelAgencyJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE_URL}/#travelagency`,
    name: SITE_NAME,
    alternateName: ["trivllo", "trivllo.com", "Trivllo Travel"],
    description:
      "Online travel agency in India offering verified hotel stays, resorts, homestays, guided tours, and holiday packages with transparent pricing.",
    url: SITE_URL,
    logo: `${SITE_URL}${LOGO_URL}`,
    image: `${SITE_URL}${OG_IMAGE}`,
    email: "hello@trivllo.com",
    parentOrganization: {
      "@id": `${SITE_URL}/#organization`,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: trivlloData.headquarters.city,
      addressRegion: trivlloData.headquarters.state,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    sameAs: VERIFIED_SOCIAL_PROFILES,
  };
}
