import { LOGO_URL, SITE_NAME, SITE_URL } from "./config";
import { buildCanonicalUrl, resolveSeoImageUrl } from "./canonical";

export interface CollectionListItem {
  name: string;
  url: string;
  image?: string;
}

export function generateCollectionPageJsonLd({
  name,
  description,
  url,
  items,
}: {
  name: string;
  description: string;
  url: string;
  items: CollectionListItem[];
}): Record<string, unknown> {
  const canonicalUrl = buildCanonicalUrl(url);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: canonicalUrl,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: item.url.startsWith("http") ? item.url : buildCanonicalUrl(item.url),
        name: item.name,
        ...(item.image ? { image: resolveSeoImageUrl(item.image) } : {}),
      })),
    },
  };
}

export function generateTourOperatorJsonLd(input: {
  id: string;
  name: string;
  description?: string;
  city?: string;
  state?: string;
  images?: string[];
  rating?: number;
  reviewsCount?: number;
}): Record<string, unknown> {
  const url = buildCanonicalUrl(`/tours/${input.id}`);
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${url}#tour-operator`,
    name: input.name,
    url,
    ...(input.description?.trim() ? { description: input.description.trim() } : {}),
    ...(input.images && input.images.length > 0
      ? { image: input.images.map((img) => resolveSeoImageUrl(img)) }
      : {}),
    ...(input.city || input.state
      ? {
          address: {
            "@type": "PostalAddress",
            ...(input.city ? { addressLocality: input.city } : {}),
            ...(input.state ? { addressRegion: input.state } : {}),
            addressCountry: "IN",
          },
        }
      : {}),
  };

  if (
    typeof input.reviewsCount === "number" &&
    input.reviewsCount > 0 &&
    typeof input.rating === "number" &&
    input.rating > 0
  ) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: Number(input.rating.toFixed(1)),
      reviewCount: input.reviewsCount,
      bestRating: 5,
      worstRating: 1,
    };
  }

  return schema;
}

export function generateTouristTripJsonLd(input: {
  id: string;
  title: string;
  description?: string;
  destinations?: string[];
  images?: string[];
  providerName?: string;
  providerId?: string;
  price?: number;
}): Record<string, unknown> {
  const url = buildCanonicalUrl(`/tours/services/${input.id}`);
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `${url}#trip`,
    name: input.title,
    url,
    ...(input.description?.trim() ? { description: input.description.trim() } : {}),
    ...(input.images && input.images.length > 0
      ? { image: input.images.map((img) => resolveSeoImageUrl(img)) }
      : {}),
    ...(input.providerName
      ? {
          provider: {
            "@type": "Organization",
            name: input.providerName,
            ...(input.providerId ? { url: buildCanonicalUrl(`/tours/${input.providerId}`) } : {}),
          },
        }
      : {}),
    ...(Array.isArray(input.destinations) && input.destinations.length > 0
      ? {
          itinerary: {
            "@type": "ItemList",
            itemListElement: input.destinations.map((dest, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: dest,
            })),
          },
        }
      : {}),
  };

  if (typeof input.price === "number" && input.price > 0) {
    schema.offers = {
      "@type": "Offer",
      price: input.price,
      priceCurrency: "INR",
      url,
      availability: "https://schema.org/InStock",
    };
  }

  return schema;
}

export function generateFAQJsonLd(
  faqs: { question: string; answer: string }[],
): Record<string, unknown> {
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

export function generateBlogPostingJsonLd(post: {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string;
  updatedAt?: string;
  author: { name: string };
  category?: string;
  tags?: string[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${post.slug}#article`,
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/blog/${post.slug}`,
    image: [resolveSeoImageUrl(post.coverImage)],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    ...(post.category ? { articleSection: post.category } : {}),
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
        width: 512,
        height: 512,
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

export function generateBlogCollectionJsonLd(
  posts: { slug: string; title: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Travel Blog & Guides — ${SITE_NAME}`,
    description: `Destination travel guides, accommodation planning tips, and itinerary advice for exploring India on ${SITE_NAME} (trivllo.com).`,
    url: `${SITE_URL}/blog`,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posts.length,
      itemListElement: posts.map((post, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };
}

export function generateAboutPageJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/about-us#about`,
    name: `About ${SITE_NAME} (${SITE_NAME.toLowerCase()}.com)`,
    description: `Learn about ${SITE_NAME} (trivllo), our mission, verified listings, transparent pricing, and contact information.`,
    url: `${SITE_URL}/about-us`,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function generateSpeakableWebPageJsonLd(input: {
  name: string;
  description: string;
  url: string;
  cssSelectors: string[];
}): Record<string, unknown> {
  const canonicalUrl = buildCanonicalUrl(input.url);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    name: input.name,
    description: input.description,
    url: canonicalUrl,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: input.cssSelectors,
    },
  };
}
