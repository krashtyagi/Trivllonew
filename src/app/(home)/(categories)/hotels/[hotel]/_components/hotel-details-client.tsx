"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { ErrorBoundary } from "react-error-boundary";
import { useRouter, useSearchParams } from "next/navigation";
import { MapPin, ArrowRight, Building2 } from "lucide-react";

import { ScrollToTop } from "../../../../../../../scrolltoto";
import HotelItems from "./HotelItems";
import { useHotelStore } from "@/store/hotel.store";
import { HotelPageSkeleton } from "@/components/ui/skeleton";
import { useHotelDetailsQuery } from "@/services/hotel/querys";
import HotelContextProvider from "../_providers_context/hotel-contextProvider";
import { MessageModal } from "@/components/messagemodal";
import type { Hotel } from "@/types";
import type { HomeHotelSummary } from "@/lib/server/hotels";
import { optimizeCloudinaryUrl, IMAGE_PRESETS } from "@/lib/image-optimizer";

interface HotelDetailsClientProps {
  hotelId: string;
  initialHotel: Hotel;
  nearbyHotels: HomeHotelSummary[];
  destinationSlug?: string;
}

export default function HotelDetailsClient({
  hotelId,
  initialHotel,
  nearbyHotels,
  destinationSlug,
}: HotelDetailsClientProps) {
  const { date } = useHotelStore();
  const isBookingMode = Boolean(date?.from && date?.to);
  const router = useRouter();
  const searchParams = useSearchParams();

  React.useEffect(() => {
    try {
      localStorage.removeItem("nextRoute");
      localStorage.removeItem("like");
    } catch {}

    if (
      typeof window !== "undefined" &&
      !(window as Window & { __hasLoadedApp?: boolean }).__hasLoadedApp
    ) {
      useHotelStore.getState().setDate(undefined);
    }
  }, []);

  React.useEffect(() => {
    if (!hotelId) return;
    if (
      searchParams.get("amenities") === "true" ||
      searchParams.get("features") === "true"
    ) {
      router.replace(`/hotels/${hotelId}/amenities`);
    } else if (searchParams.get("description") === "true") {
      router.replace(`/hotels/${hotelId}/description`);
    }
  }, [searchParams, hotelId, router]);

  const { data: hotelDetailsData } = useHotelDetailsQuery(hotelId);
  const hotelData = (hotelDetailsData as Hotel | undefined) ?? initialHotel;

  if (!hotelData || !hotelData.name) {
    return (
      <div className="w-full">
        <ScrollToTop />
        <HotelPageSkeleton />
      </div>
    );
  }

  return (
    <div className="w-full">
      <ErrorBoundary
        fallback={
          <MessageModal title="Error" description="Something went wrong" />
        }
      >
        <Suspense fallback={<HotelPageSkeleton />}>
          <ScrollToTop />
          <HotelContextProvider hotelId={hotelId}>
            <HotelItems
              hotel={hotelData}
              loading={false}
              isBookingMode={isBookingMode}
            />
          </HotelContextProvider>
        </Suspense>
      </ErrorBoundary>

      {(nearbyHotels.length > 0 || destinationSlug) && (
        <section
          aria-label={`More stays in ${hotelData.city}`}
          className="mx-auto w-full max-w-screen-2xl px-4 md:px-6 lg:px-10 pb-8 pt-4 border-t border-border/60"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                More Verified Stays in {hotelData.city}
              </h2>
              <p className="text-xs text-muted-foreground">
                Explore similar hotels and destination options nearby.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold">
              {destinationSlug && (
                <Link
                  href={`/destinations/${destinationSlug}`}
                  className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  {hotelData.city} Travel Guide <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
              <Link
                href="/hotels"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
              >
                All Hotels <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {nearbyHotels.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {nearbyHotels.map((item) => (
                <Link
                  key={item._id}
                  href={`/hotels/${item._id}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card hover:border-emerald-600/40 hover:shadow-md transition-all"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    <Image
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      src={optimizeCloudinaryUrl(
                        item.image || "/hotels/room1.png",
                        IMAGE_PRESETS.carouselCard,
                      )}
                      alt={`${item.name} in ${item.city}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 space-y-1">
                    <h3 className="text-sm font-bold text-foreground line-clamp-1 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                      {item.name}
                    </h3>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{item.city}</span>
                    </p>
                    {typeof item.startingPrice === "number" &&
                      item.startingPrice > 0 && (
                        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          From ₹{item.startingPrice.toLocaleString("en-IN")} / night
                        </p>
                      )}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {nearbyHotels.length === 0 && destinationSlug && (
            <Link
              href={`/destinations/${destinationSlug}`}
              className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
            >
              <Building2 className="h-4 w-4 text-emerald-600" />
              <span>Discover Hotels &amp; Things to Do in {hotelData.city}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </section>
      )}
    </div>
  );
}
