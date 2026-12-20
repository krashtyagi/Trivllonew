"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getHomeDiscoveryFeed } from "./home-discovery.service";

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
