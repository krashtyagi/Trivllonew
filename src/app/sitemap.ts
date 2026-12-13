import type { MetadataRoute } from "next";
import { buildCanonicalUrl } from "@/lib/seo";
import { getAllBlogPosts } from "@/lib/blog-data";
import { getHomeHotelsServer } from "@/lib/server/hotels";
import { getTourCompaniesServer } from "@/lib/server/tours";
import {
  CURATED_DESTINATIONS,
  getAllActiveDestinationSummaries,
} from "@/lib/server/destinations";

export const dynamic = "force-dynamic";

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

  // Core static public routes (exclude search filter routes /hotels/find & /tours/find and redirects)
  register("/", {
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });
  register("/hotels", {
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.95,
  });
  register("/tours", {
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.9,
  });
  register("/destinations", {
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  });
  register("/about-us", {
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  });
  register("/partner-with-us", {
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });
  register("/privacy-policy", {
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.4,
  });
  register("/terms-of-services", {
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.4,
  });
  register("/blog", {
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  });

  // Fetch live verified hotels, tour companies, and destination summaries in parallel
  const [homeHotelsRes, tourCompaniesRes, destinationSummaries, posts] =
    await Promise.all([
      getHomeHotelsServer(),
      getTourCompaniesServer({ limit: 500 }),
      getAllActiveDestinationSummaries(),
      getAllBlogPosts(),
    ]);

  const backendReachable = Boolean(
    homeHotelsRes.reachable || tourCompaniesRes.reachable,
  );
  const curatedSlugs = new Set(CURATED_DESTINATIONS.map((d) => d.slug));

  // Quality destination landing pages
  for (const dest of destinationSummaries) {
    const hasInventory = dest.hotelCount > 0 || dest.tourCount > 0;
    const includeOfflineCurated = !backendReachable && curatedSlugs.has(dest.slug);

    if (hasInventory || includeOfflineCurated) {
      register(`/destinations/${dest.slug}`, {
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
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
    });
  }

  // Verified active tour operator detail pages
  for (const company of tourCompaniesRes.data) {
    if (!company._id) continue;
    register(`/tours/${company._id}`, {
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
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
    });
  }

  return Array.from(entries.values());
}
