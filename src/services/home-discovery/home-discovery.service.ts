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
