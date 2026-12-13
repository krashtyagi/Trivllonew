import type { Metadata } from "next";
import {
  DEFAULT_KEYWORDS,
  LOCALE,
  OG_IMAGE,
  PAGE_SEO,
  ROBOTS_INDEX_FOLLOW,
  ROBOTS_NOINDEX_FOLLOW,
  ROBOTS_NOINDEX_NOFOLLOW,
  SITE_NAME,
  type PageSeoKey,
} from "./config";
import { buildCanonicalPath, buildCanonicalUrl, resolveSeoImageUrl } from "./canonical";

export interface BuildMetadataInput {
  title: NonNullable<Metadata["title"]>;
  description: string;
  canonical: string;
  keywords?: string[];
  noIndex?: boolean;
  noFollow?: boolean;
  images?: Array<{
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  }>;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: "website" | "article";
  twitterTitle?: string;
  twitterDescription?: string;
}

function resolveTitleString(title: NonNullable<Metadata["title"]>): string {
  if (typeof title === "string") return title;
  if ("absolute" in title && title.absolute) return title.absolute;
  if ("default" in title && title.default) return title.default;
  return SITE_NAME;
}

function resolveRobots(noIndex?: boolean, noFollow?: boolean): Metadata["robots"] {
  if (noIndex && noFollow) return ROBOTS_NOINDEX_NOFOLLOW;
  if (noIndex) return ROBOTS_NOINDEX_FOLLOW;
  if (noFollow) {
    return {
      index: true,
      follow: false,
      googleBot: { index: true, follow: false },
    };
  }
  return ROBOTS_INDEX_FOLLOW;
}

/**
 * Centralized metadata builder supporting both preconfigured static route keys
 * and dynamic route metadata objects (hotels, tours, destinations, etc.).
 */
export function buildMetadata(pageKeyOrInput: PageSeoKey | BuildMetadataInput): Metadata {
  const config: BuildMetadataInput =
    typeof pageKeyOrInput === "string"
      ? { ...PAGE_SEO[pageKeyOrInput] }
      : pageKeyOrInput;

  const canonicalPath = buildCanonicalPath(config.canonical);
  const canonicalUrl = buildCanonicalUrl(canonicalPath);
  const titleString = resolveTitleString(config.title);
  const resolvedTitle: Metadata["title"] =
    typeof config.title === "string" &&
    (config.title.endsWith(`| ${SITE_NAME}`) || config.title.startsWith(`${SITE_NAME} `))
      ? { absolute: config.title }
      : config.title;
  const ogTitle = config.ogTitle || titleString;
  const ogDescription = config.ogDescription || config.description;
  const twitterTitle = config.twitterTitle || ogTitle;
  const twitterDescription = config.twitterDescription || ogDescription;

  const images =
    config.images && config.images.length > 0
      ? config.images.map((img) => ({
          url: resolveSeoImageUrl(img.url, OG_IMAGE),
          width: img.width ?? 1200,
          height: img.height ?? 630,
          alt: img.alt || `${titleString} — ${SITE_NAME}`,
        }))
      : [
          {
            url: resolveSeoImageUrl(OG_IMAGE),
            width: 1200,
            height: 630,
            alt: `${SITE_NAME} — Book Verified Hotels & Tours Across India`,
          },
        ];

  return {
    title: resolvedTitle,
    description: config.description,
    keywords: config.keywords ?? DEFAULT_KEYWORDS,
    alternates: {
      canonical: canonicalPath,
    },
    robots: resolveRobots(config.noIndex, config.noFollow),
    openGraph: {
      type: config.ogType ?? "website",
      locale: LOCALE,
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: ogTitle,
      description: ogDescription,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: twitterTitle,
      description: twitterDescription,
      images: images.map((img) => img.url),
    },
  };
}
