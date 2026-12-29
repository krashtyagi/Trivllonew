"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Compass, MapPin, Sparkles, Tag, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import FrameColursals from "./frame_coloursals";
import { PopularDestinationCarousel } from "../carousel/tabs-carousel";
import type { Item } from "../carousel/onlyColursel";
import RankedBanner, { prefetchRankedBanner } from "../addimage/RankedBanner";
import {
  BannerSkeleton,
  CarouselRowSkeleton,
} from "../loader/skeleton";
import { useInfiniteHomeFeed } from "@/services/home-discovery/home-discovery.queries";
import {
  HOME_FEED_PAGE_SIZE,
  type DiscoverySectionPayload,
} from "@/lib/server/home-discovery";

function getSectionIcon(sectionType: DiscoverySectionPayload["section"]["sectionType"]) {
  switch (sectionType) {
    case "destinations":
      return <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />;
    case "budget_friendly":
      return <Tag className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />;
    case "new_on_platform":
      return <Clock className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />;
    case "top_rated":
      return <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />;
    default:
      return <Compass className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />;
  }
}

function getSectionViewAllHref(
  section: DiscoverySectionPayload["section"],
): string {
  if (section.sectionType === "destinations") return "/destinations";
  if (section.entityScope === "tour") return "/tours";
  if (section.sectionType === "budget_friendly") return "/hotels/destination?sort=price_asc";
  return "/hotels";
}

export default function HomeDiscoveryFramePage({
  className,
}: {
  className?: string;
}) {
  const queryClient = useQueryClient();
  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteHomeFeed(HOME_FEED_PAGE_SIZE);

  const sections: DiscoverySectionPayload[] = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap((page) => page.sections || []);
  }, [data]);

  // Prefetch upcoming ranked banners progressively as pages load
  const prefetchedRanksRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    if (typeof window === "undefined") return;
    const loadedCount = sections.length;

    const prefetchIfNeeded = (rank: "A" | "B" | "C") => {
      if (prefetchedRanksRef.current.has(rank)) return;
      prefetchedRanksRef.current.add(rank);
      prefetchRankedBanner(queryClient, "hotel", rank);
    };

    if (loadedCount >= 1) prefetchIfNeeded("A");
    if (loadedCount >= 2) prefetchIfNeeded("B");
    if (loadedCount >= 3 || !hasNextPage) prefetchIfNeeded("C");
  }, [sections.length, hasNextPage, queryClient]);

  // Infinite scroll sentinel to fetch next chunk of discovery carousels from backend
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "400px 0px", threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading && sections.length === 0) {
    return (
      <FrameColursals className={cn(className, "w-full")}>
        <CarouselRowSkeleton variant="destination" />
        <BannerSkeleton />
        <CarouselRowSkeleton variant="listing" />
      </FrameColursals>
    );
  }

  return (
    <FrameColursals className={cn(className, "w-full")}>
      {sections.map(({ section, items }, idx) => {
        const isDest = section.sectionType === "destinations";
        const bannerRank = section.bannerAfter;

        return (
          <React.Fragment key={section._id || section.key}>
            <div className="w-full">
              <PopularDestinationCarousel
                tagline={section.title}
                subtitle={section.subtitle}
                type={section.entityScope === "tour" ? "tours" : "hotels"}
                items={items as Item[]}
                isLoading={false}
                isDestination={isDest}
                galleryCardHide={isDest || section.sectionType === "curated"}
                viewAllHref={getSectionViewAllHref(section)}
                icon={getSectionIcon(section.sectionType)}
              />
            </div>

            {bannerRank && (
              <RankedBanner
                rank={bannerRank}
                entityType="hotel"
                eager={idx === 0 || bannerRank === "A"}
              />
            )}
          </React.Fragment>
        );
      })}

      {/* Scroll-triggered pagination sentinel & shimmer skeletons */}
      {hasNextPage && (
        <div ref={sentinelRef} className="w-full space-y-6 pt-2">
          {isFetchingNextPage && (
            <>
              <CarouselRowSkeleton variant="listing" />
              <CarouselRowSkeleton variant="listing" />
            </>
          )}
        </div>
      )}
    </FrameColursals>
  );
}
