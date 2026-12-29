"use client";

import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {
  getHomeDiscoveryFeed,
  getActivePopularDestinations,
} from "./home-discovery.service";

export const HOME_FEED_PAGE_SIZE = 2;

export const useInfiniteHomeFeed = (limit = HOME_FEED_PAGE_SIZE) => {
  return useInfiniteQuery({
    queryKey: ["home_discovery_feed", limit],
    queryFn: ({ pageParam = 1 }) =>
      getHomeDiscoveryFeed(pageParam as number, limit),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage?.hasMore ? lastPage.nextPage ?? lastPage.page + 1 : undefined,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });
};

export const usePopularDestinations = () => {
  return useQuery({
    queryKey: ["popular_destinations_carousel"],
    queryFn: getActivePopularDestinations,
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });
};
