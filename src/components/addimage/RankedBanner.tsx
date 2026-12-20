"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Crown,
  Headphones,
  MapPin,
  Play,
  ShieldCheck,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useQueryClient, type QueryClient } from "@tanstack/react-query";
import { useGetRankedHotels } from "@/services/hotel/querys";
import { useGetRankedTourCompanies } from "@/services/tours/tours.queries";
import { getRankedHotels } from "@/services/hotel/hotel.service";
import { getRankedTourCompanies } from "@/services/tours/tours.service";
import { RouterPush } from "../RouterPush";
import { optimizeCloudinaryUrl, IMAGE_PRESETS } from "@/lib/image-optimizer";

export function prefetchRankedBanner(
  queryClient: QueryClient,
  entityType: "hotel" | "tour",
  rank: "A" | "B" | "C",
) {
  const queryKey =
    entityType === "hotel"
      ? ["ranked_hotels", rank]
      : ["ranked_tour_companies", rank];

  return queryClient.prefetchInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam = 1 }) =>
      entityType === "hotel"
        ? getRankedHotels(rank, pageParam as number, 10)
        : getRankedTourCompanies(rank, pageParam as number, 10),
    initialPageParam: 1,
    staleTime: 60 * 1000,
  });
}

type RankedBannerProps = {
  rank: "A" | "B" | "C";
  entityType: "hotel" | "tour";
  eager?: boolean;
};

type BannerItem = {
  _id: string;
  name: string;
  city: string;
  image: string | null;
  rating?: number;
  numReviews?: number;
  description?: string;
};

type ViewportTier = "mobile" | "tablet" | "desktop";

const SLIDE_INTERVAL = 4800;
const PREFETCH_THRESHOLD = 8;
const PAGE_SIZE = 10;

const RANK_CONFIG = {
  A: {
    label: "Premium",
    accentText: "text-amber-300",
    mobileBadge:
      "border-amber-400/40 bg-gradient-to-r from-amber-950/70 via-black/80 to-amber-950/60 text-amber-200 shadow-[0_0_15px_rgba(251,191,36,0.3)]",
    centerBorder:
      "border-black/15 dark:border-white/25 shadow-[0_36px_85px_-12px_rgba(15,23,42,0.68),0_16px_34px_-8px_rgba(15,23,42,0.46),0_0_0_1px_rgba(251,191,36,0.24)]",
  },
  B: {
    label: "Recommended",
    accentText: "text-sky-300",
    mobileBadge:
      "border-blue-400/40 bg-gradient-to-r from-blue-950/70 via-black/80 to-blue-950/60 text-blue-200 shadow-[0_0_15px_rgba(59,130,246,0.3)]",
    centerBorder:
      "border-black/15 dark:border-white/25 shadow-[0_36px_85px_-12px_rgba(15,23,42,0.68),0_16px_34px_-8px_rgba(15,23,42,0.46),0_0_0_1px_rgba(56,189,248,0.24)]",
  },
  C: {
    label: "Featured",
    accentText: "text-emerald-300",
    mobileBadge:
      "border-emerald-400/40 bg-gradient-to-r from-emerald-950/70 via-black/80 to-emerald-950/60 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.3)]",
    centerBorder:
      "border-black/15 dark:border-white/25 shadow-[0_36px_85px_-12px_rgba(15,23,42,0.68),0_16px_34px_-8px_rgba(15,23,42,0.46),0_0_0_1px_rgba(16,185,129,0.24)]",
  },
} as const;

function splitName(name: string) {
  if (!name) return { first: "Hotel", rest: "Trivllo" };
  const words = name.trim().split(/\s+/);
  if (words.length <= 2) {
    return { first: words[0], rest: words.slice(1).join(" ") || "Trivllo" };
  }
  const mid = Math.ceil(words.length / 2);
  return {
    first: words.slice(0, mid).join(" "),
    rest: words.slice(mid).join(" "),
  };
}

function getReviewLabel(rating?: number, count?: number) {
  if (typeof count === "number" && count > 0) {
    const score =
      typeof rating === "number" && rating > 0 ? rating.toFixed(1) : "—";
    return { score, sub: `${count} ${count === 1 ? "review" : "reviews"}` };
  }
  if (typeof rating === "number" && rating > 0) {
    return { score: rating.toFixed(1), sub: "Verified" };
  }
  return { score: "New", sub: "Verified" };
}

function getConcaveMetrics(containerWidth: number) {
  const cw = Math.max(320, containerWidth);

  if (cw < 640) {
    const centerW = Math.round(cw * 0.54);
    const centerH = Math.max(255, Math.min(315, Math.round(centerW * 0.86)));
    const wingW = Math.round(centerW * 0.52);
    const wingH = Math.round(centerH * 0.88);
    return {
      tier: "mobile" as ViewportTier,
      centerW,
      centerH,
      wingW,
      wingH,
      stageH: centerH + 46,
      maxAllowedWings: cw >= 540 ? 2 : 1,
      centerY: 10,
    };
  }

  if (cw < 1024) {
    const centerW = Math.min(540, Math.round(cw * 0.54));
    const centerH = Math.round(centerW * 0.62);
    const wingW = Math.round(centerW * 0.44);
    const wingH = Math.round(centerH * 0.9);
    return {
      tier: "tablet" as ViewportTier,
      centerW,
      centerH,
      wingW,
      wingH,
      stageH: centerH + 58,
      maxAllowedWings: 2,
      centerY: 12,
    };
  }

  // Desktop: larger, wider centerpiece & full-width concave wing spread (untouched)
  const centerW = Math.min(760, Math.max(540, Math.round(cw * 0.5)));
  const centerH = Math.min(436, Math.round(centerW * 0.58));
  const wingW = Math.round(centerW * 0.37);
  const wingH = Math.round(centerH * 0.9);
  return {
    tier: "desktop" as ViewportTier,
    centerW,
    centerH,
    wingW,
    wingH,
    stageH: centerH + 72,
    maxAllowedWings: cw >= 1460 ? 3 : 2,
    centerY: 14,
  };
}

/**
 * Concave arch geometry (U-curve):
 * - Middle card (offset === 0) is widest, upright, anchored slightly lower in front.
 * - Side cards (±1, ±2, ±3) spread across the container width, rise UPWARD, and tilt INWARD.
 */
function getConcavePose(
  offset: number,
  containerWidth: number,
  maxPerSide: number,
) {
  const m = getConcaveMetrics(containerWidth);
  const abs = Math.abs(offset);
  const dir = offset < 0 ? -1 : 1;

  if (offset === 0) {
    return {
      x: 0,
      y: m.centerY,
      width: m.centerW,
      height: m.centerH,
      rotate: 0,
      scale: 1,
      opacity: 1,
      brightness: 1,
      zIndex: 50,
    };
  }

  const scaleFactors =
    m.tier === "mobile"
      ? [1, 0.92, 0.85, 0.78]
      : m.tier === "tablet"
        ? [1, 0.93, 0.86, 0.79]
        : [1, 0.95, 0.89, 0.82];
  const scale = scaleFactors[abs] ?? 0.78;
  const sideCount = Math.max(1, maxPerSide);

  const edgePad = m.tier === "mobile" ? 12 : m.tier === "tablet" ? 16 : 22;
  const safeHalf = Math.max(m.centerW / 2 + 56, containerWidth / 2 - edgePad);
  const outerScale = scaleFactors[sideCount] ?? 0.82;
  const outerCenterMax = Math.max(
    m.centerW / 2 + m.wingW * 0.18,
    safeHalf - (m.wingW * outerScale) / 2,
  );
  const innerStart =
    m.centerW / 2 + m.wingW * (scaleFactors[1] ?? 0.95) * 0.24;

  let xAbs: number;
  if (sideCount === 1) {
    xAbs = outerCenterMax;
  } else {
    const step = (outerCenterMax - innerStart) / (sideCount - 1);
    const maxStep = m.wingW * 0.72;
    const capped =
      abs === 1 ? innerStart : innerStart + Math.min(step, maxStep) * (abs - 1);
    xAbs = Math.min(outerCenterMax, abs <= sideCount ? capped : capped + 100);
  }

  const yMap =
    m.tier === "mobile"
      ? [m.centerY, -12, -32, -52]
      : m.tier === "tablet"
        ? [m.centerY, -14, -40, -64]
        : [m.centerY, -14, -44, -72];
  const rotMap =
    m.tier === "mobile"
      ? [0, 6.5, 12, 16]
      : m.tier === "tablet"
        ? [0, 7, 13, 18]
        : [0, 6.5, 12, 17];

  return {
    x: dir * Math.round(xAbs),
    y: yMap[abs] ?? -72,
    width: m.wingW,
    height: m.wingH,
    rotate: -dir * (rotMap[abs] ?? 17),
    scale,
    opacity: 1,
    brightness: Math.max(0.66, 0.88 - abs * 0.08),
    zIndex: 50 - abs * 10,
  };
}

export default function RankedBanner({
  rank,
  entityType,
  eager = false,
}: RankedBannerProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const isHotel = entityType === "hotel";
  const linkPrefix = isHotel ? "/hotels" : "/tours";
  const rankConfig = RANK_CONFIG[rank];

  const containerRef = useRef<HTMLDivElement>(null);
  const inViewObserved = useInView(containerRef, { once: true, margin: "400px 0px" });
  const isInView = eager || inViewObserved;

  const [containerWidth, setContainerWidth] = useState(1360);
  const [isBelow450, setIsBelow450] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 449px)");
    const syncViewport = () => setIsBelow450(mq.matches);
    syncViewport();
    mq.addEventListener("change", syncViewport);
    return () => mq.removeEventListener("change", syncViewport);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const updateWidth = (width: number) => {
      if (width > 0) setContainerWidth(width);
    };

    updateWidth(el.clientWidth);
    const observer = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (typeof w === "number" && w > 0) updateWidth(w);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [isBelow450, isInView]);

  const metrics = useMemo(
    () => getConcaveMetrics(containerWidth),
    [containerWidth],
  );

  const hotelQuery = useGetRankedHotels(isHotel && isInView ? rank : "");
  const tourQuery = useGetRankedTourCompanies(!isHotel && isInView ? rank : "");
  const query = isHotel ? hotelQuery : tourQuery;

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    query;

  const showSkeleton = !isInView || isLoading;

  const allItems: BannerItem[] = useMemo(() => {
    if (!data?.pages) return [];
    const seen = new Set<string>();
    const list: BannerItem[] = [];
    for (const page of data.pages) {
      for (const item of page.items || []) {
        if (item?._id && !seen.has(item._id)) {
          seen.add(item._id);
          list.push(item);
        }
      }
    }
    return list;
  }, [data]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const effectiveLength = allItems.length;
  const safeIndex = effectiveLength > 0 ? currentIndex % effectiveLength : 0;

  const handleNext = useCallback(() => {
    if (effectiveLength <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % effectiveLength);
  }, [effectiveLength]);

  const handlePrev = useCallback(() => {
    if (effectiveLength <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + effectiveLength) % effectiveLength);
  }, [effectiveLength]);

  const goToIndex = useCallback(
    (targetIdx: number) => {
      if (effectiveLength <= 1) return;
      const normalized =
        ((targetIdx % effectiveLength) + effectiveLength) % effectiveLength;
      setCurrentIndex(normalized);
    },
    [effectiveLength],
  );

  // Infinite pagination prefetch before reaching end of current batch
  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage || effectiveLength === 0) return;
    const batchPosition = safeIndex % PAGE_SIZE;
    if (
      batchPosition >= PREFETCH_THRESHOLD - 1 ||
      safeIndex >= effectiveLength - 3
    ) {
      fetchNextPage();
    }
  }, [safeIndex, effectiveLength, hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Automatic sliding timer
  useEffect(() => {
    if (!isInView || effectiveLength <= 1 || isPaused) return;
    const timer = setInterval(handleNext, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [isInView, effectiveLength, handleNext, isPaused]);

  const currentItem = allItems[safeIndex];

  // Build unique concave arch offsets around center (never duplicate keys)
  const visibleCards = useMemo(() => {
    if (effectiveLength === 0) return [];
    if (effectiveLength === 1) {
      return [{ item: allItems[0], itemIdx: 0, offset: 0 }];
    }
    if (effectiveLength === 2) {
      const otherIdx = (safeIndex + 1) % 2;
      return [
        { item: allItems[safeIndex], itemIdx: safeIndex, offset: 0 },
        { item: allItems[otherIdx], itemIdx: otherIdx, offset: 1 },
      ];
    }

    const maxPerSide = Math.min(
      metrics.maxAllowedWings,
      Math.floor((effectiveLength - 1) / 2),
    );
    const result: Array<{ item: BannerItem; itemIdx: number; offset: number }> = [];

    for (let offset = -maxPerSide; offset <= maxPerSide; offset++) {
      const itemIdx =
        ((safeIndex + offset) % effectiveLength + effectiveLength) %
        effectiveLength;
      result.push({ item: allItems[itemIdx], itemIdx, offset });
    }
    return result;
  }, [allItems, effectiveLength, safeIndex, metrics.maxAllowedWings]);

  const maxPerSide = useMemo(() => {
    if (effectiveLength <= 1) return 0;
    if (effectiveLength === 2) return 1;
    return Math.min(
      metrics.maxAllowedWings,
      Math.floor((effectiveLength - 1) / 2),
    );
  }, [effectiveLength, metrics.maxAllowedWings]);

  const handlePrefetch = useCallback(
    (itemId?: string) => {
      const targetId = itemId || currentItem?._id;
      if (!targetId) return;
      if (isHotel) {
        queryClient.prefetchQuery({
          queryKey: ["hotel_details", targetId],
          queryFn: async () => {
            const { getHotelDetails } =
              await import("@/services/hotel/hotel.service");
            return getHotelDetails(targetId);
          },
          staleTime: 5 * 60 * 1000,
        });
      } else {
        queryClient.prefetchQuery({
          queryKey: ["getTourDetails", targetId],
          queryFn: async () => {
            const { axiosApi } = await import("@/lib/axios");
            const res = await axiosApi.get(
              `/tour-services/company/${targetId}`,
            );
            return res.data;
          },
          staleTime: 5 * 60 * 1000,
        });
      }
      router.prefetch(`${linkPrefix}/${targetId}`);
    },
    [currentItem?._id, isHotel, linkPrefix, queryClient, router],
  );

  if (!showSkeleton && allItems.length === 0) return null;

  if (showSkeleton || !currentItem) {
    return (
      <div ref={containerRef} className="w-full my-0 pb-1">
        {/* Below 450px: previous committed full-bleed banner skeleton */}
        <div className="min-[450px]:hidden w-full animate-pulse">
          <div className="h-[25rem] w-full bg-zinc-900/60 border-y border-zinc-800 flex flex-col justify-between p-4">
            <div className="space-y-3 my-auto">
              <div className="h-5 w-24 bg-zinc-800 rounded-full" />
              <div className="h-8 w-2/3 bg-zinc-800 rounded-lg" />
              <div className="h-3.5 w-1/3 bg-zinc-800 rounded-md" />
              <div className="h-9 w-32 bg-zinc-800 rounded-full" />
            </div>
            <div className="h-12 w-full bg-zinc-800/80 rounded-xl" />
          </div>
        </div>
        {/* 450px and up: concave arch skeleton */}
        <div className="hidden min-[450px]:flex w-full flex-col items-center">
          <div className="relative h-[408px] lg:h-[468px] w-full flex items-center justify-center animate-pulse">
            <div className="hidden lg:block absolute w-56 h-[340px] rounded-[24px] bg-muted/70 -translate-x-[520px] -translate-y-11 rotate-[12deg] border border-border/50" />
            <div className="absolute w-52 lg:w-60 h-[310px] lg:h-[350px] rounded-[24px] bg-muted/85 -translate-x-[255px] lg:-translate-x-[385px] -translate-y-3 rotate-[6.5deg] border border-border/60" />
            <div className="absolute w-[62%] max-w-[520px] lg:max-w-[680px] h-[340px] lg:h-[396px] rounded-[24px] bg-muted translate-y-3 border border-border/70 shadow-xl z-10" />
            <div className="absolute w-52 lg:w-60 h-[310px] lg:h-[350px] rounded-[24px] bg-muted/85 translate-x-[255px] lg:translate-x-[385px] -translate-y-3 -rotate-[6.5deg] border border-border/60" />
            <div className="hidden lg:block absolute w-56 h-[340px] rounded-[24px] bg-muted/70 translate-x-[520px] -translate-y-11 -rotate-[12deg] border border-border/50" />
          </div>
          <div className="mt-1 flex items-center justify-center gap-3">
            <div className="h-9 w-9 rounded-full bg-muted/80" />
            <div className="h-9 w-9 rounded-full bg-muted/80" />
          </div>
        </div>
      </div>
    );
  }

  // Below 450px screen width only: previous committed banner layout (7dc0eb7)
  if (isBelow450) {
    const { first, rest } = splitName(currentItem.name);
    const mobileImgUrl = currentItem.image
      ? optimizeCloudinaryUrl(currentItem.image, IMAGE_PRESETS.rankedBanner)
      : null;
    const mobileCity = currentItem.city || "India";
    const mobileReview = getReviewLabel(
      currentItem.rating,
      currentItem.numReviews,
    );
    const mobileDesc = (
      currentItem.description ||
      "Introducing a smarter way to manage your hospitality business with Trivllo."
    )
      .replace(/\*\*/g, "")
      .trim();

    return (
      <div
        ref={containerRef}
        className="w-full my-1 overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative h-[25rem] w-full overflow-hidden bg-zinc-950 shadow-2xl border-y border-white/10 flex flex-col justify-between">
          {/* Background Image Layer with Crossfade */}
          <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <AnimatePresence mode="sync">
              <motion.div
                key={currentItem._id || currentItem.image || safeIndex}
                className="absolute inset-0 w-full h-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              >
                {mobileImgUrl ? (
                  <img
                    src={mobileImgUrl}
                    alt={currentItem.name}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-center transform-gpu"
                  />
                ) : (
                  <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                    <Building2 className="w-16 h-16 text-zinc-700" />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Cinematic Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/20 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10 z-10 pointer-events-none" />

          {/* Content Area */}
          <div className="relative z-20 flex-1 flex flex-col justify-center items-start p-4 max-w-xl min-h-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem._id}
                initial={{ opacity: 0, x: 45 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex flex-col items-start"
              >
                {/* Glowing Rank Badge */}
                <div
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider border backdrop-blur-md mb-2 shadow-sm",
                    rankConfig.mobileBadge,
                  )}
                >
                  <Crown className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{rankConfig.label}</span>
                </div>

                {/* Two-Line Luxury Typography */}
                <div className="drop-shadow-lg mb-0.5 w-full max-w-full">
                  <h2 className="text-xl font-extrabold text-white tracking-tight leading-[1.1] line-clamp-1">
                    {first}
                  </h2>
                  <div className="flex items-center gap-1.5 mt-0.5 max-w-full">
                    <span className="text-lg font-serif italic text-amber-200 tracking-wide line-clamp-1">
                      {rest}
                    </span>
                    <span className="inline-block text-amber-400 text-sm shrink-0">
                      ✦
                    </span>
                  </div>
                  <svg
                    className="w-16 h-1.5 text-amber-400/80 my-0.5"
                    viewBox="0 0 100 8"
                    fill="none"
                  >
                    <path
                      d="M0 4 Q25 8 50 4 T100 4"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Tagline & Body */}
                <p className="text-white/95 text-[11px] font-semibold tracking-wide drop-shadow-sm mt-0.5 line-clamp-1">
                  Your Hospitality Business. Your Rules.
                </p>
                <p className="text-white/70 text-[10px] leading-relaxed max-w-md line-clamp-2 drop-shadow-sm mt-0.5 mb-2.5">
                  {mobileDesc}
                </p>

                {/* Location & Rating Badges */}
                <div className="flex items-center gap-1.5 text-[10px] text-white/90 font-medium mb-3 flex-wrap">
                  <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/55 border border-white/15 backdrop-blur-md shadow-sm">
                    <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span>{mobileCity}, India</span>
                  </div>

                  <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/55 border border-white/15 backdrop-blur-md shadow-sm">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400 shrink-0" />
                    <span className="font-bold text-white">
                      {mobileReview.score}
                    </span>
                    <span className="text-white/60">({mobileReview.sub})</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2.5 flex-wrap">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onMouseEnter={() => handlePrefetch(currentItem._id)}
                    onPointerDown={() => handlePrefetch(currentItem._id)}
                    onFocus={() => handlePrefetch(currentItem._id)}
                    onClick={() => {
                      handlePrefetch(currentItem._id);
                      RouterPush(router, `${linkPrefix}/${currentItem._id}`);
                    }}
                    className="group relative inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-[#ffe07d] via-[#f5b82e] to-[#e89b27] hover:brightness-105 active:scale-95 text-stone-950 font-bold text-[11px] shadow-[0_4px_20px_rgba(245,183,51,0.45)] transition-all cursor-pointer"
                  >
                    <span>Explore Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-950 transition-transform duration-300 group-hover:translate-x-1" />
                  </motion.button>

                  <button
                    type="button"
                    onClick={() => {
                      handlePrefetch(currentItem._id);
                      RouterPush(router, `${linkPrefix}/${currentItem._id}`);
                    }}
                    className="inline-flex items-center gap-2 text-white/90 hover:text-white text-[11px] font-semibold transition-colors group cursor-pointer"
                  >
                    <div className="h-7 w-7 rounded-full bg-black/55 border border-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                      <Play className="w-3 h-3 fill-white text-white ml-0.5" />
                    </div>
                    <span>Watch Preview</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom 4-Feature Amenity Dock */}
          <div className="relative z-20 w-full px-2.5 pb-2.5 shrink-0 mt-auto">
            <div className="w-full backdrop-blur-xl bg-black/50 border border-white/10 rounded-xl p-2 grid grid-cols-4 gap-1 text-center shadow-lg">
              <div className="flex flex-col items-center justify-center px-0.5 border-r border-white/10">
                <Zap className="w-3 h-3 text-white/80 mb-0.5" />
                <span className="text-[8.5px] font-medium text-white/90 leading-tight">
                  Smart
                  <br />
                  Management
                </span>
              </div>
              <div className="flex flex-col items-center justify-center px-0.5 border-r border-white/10">
                <ShieldCheck className="w-3 h-3 text-white/80 mb-0.5" />
                <span className="text-[8.5px] font-medium text-white/90 leading-tight">
                  Secure &
                  <br />
                  Reliable
                </span>
              </div>
              <div className="flex flex-col items-center justify-center px-0.5 border-r border-white/10">
                <Headphones className="w-3 h-3 text-white/80 mb-0.5" />
                <span className="text-[8.5px] font-medium text-white/90 leading-tight">
                  24/7
                  <br />
                  Support
                </span>
              </div>
              <div className="flex flex-col items-center justify-center px-0.5">
                <TrendingUp className="w-3 h-3 text-white/80 mb-0.5" />
                <span className="text-[8.5px] font-medium text-white/90 leading-tight">
                  Grow Your
                  <br />
                  Business
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label={`${rankConfig.label} ${isHotel ? "hotels" : "tours"} concave showcase`}
      className="w-full my-0 pb-1"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative w-full flex flex-col items-center">
        {/* Concave Arch Card Stage — floating directly on the page background (flat z-index stacking prevents 3D slicing) */}
        <div
          className="relative z-20 w-full flex items-center justify-center"
          style={{ height: `${metrics.stageH}px` }}
        >
          <AnimatePresence initial={false}>
            {visibleCards.map(({ item, itemIdx, offset }) => {
              const isCenter = offset === 0;
              const pose = getConcavePose(offset, containerWidth, maxPerSide);
              const imgUrl = item.image
                ? optimizeCloudinaryUrl(
                    item.image,
                    isCenter
                      ? IMAGE_PRESETS.rankedBanner
                      : IMAGE_PRESETS.carouselCard,
                  )
                : null;
              const city = item.city || "India";
              const reviewInfo = getReviewLabel(item.rating, item.numReviews);
              const rawDescription =
                item.description ||
                (isHotel
                  ? `Verified stay in ${city} with transparent rates and instant booking confirmation.`
                  : `Curated guided experiences and verified tours in ${city}.`);
              const description = rawDescription.replace(/\*\*/g, "").trim();

              return (
                <motion.article
                  key={item._id}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => handlePrefetch(item._id)}
                  onClick={() => {
                    if (isCenter) {
                      handlePrefetch(item._id);
                      RouterPush(router, `${linkPrefix}/${item._id}`);
                    } else {
                      goToIndex(itemIdx);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      if (isCenter) {
                        handlePrefetch(item._id);
                        RouterPush(router, `${linkPrefix}/${item._id}`);
                      } else {
                        goToIndex(itemIdx);
                      }
                    }
                  }}
                  initial={{
                    x: offset >= 0 ? pose.x + 120 : pose.x - 120,
                    y: pose.y - 28,
                    width: pose.width,
                    height: pose.height,
                    rotate: offset >= 0 ? pose.rotate - 6 : pose.rotate + 6,
                    scale: 0.78,
                    opacity: 0,
                  }}
                  animate={{
                    x: pose.x,
                    y: pose.y,
                    width: pose.width,
                    height: pose.height,
                    rotate: pose.rotate,
                    scale: pose.scale,
                    opacity: pose.opacity,
                    filter: `brightness(${pose.brightness})`,
                  }}
                  exit={{
                    x: offset >= 0 ? pose.x + 120 : pose.x - 120,
                    y: pose.y - 28,
                    scale: 0.74,
                    opacity: 0,
                    transition: { duration: 0.4, ease: "easeIn" },
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 155,
                    damping: 22,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex: pose.zIndex,
                    transformOrigin: "center bottom",
                  }}
                  className={cn(
                    "absolute rounded-[24px] overflow-hidden border bg-zinc-900 select-none cursor-pointer focus:outline-none group will-change-transform",
                    isCenter
                      ? rankConfig.centerBorder
                      : "border-black/12 dark:border-white/20 shadow-[0_28px_60px_-10px_rgba(15,23,42,0.56),0_12px_26px_-6px_rgba(15,23,42,0.38)] hover:border-black/25 dark:hover:border-white/45",
                  )}
                >
                  {/* Card Photo */}
                  {imgUrl ? (
                    <img
                      src={imgUrl}
                      alt={item.name}
                      loading="eager"
                      decoding="async"
                      className={cn(
                        "w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
                        isCenter ? "scale-[1.02] group-hover:scale-[1.06]" : "scale-105",
                      )}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-zinc-800">
                      <Building2 className="w-12 h-12 text-zinc-600" />
                    </div>
                  )}

                  {/* Readability Gradient */}
                  <div
                    className={cn(
                      "absolute inset-0 pointer-events-none transition-opacity duration-500",
                      isCenter
                        ? "bg-gradient-to-t from-black/92 via-black/40 to-black/12"
                        : "bg-gradient-to-t from-black/88 via-black/28 to-black/18",
                    )}
                  />

                  {/* Center Card: Full Information with Smooth In/Out Animation */}
                  <AnimatePresence mode="wait">
                    {isCenter ? (
                      <motion.div
                        key={`center-info-${item._id}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.12,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-col justify-end text-white"
                      >
                        <div className="flex items-center gap-2 mb-2.5 flex-wrap">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/55 border border-white/20 backdrop-blur-md text-[10.5px] sm:text-xs font-medium">
                            <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
                            {city}, India
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/55 border border-white/20 backdrop-blur-md text-[10.5px] sm:text-xs font-medium">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400 shrink-0" />
                            <span className="font-bold">{reviewInfo.score}</span>
                            <span className="text-white/70">({reviewInfo.sub})</span>
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-[34px] font-black tracking-tight leading-tight line-clamp-1 drop-shadow">
                          {item.name}
                        </h3>

                        <p className="mt-1.5 text-xs sm:text-sm text-white/85 line-clamp-2 max-w-xl leading-relaxed">
                          {description}
                        </p>

                        <div className="mt-3.5 sm:mt-4 flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white text-zinc-950 font-bold text-xs shadow-lg group-hover:bg-amber-300 transition-colors">
                            <span>Explore Details</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                          </span>

                          <span className="hidden sm:inline text-xs font-medium text-white/70">
                            Tap side cards to slide
                          </span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`wing-info-${item._id}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className={cn(
                          "absolute inset-x-0 bottom-0 p-3.5 text-white",
                          offset < 0 ? "text-left" : "text-right",
                        )}
                      >
                        <p className="text-xs sm:text-sm font-bold leading-snug line-clamp-1">
                          {item.name}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Minimal Floating Prev/Next Controls */}
        {effectiveLength > 1 && (
          <div className="relative z-30 flex items-center justify-center gap-3 mt-1 sm:mt-2 pb-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous card"
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-background/95 hover:bg-muted border border-border/80 shadow-sm flex items-center justify-center text-foreground transition-all active:scale-90 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next card"
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-background/95 hover:bg-muted border border-border/80 shadow-sm flex items-center justify-center text-foreground transition-all active:scale-90 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
