import { SITE_URL } from "./config";

/**
 * Normalizes a URL path to enforce consistent canonical URLs without
 * query parameters, hash fragments, duplicate slashes, or trailing slashes (except root "/").
 */
export function normalizePath(pathname: string): string {
  const withoutOrigin = pathname.startsWith("http")
    ? (() => {
        try {
          return new URL(pathname).pathname;
        } catch {
          return "/";
        }
      })()
    : pathname;

  const withoutQueryOrHash = withoutOrigin.split(/[?#]/)[0] || "/";
  const collapsed = withoutQueryOrHash.replace(/\/{2,}/g, "/");
  const withLeading = collapsed.startsWith("/") ? collapsed : `/${collapsed}`;

  if (withLeading.length > 1 && withLeading.endsWith("/")) {
    return withLeading.slice(0, -1);
  }
  return withLeading;
}

/**
 * Returns the canonical relative path for Next.js `alternates.canonical`.
 */
export function buildCanonicalPath(pathname: string): string {
  return normalizePath(pathname);
}

/**
 * Returns the fully qualified canonical URL for Open Graph, JSON-LD, and sitemaps.
 */
export function buildCanonicalUrl(pathname: string): string {
  const normalized = normalizePath(pathname);
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

/**
 * Resolves a possibly relative image URL to a fully qualified absolute URL.
 */
export function resolveSeoImageUrl(imageUrl?: string | null, fallback = "/hotels/hotel-room.png"): string {
  const target = imageUrl && imageUrl.trim() ? imageUrl.trim() : fallback;
  if (target.startsWith("http://") || target.startsWith("https://")) {
    return target;
  }
  const normalizedPath = target.startsWith("/") ? target : `/${target}`;
  return `${SITE_URL}${normalizedPath}`;
}
