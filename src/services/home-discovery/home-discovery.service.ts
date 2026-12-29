import { axiosApi } from "@/lib/axios";
import type { HomeFeedResponse } from "@/lib/server/home-discovery";

export const getHomeDiscoveryFeed = async (
  page = 1,
  limit = 2,
): Promise<HomeFeedResponse> => {
  try {
    const res = await axiosApi.get("/home/feed", {
      params: { page, limit },
    });
    return res.data as HomeFeedResponse;
  } catch (error) {
    console.error("Error fetching home discovery feed:", error);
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
};

export interface PopularDestinationRecord {
  _id: string;
  name: string;
  cityQuery: string;
  imageUrl: string;
  state?: string;
  tagline?: string;
  badgeLabel?: string;
}

export const getActivePopularDestinations = async (): Promise<{
  success: boolean;
  count: number;
  data: PopularDestinationRecord[];
}> => {
  try {
    const res = await axiosApi.get("/home/destinations");
    return res.data as {
      success: boolean;
      count: number;
      data: PopularDestinationRecord[];
    };
  } catch (error) {
    console.error("Error fetching popular destinations:", error);
    return { success: false, count: 0, data: [] };
  }
};
