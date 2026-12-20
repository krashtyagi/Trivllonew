import { cache } from "react";
import { fetchApiJson } from "./api";
import type { HomeSectionItem } from "./hotels";
import type { RankedResponse } from "@/services/hotel/hotel.service";
import type { RankedTourResponse } from "@/services/tours/tours.service";

export const HOME_FEED_PAGE_SIZE = 2;
export const HOTEL_SECTIONS_PAGE_SIZE = 4;
export const TOUR_SECTIONS_PAGE_SIZE = 4;

export interface DiscoverySectionMeta {
  _id: string;
  key: string;
  title: string;
  subtitle: string;
  sectionType:
    | "destinations"
    | "curated"
    | "budget_friendly"
    | "new_on_platform"
    | "top_rated";
  entityScope: "hotel" | "tour" | "mixed" | "destination";
  limit: number;
  maxPrice: number | null;
  daysWindow: number | null;
  bannerAfter: "A" | "B" | "C" | null;
  order: number;
}

export interface DiscoverySectionPayload {
  section: DiscoverySectionMeta;
  items: Array<
    HomeSectionItem & {
      itemType?: "hotel" | "tour" | "destination";
      badgeLabel?: string;
      subtitle?: string;
    }
  >;
}

export interface HomeFeedResponse {
  success: boolean;
  sections: DiscoverySectionPayload[];
  page: number;
  limit: number;
  totalSections: number;
  hasMore: boolean;
  nextPage: number | null;
}

export interface PaginatedSectionsResponse {
  success: boolean;
  sections: Array<{
    section: {
      _id: string;
      tagline: string;
      city: string;
      aliases?: string[];
      order?: number;
      limit?: number;
    };
    items: Array<
      HomeSectionItem & {
        itemType?: "hotel" | "tour" | "destination";
      }
    >;
  }>;
  page: number;
  limit: number;
  totalSections: number;
  hasMore: boolean;
  nextPage: number | null;
}

export const getHomeFeedServer = cache(
  async (page = 1, limit = 2): Promise<HomeFeedResponse> => {
    const res = await fetchApiJson<HomeFeedResponse>(
      `/home/feed?page=${page}&limit=${limit}`,
      { revalidate: 60 },
    );
    if (!res.ok || !res.data) {
      return {
        success: false,
        sections: [],
        page,
        limit,
        totalSections: 0,
        hasMore: false,
        nextPage: null,
      };
    }
    return {
      success: Boolean(res.data.success),
      sections: Array.isArray(res.data.sections) ? res.data.sections : [],
      page: res.data.page ?? page,
      limit: res.data.limit ?? limit,
      totalSections: res.data.totalSections ?? 0,
      hasMore: Boolean(res.data.hasMore),
      nextPage: res.data.nextPage ?? null,
    };
  },
);

export const getHotelSectionsServer = cache(
  async (page = 1, limit = 4): Promise<PaginatedSectionsResponse> => {
    const res = await fetchApiJson<PaginatedSectionsResponse>(
      `/hotels/home/sections?page=${page}&limit=${limit}`,
      { revalidate: 60 },
    );
    if (!res.ok || !res.data) {
      return {
        success: false,
        sections: [],
        page,
        limit,
        totalSections: 0,
        hasMore: false,
        nextPage: null,
      };
    }
    return {
      success: Boolean(res.data.success),
      sections: Array.isArray(res.data.sections) ? res.data.sections : [],
      page: res.data.page ?? page,
      limit: res.data.limit ?? limit,
      totalSections: res.data.totalSections ?? 0,
      hasMore: Boolean(res.data.hasMore),
      nextPage: res.data.nextPage ?? null,
    };
  },
);

export const getTourSectionsServer = cache(
  async (page = 1, limit = 4): Promise<PaginatedSectionsResponse> => {
    const res = await fetchApiJson<PaginatedSectionsResponse>(
      `/tours/home/sections?page=${page}&limit=${limit}`,
      { revalidate: 60 },
    );
    if (!res.ok || !res.data) {
      return {
        success: false,
        sections: [],
        page,
        limit,
        totalSections: 0,
        hasMore: false,
        nextPage: null,
      };
    }
    return {
      success: Boolean(res.data.success),
      sections: Array.isArray(res.data.sections) ? res.data.sections : [],
      page: res.data.page ?? page,
      limit: res.data.limit ?? limit,
      totalSections: res.data.totalSections ?? 0,
      hasMore: Boolean(res.data.hasMore),
      nextPage: res.data.nextPage ?? null,
    };
  },
);

export const getRankedHotelsServer = cache(
  async (
    rank: "A" | "B" | "C",
    page = 1,
    limit = 10,
  ): Promise<RankedResponse> => {
    const res = await fetchApiJson<RankedResponse>(
      `/hotels/ranked?rank=${rank}&page=${page}&limit=${limit}`,
      { revalidate: 60 },
    );
    if (!res.ok || !res.data) {
      return {
        success: false,
        items: [],
        total: 0,
        page,
        limit,
        hasMore: false,
      };
    }
    return res.data;
  },
);

export const getRankedTourCompaniesServer = cache(
  async (
    rank: "A" | "B" | "C",
    page = 1,
    limit = 10,
  ): Promise<RankedTourResponse> => {
    const res = await fetchApiJson<RankedTourResponse>(
      `/tours/ranked?rank=${rank}&page=${page}&limit=${limit}`,
      { revalidate: 60 },
    );
    if (!res.ok || !res.data) {
      return {
        success: false,
        items: [],
        total: 0,
        page,
        limit,
        hasMore: false,
      };
    }
    return res.data;
  },
);
