import { cache } from "react";
import type { Hotel, HotelAddress } from "@/types";
import { fetchApiJson } from "./api";

export interface HomeHotelSummary {
  _id: string;
  name: string;
  city: string;
  country?: string;
  address?: string | HotelAddress;
  rating?: number;
  numReviews?: number;
  amenities?: string[];
  image?: string;
  startingPrice?: number;
  isFavorite?: boolean;
  updatedAt?: string;
}

export interface HomeSectionItem {
  id: string;
  _id: string;
  title: string;
  location: string;
  image: string;
  href: string;
  price: number | null;
  rating?: number;
  numReviews?: number;
  amenities?: string[];
  isFavorite?: boolean;
}

export interface HomeSection {
  section: {
    _id: string;
    tagline: string;
    city: string;
    aliases?: string[];
    order?: number;
    limit?: number;
  };
  items: HomeSectionItem[];
}

export interface HomeHotelsResponse {
  success: boolean;
  count: number;
  data: HomeHotelSummary[];
  sections: HomeSection[];
  reachable?: boolean;
}

const OBJECT_ID_REGEX = /^[a-f\d]{24}$/i;

export function isValidObjectId(id: string): boolean {
  return OBJECT_ID_REGEX.test(id.trim());
}

/**
 * Deduplicated per-request fetch of all active verified hotels & home sections.
 * Shared across /, /hotels, /destinations/[city], and sitemap.ts.
 */
export const getHomeHotelsServer = cache(async (): Promise<HomeHotelsResponse> => {
  const result = await fetchApiJson<HomeHotelsResponse>("/hotels/home", {
    revalidate: 60,
  });

  if (!result.ok || !result.data) {
    return {
      success: false,
      count: 0,
      data: [],
      sections: [],
      reachable: false,
    };
  }

  return {
    success: Boolean(result.data.success),
    count: result.data.count ?? (Array.isArray(result.data.data) ? result.data.data.length : 0),
    data: Array.isArray(result.data.data) ? result.data.data : [],
    sections: Array.isArray(result.data.sections) ? result.data.sections : [],
    reachable: true,
  };
});

/**
 * Deduplicated per-request fetch of an individual verified active hotel by ID.
 * Returns null cleanly for invalid ObjectIds, missing hotels, or unverified/inactive listings
 * so generateMetadata and page.tsx share one cached request and trigger 404/noindex properly.
 */
export const getHotelDetailsServer = cache(async (hotelId: string): Promise<Hotel | null> => {
  const cleanId = hotelId.trim();
  if (!isValidObjectId(cleanId)) {
    return null;
  }

  const result = await fetchApiJson<{ success?: boolean; data?: Hotel }>(
    `/hotels/${encodeURIComponent(cleanId)}`,
    { revalidate: 60 },
  );

  if (!result.ok || !result.data?.data) {
    return null;
  }

  const hotel = result.data.data;
  if (!hotel._id || !hotel.name) {
    return null;
  }

  return hotel;
});

/**
 * Fetches verified active hotels filtered for a given city query directly from backend.
 */
export const getHotelsByCityServer = cache(async (city: string, limit = 50): Promise<HomeHotelSummary[]> => {
  const trimmed = city.trim();
  if (!trimmed) return [];

  const result = await fetchApiJson<{ success?: boolean; data?: HomeHotelSummary[] }>(
    `/hotels?city=${encodeURIComponent(trimmed)}&limit=${limit}`,
    { revalidate: 60 },
  );

  if (!result.ok || !Array.isArray(result.data?.data)) {
    return [];
  }

  return result.data.data;
});
