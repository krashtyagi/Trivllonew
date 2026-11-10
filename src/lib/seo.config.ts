/**
 * Centralized SEO configuration for Trivllo
 * All SEO-related constants, helpers, and JSON-LD generators live here.
 */

import trivlloData from "@/../trivllo.json";
import type { Metadata } from "next";

// ─── Core Constants ────────────────────────────────────────────────────────────

export const SITE_URL = trivlloData.contact.website; // https://trivllo.com
export const SITE_NAME = trivlloData.company_name; // Trivllo
export const SITE_EMAIL = trivlloData.contact.email;
export const OG_IMAGE = `/og-main-preview.png`;
export const LOGO_URL = `/trivllo-logo.svg`;
export const LOCALE = "en_IN";

export const DEFAULT_KEYWORDS: string[] = [
  "Trivllo",
  "Trivllo Hotels",
  "Trivllo Tours",
  "Hotel Booking",
  "Tour Packages",
];

// ─── Per-page SEO Data ─────────────────────────────────────────────────────────

export type PageSEO = {
  title: string;
  description: string;
  keywords?: string[];
  canonical: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
};

export const PAGE_SEO: Record<string, PageSEO> = {
  // ── Home ──
  home: {
    title: `${SITE_NAME} — Book Hotels & Tours in India | trivllo.com`,
    description: `${SITE_NAME} is India's travel platform for booking hotels, resorts, homestays, and tour packages. Best prices, instant confirmation, and 24/7 support.`,
    canonical: "/",
  },

  // ── Hotels ──
  hotels: {
    title: `Book Hotels & Stays Across India | ${SITE_NAME}`,
    description: `Find and book hotels, resorts, and homestays across India on ${SITE_NAME}. Compare prices, amenities, and secure your stay with instant confirmation.`,
    canonical: "/hotels",
  },

  hotelsFind: {
    title: `Search & Filter Hotels | ${SITE_NAME}`,
    description: `Search hotels with filters. Compare prices, amenities, ratings, and locations to find your stay on ${SITE_NAME}.`,
    canonical: "/hotels/find",
  },

  // ── Tours ──
  tours: {
    title: `Book Guided Tours & Holiday Packages | ${SITE_NAME}`,
    description: `Discover curated holiday packages and guided tours across India on ${SITE_NAME}. Flexible dates and verified itineraries.`,
    canonical: "/tours",
  },

  toursFind: {
    title: `Search & Filter Tours | ${SITE_NAME}`,
    description: `Browse and filter curated tour packages on ${SITE_NAME}.`,
    canonical: "/tours/find",
  },

  // ── Auth ──
  login: {
    title: `Login or Sign Up | ${SITE_NAME}`,
    description: `Sign in to your ${SITE_NAME} account to manage bookings and travel plans.`,
    canonical: "/login",
    noIndex: true,
  },

  // ── Profile / Personal ──
  profile: {
    title: `My Profile | ${SITE_NAME}`,
    description: `Manage your ${SITE_NAME} profile, bookings, and travel preferences.`,
    canonical: "/profile",
    noIndex: true,
  },

  book: {
    title: `Complete Your Booking | ${SITE_NAME}`,
    description: `Complete your booking securely on ${SITE_NAME}.`,
    canonical: "/book",
    noIndex: true,
  },

  booknow: {
    title: `Confirm & Pay | ${SITE_NAME}`,
    description: `Finalize your reservation securely on ${SITE_NAME}.`,
    canonical: "/booknow",
    noIndex: true,
  },

  // ── Policy / Details Pages ──
  aboutUs: {
    title: `About ${SITE_NAME} — Hotel & Tour Booking Platform`,
    description: `Learn about ${SITE_NAME}, India's travel platform for hotel stays and curated tour experiences.`,
    canonical: "/about-us",
    ogType: "article",
  },

  privacyPolicy: {
    title: `Privacy Policy | ${SITE_NAME}`,
    description: `Read ${SITE_NAME}'s privacy policy. Learn how we collect, use, and protect your personal data.`,
    canonical: "/privacy-policy",
    ogType: "article",
  },

  termsOfServices: {
    title: `Terms of Service | ${SITE_NAME}`,
    description: `Review ${SITE_NAME}'s terms and conditions for using our hotel and tour booking services.`,
    canonical: "/terms-of-services",
    ogType: "article",
  },

  partnerWithUs: {
    title: `Partner With Us | List Your Property or Tour on ${SITE_NAME}`,
    description: `Partner with ${SITE_NAME} to list your hotel, resort, homestay, or tour service.`,
    canonical: "/partner-with-us",
  },

  cancellationPolicy: {
    title: `Cancellation & Refund Policy | ${SITE_NAME}`,
    description: `Understand ${SITE_NAME}'s cancellation and refund policies for bookings.`,
    canonical: "/cancellation-policy",
    ogType: "article",
  },

  bookingPolicy: {
    title: `Booking Policy | ${SITE_NAME}`,
    description: `Read ${SITE_NAME}'s booking policy and reservation terms.`,
    canonical: "/booking-policy",
    ogType: "article",
  },

  codeOfConduct: {
    title: `Code of Conduct | ${SITE_NAME}`,
    description: `${SITE_NAME}'s community code of conduct for guests and hosts.`,
    canonical: "/code-of-conduct",
    ogType: "article",
  },

  secureBookingsAndPayments: {
    title: `Secure Bookings & Payments | ${SITE_NAME}`,
    description: `Learn about ${SITE_NAME}'s secure payment processing and verified booking guarantees.`,
    canonical: "/secure-bookings-and-payments",
    ogType: "article",
  },

  trustedHostPolicy: {
    title: `Trusted Host Policy | ${SITE_NAME}`,
    description: `Discover how ${SITE_NAME} maintains quality standards and property verification for safe stays.`,
    canonical: "/trusted-host-policy",
    ogType: "article",
  },

  // ── Blog ──
  blog: {
    title: `Travel Blog & Guides | ${SITE_NAME}`,
    description: `Explore travel guides, hotel recommendations, and tour itineraries on ${SITE_NAME}.`,
    canonical: "/blog",
  },
};

// ─── JSON-LD Structured Data Generators ────────────────────────────────────────

/** Organization schema — injected in the root layout */
export function generateOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}${LOGO_URL}`,
    },
    image: [`${SITE_URL}${OG_IMAGE}`, `${SITE_URL}${LOGO_URL}`],
    email: SITE_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE_EMAIL,
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

/** WebSite schema with SearchAction — enables Google Sitelinks Searchbox */
export function generateWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}${OG_IMAGE}`,
    description: `${SITE_NAME} — Book Hotels & Tours in India`,
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${LOGO_URL}`,
      },
    },
    potentialAction: [
      {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/hotels/find?city={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    ],
    inLanguage: "en-IN",
  };
}

/** BreadcrumbList schema */
export function generateBreadcrumbJsonLd(
  items: { name: string; url: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

/** TravelAgency schema */
export function generateTravelAgencyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE_URL}/#travelagency`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}${LOGO_URL}`,
    },
    image: `${SITE_URL}${OG_IMAGE}`,
    description: `${SITE_NAME} is an online travel booking platform for hotels and tour packages across India.`,
  };
}

/** FAQPage schema */
export function generateFAQJsonLd(
  faqs: { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/** BlogPosting schema — enables Google rich snippets for articles */
export function generateBlogPostingJsonLd(post: {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string;
  updatedAt?: string;
  author: { name: string };
  tags?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${post.slug}#article`,
    headline: post.title,
    description: post.excerpt,
    image: [post.coverImage],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author.name,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${LOGO_URL}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
    keywords: (post.tags || []).join(", "),
    inLanguage: "en-IN",
  };
}

/** Blog collection schema (ItemList) */
export function generateBlogCollectionJsonLd(
  posts: { slug: string; title: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Travel Blog & Guides — ${SITE_NAME}`,
    url: `${SITE_URL}/blog`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };
}

// ─── Metadata Helper ───────────────────────────────────────────────────────────

/**
 * Generate a full Next.js Metadata object from a PageSEO key.
 * Usage: `export const metadata = buildMetadata("aboutUs");`
 */
export function buildMetadata(pageKey: keyof typeof PAGE_SEO): Metadata {
  const seo = PAGE_SEO[pageKey];
  if (!seo) throw new Error(`SEO config not found for page: ${pageKey}`);

  const metadata: Metadata = {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: seo.canonical,
    },
    robots: seo.noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large" as const,
            "max-video-preview": -1,
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: (seo.ogType ?? "website") as "website" | "article",
      locale: LOCALE,
      url: `${SITE_URL}${seo.canonical}`,
      siteName: SITE_NAME,
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — ${seo.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [OG_IMAGE],
    },
  };

  if (seo.keywords && seo.keywords.length > 0) {
    metadata.keywords = seo.keywords;
  }

  return metadata;
}
