import type { MetadataRoute } from "next";
import { buildCanonicalUrl, resolveSeoImageUrl } from "@/lib/seo";
import { getAllBlogPosts } from "@/lib/blog-data";
import { getHomeHotelsServer } from "@/lib/server/hotels";
import { getTourCompaniesServer } from "@/lib/server/tours";
import {
  CURATED_DESTINATIONS,
  getAllActiveDestinationSummaries,
  toCitySlug,
} from "@/lib/server/destinations";

export const dynamic = "force-dynamic";

const HOTEL_SHOWCASE_IMAGES = [
  "/hotels/hotel-room.png",
  "/hotels/room1.png",
  "/hotels/room2.png",
  "/hotels/room3.png",
  "/hotels/roomIdeal.png",
  "/hotels/img1.png",
  "/hotels/img2.png",
  "/hotels/img3.jpg",
  "/hotels/img4.png",
  "/hotels/img5.png",
  "/hotels/img6.png",
  "/hotels/img7.png",
  "/hotels/img8.png",
];

const TOUR_SHOWCASE_IMAGES = [
  "/tours/tour-image.png",
  "/tours/tour.png",
];

function normalizeSitemapImages(candidates: Array<string | null | undefined>): string[] {
  const seen = new Set<string>();
  for (const raw of candidates) {
    if (!raw || typeof raw !== "string") continue;
    const trimmed = raw.trim();
    if (!trimmed) continue;
    // Skip dynamic avatar SVGs or non-image placeholders
    if (trimmed.includes("dicebear.com") || trimmed.endsWith(".svg")) continue;
    const absolute = resolveSeoImageUrl(trimmed, "/hotels/hotel-room.png");
    seen.add(absolute);
  }
  return Array.from(seen);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();
  const now = new Date();

  const register = (
    path: string,
    options: Omit<MetadataRoute.Sitemap[number], "url">,
  ) => {
    const url = buildCanonicalUrl(path);
    if (!entries.has(url)) {
      entries.set(url, { url, ...options });
    }
  };

  // Fetch live verified hotels, tour companies, and destination summaries in parallel
  const [homeHotelsRes, tourCompaniesRes, destinationSummaries, posts] =
    await Promise.all([
      getHomeHotelsServer(),
      getTourCompaniesServer({ limit: 500 }),
      getAllActiveDestinationSummaries(),
      getAllBlogPosts(),
    ]);

  const liveHotelImages = homeHotelsRes.data
    .map((hotel) => hotel.image)
    .filter((img): img is string => Boolean(img));

  const liveTourImages = tourCompaniesRes.data
    .map((company) => company.thumbnail || company.image || company.logo)
    .filter((img): img is string => Boolean(img));

  // Core static public routes (exclude search filter routes /hotels/find & /tours/find and redirects)
  register("/", {
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
    images: normalizeSitemapImages([
      "/hotels/hotel-room.png",
      "/tours/tour-image.png",
      "/hotels/img1.png",
      "/hotels/img2.png",
      "/hotels/room1.png",
      ...liveHotelImages.slice(0, 12),
    ]),
  });

  register("/hotels", {
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.95,
    images: normalizeSitemapImages([
      ...HOTEL_SHOWCASE_IMAGES,
      ...liveHotelImages,
    ]),
  });

  register("/tours", {
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.9,
    images: normalizeSitemapImages([
      ...TOUR_SHOWCASE_IMAGES,
      ...liveTourImages,
    ]),
  });

  register("/destinations", {
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
    images: normalizeSitemapImages([
      "/hotels/hotel-room.png",
      "/tours/tour-image.png",
      ...liveHotelImages.slice(0, 8),
    ]),
  });

  const legalLastUpdated = new Date("2026-06-14");

  register("/about-us", {
    lastModified: legalLastUpdated,
    changeFrequency: "monthly",
    priority: 0.7,
  });
  register("/partner-with-us", {
    lastModified: legalLastUpdated,
    changeFrequency: "monthly",
    priority: 0.75,
    images: normalizeSitemapImages(["/hotels/hotel-room.png", "/tours/tour-image.png"]),
  });
  register("/privacy-policy", {
    lastModified: legalLastUpdated,
    changeFrequency: "yearly",
    priority: 0.4,
  });
  register("/terms-of-services", {
    lastModified: legalLastUpdated,
    changeFrequency: "yearly",
    priority: 0.4,
  });
  register("/blog", {
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
    images: normalizeSitemapImages(
      posts.filter((p) => !p.noIndex).map((p) => p.coverImage),
    ),
  });

  const backendReachable = Boolean(
    homeHotelsRes.reachable || tourCompaniesRes.reachable,
  );
  const curatedSlugs = new Set(CURATED_DESTINATIONS.map((d) => d.slug));

  const imagesByCitySlug = new Map<string, string[]>();
  for (const hotel of homeHotelsRes.data) {
    if (!hotel.city || !hotel.image) continue;
    const citySlug = toCitySlug(hotel.city);
    const list = imagesByCitySlug.get(citySlug) || [];
    list.push(hotel.image);
    imagesByCitySlug.set(citySlug, list);
  }
  for (const company of tourCompaniesRes.data) {
    const city = company.city || company.location?.city;
    const img = company.thumbnail || company.image || company.logo;
    if (!city || !img) continue;
    const citySlug = toCitySlug(city);
    const list = imagesByCitySlug.get(citySlug) || [];
    list.push(img);
    imagesByCitySlug.set(citySlug, list);
  }

  // Quality destination landing pages
  for (const dest of destinationSummaries) {
    const hasInventory = dest.hotelCount > 0 || dest.tourCount > 0;
    const includeOfflineCurated = !backendReachable && curatedSlugs.has(dest.slug);

    if (hasInventory || includeOfflineCurated) {
      const cityImages = imagesByCitySlug.get(dest.slug) || [];
      register(`/destinations/${dest.slug}`, {
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
        images: normalizeSitemapImages([
          ...cityImages,
          "/hotels/hotel-room.png",
          "/tours/tour-image.png",
        ]),
      });
    }
  }

  // Verified active hotel detail pages
  for (const hotel of homeHotelsRes.data) {
    if (!hotel._id) continue;
    const parsedUpdated = hotel.updatedAt ? new Date(hotel.updatedAt) : now;
    const lastModified = Number.isNaN(parsedUpdated.getTime())
      ? now
      : parsedUpdated;

    register(`/hotels/${hotel._id}`, {
      lastModified,
      changeFrequency: "daily",
      priority: 0.85,
      images: normalizeSitemapImages([hotel.image, "/hotels/hotel-room.png"]),
    });
  }

  // Verified active tour operator detail pages
  for (const company of tourCompaniesRes.data) {
    if (!company._id) continue;
    register(`/tours/${company._id}`, {
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
      images: normalizeSitemapImages([
        company.thumbnail,
        company.image,
        company.logo,
        "/tours/tour-image.png",
      ]),
    });
  }

  // Published & indexable blog posts only
  for (const post of posts) {
    if (post.noIndex || post.slug === "best-weekend-getaways-from-delhi") {
      continue;
    }
    const postDate = new Date(post.updatedAt || post.publishedAt);
    register(`/blog/${post.slug}`, {
      lastModified: Number.isNaN(postDate.getTime()) ? now : postDate,
      changeFrequency: "monthly",
      priority: 0.75,
      images: normalizeSitemapImages([post.coverImage]),
    });
  }

  return Array.from(entries.values());
}
