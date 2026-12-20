"use client";

import { cn } from "@/lib/utils";
import React, { useMemo, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { MapPin } from "lucide-react";
import { PopularDestinationCarousel } from "../carousel/tabs-carousel";
import type { Item } from "../carousel/onlyColursel";
import type { HotelFramePageProps } from "@/app/(home)/(categories)/hotels/page";
import FrameColursals from "./frame_coloursals";
import RankedBanner, { prefetchRankedBanner } from "../addimage/RankedBanner";
import {
  BannerSkeleton,
  CarouselRowSkeleton,
} from "../loader/skeleton";
import { useInfiniteHotelSections } from "@/services/hotel/querys";
import { HOTEL_SECTIONS_PAGE_SIZE } from "@/lib/server/home-discovery";

export type SectionConfig = {
  _id?: string;
  tagline: string;
  city: string;
  limit?: number;
  aliases?: string[];
  order?: number;
};

export type DestinationSectionWithItems = {
  section: SectionConfig;
  items: Item[];
};

const getBannerRankForIndex = (idx: number): "A" | "B" | "C" | null => {
  if (idx === 0) return "A";
  if (idx === 2) return "B";
  if (idx === 4) return "C";
  return null;
};

const MainFramePage = ({ className, type, popularTrends }: HotelFramePageProps) => {
  const queryClient = useQueryClient();
  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    error,
  } = useInfiniteHotelSections(HOTEL_SECTIONS_PAGE_SIZE);

  const renderedSections: DestinationSectionWithItems[] = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap((page: any) => page?.sections || []);
  }, [data]);

  // Prefetch top Banner A immediately and upcoming B/C banners as user scrolls
  const prefetchedRanksRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    const prefetchIfNeeded = (rank: "A" | "B" | "C") => {
      if (prefetchedRanksRef.current.has(rank)) return;
      prefetchedRanksRef.current.add(rank);
      prefetchRankedBanner(queryClient, "hotel", rank);
    };

    if (renderedSections.length >= 1) prefetchIfNeeded("A");
    if (renderedSections.length >= 2) prefetchIfNeeded("B");
    if (renderedSections.length >= 4 || !hasNextPage) prefetchIfNeeded("C");
  }, [renderedSections.length, hasNextPage, queryClient]);

  // Real backend infinite-scroll sentinel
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

  if (isLoading && renderedSections.length === 0) {
    return (
      <FrameColursals className={cn(className, "w-full")}>
        <CarouselRowSkeleton variant="listing" />
        <BannerSkeleton />
        <CarouselRowSkeleton variant="listing" />
      </FrameColursals>
    );
  }

  return (
    <FrameColursals className={cn(className, "w-full")}>
      {renderedSections.map(({ section, items }, i) => {
        const bannerRank = getBannerRankForIndex(i);
        return (
          <React.Fragment key={section._id || section.tagline}>
            <div className="w-full">
              <PopularDestinationCarousel
                tagline={section.tagline}
                city={section.city}
                tabs={popularTrends?.[0]?.tabs || undefined}
                type={type}
                items={items}
                isLoading={false}
                icon={
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                }
              />
            </div>

            {bannerRank && (
              <RankedBanner
                rank={bannerRank}
                entityType="hotel"
                eager={bannerRank === "A"}
              />
            )}
          </React.Fragment>
        );
      })}

      {!isLoading && renderedSections.length === 1 && (
        <RankedBanner rank="B" entityType="hotel" />
      )}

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

      {error && (
        <p className="text-red-500 text-center py-4 text-sm">
          Failed to load hotels: {(error as Error).message}
        </p>
      )}
    </FrameColursals>
  );
};

export default MainFramePage;
