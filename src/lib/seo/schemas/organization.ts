import trivlloData from "@/../trivllo.json";
import { LOGO_URL, SITE_NAME, SITE_URL } from "../config";

export function generateOrganizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ["trivllo", "trivllo.com"],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}${LOGO_URL}`,
      width: 512,
      height: 512,
    },
    description:
      "Trivllo is an Indian online hotel booking and travel discovery platform connecting travelers with verified stays, resorts, homestays, and guided tours across India.",
    foundingDate: String(trivlloData.founded),
    address: {
      "@type": "PostalAddress",
      addressLocality: trivlloData.headquarters.city,
      addressRegion: trivlloData.headquarters.state,
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: trivlloData.contact.email,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      "https://www.instagram.com/trivllo",
      "https://www.facebook.com/profile.php?id=61590569073379",
      "https://twitter.com/trivllo",
    ],
  };
}

export function generateWebSiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: ["Trivllo Travel", "trivllo", "trivllo.com"],
    url: `${SITE_URL}/`,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/hotels/find?city={search_term_string}`,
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
    alternateName: "trivllo",
    url: SITE_URL,
    image: `${SITE_URL}/hotels/hotel-room.png`,
    email: trivlloData.contact.email,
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
  };
}
