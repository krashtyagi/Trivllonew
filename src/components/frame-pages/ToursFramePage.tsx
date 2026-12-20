"use client";

import React, { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { Compass, MapPin, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import FrameColursals from "./frame_coloursals";
import { PopularDestinationCarousel } from "../carousel/tabs-carousel";
import type { Item } from "../carousel/onlyColursel";
import type { HotelFramePageProps } from "@/app/(home)/(categories)/hotels/page";
import RankedBanner, { prefetchRankedBanner } from "../addimage/RankedBanner";
import {
  BannerSkeleton,
  CarouselRowSkeleton,
} from "../loader/skeleton";
import { useInfiniteTourSections } from "@/services/tours/tours.queries";
import { TOUR_SECTIONS_PAGE_SIZE } from "@/lib/server/home-discovery";

const getTourBannerRank = (idx: number): "A" | "B" | "C" | null => {
  if (idx === 0) return "A";
  if (idx === 2) return "B";
  if (idx === 4) return "C";
  return null;
};

const MainFramePage = ({ className, type }: HotelFramePageProps) => {
  const queryClient = useQueryClient();
  const {
    data,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    error,
  } = useInfiniteTourSections(TOUR_SECTIONS_PAGE_SIZE);

  const renderedSections = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap((page: any) => page?.sections || []);
  }, [data]);

  // Prefetch top Banner A immediately and upcoming B/C banners as user scrolls
  const prefetchedRanksRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    const prefetchIfNeeded = (rank: "A" | "B" | "C") => {
      if (prefetchedRanksRef.current.has(rank)) return;
      prefetchedRanksRef.current.add(rank);
      prefetchRankedBanner(queryClient, "tour", rank);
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
      {renderedSections.length === 0 && !hasNextPage ? (
        <div className="rounded-2xl border border-dashed border-border p-10 text-center space-y-3">
          <Compass className="h-9 w-9 mx-auto text-emerald-600/70" />
          <h2 className="text-lg font-bold text-foreground">
            Verified Tour Operators Coming Soon
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            We are onboarding verified tour agencies and guided itineraries across India. Browse verified stays in the meantime.
          </p>
          <Link
            href="/hotels"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2 text-xs font-semibold transition-colors"
          >
            Explore Verified Hotels <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        renderedSections.map(({ section, items }: any, i: number) => {
          const bannerRank = getTourBannerRank(i);
          return (
            <React.Fragment key={section._id || section.tagline}>
              <div className="w-full">
                <PopularDestinationCarousel
                  tagline={section.tagline}
                  city={section.city || undefined}
                  type={type || "tours"}
                  items={items as Item[]}
                  isLoading={false}
                  viewAllHref={
                    section.city
                      ? `/tours/find?city=${encodeURIComponent(String(section.city).toLowerCase())}`
                      : "/tours/find"
                  }
                  icon={
                    i === 0 ? (
                      <Compass className="h-3.5 w-3.5 shrink-0 text-primary" />
                    ) : (
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                    )
                  }
                />
              </div>

              {bannerRank && (
                <RankedBanner
                  rank={bannerRank}
                  entityType="tour"
                  eager={bannerRank === "A"}
                />
              )}
            </React.Fragment>
          );
        })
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
          Failed to load tours: {(error as Error).message}
        </p>
      )}
    </FrameColursals>
  );
};

export default MainFramePage;
