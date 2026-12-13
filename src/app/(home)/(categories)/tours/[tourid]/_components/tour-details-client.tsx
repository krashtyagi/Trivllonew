"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { ErrorBoundary } from "react-error-boundary";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Compass } from "lucide-react";

import { ScrollToTop } from "../../../../../../../scrolltoto";
import HotelItems from "./HotelItems";
import { HotelPageSkeleton } from "@/components/ui/skeleton";
import { MessageModal } from "@/components/messagemodal";
import TourDetailsContextProvider, {
  type ToursData,
  type ToursResponse,
} from "../_providers_context/TourDetailsContextProvider";
import { useTourDetailsQuery } from "@/services/tours/tours.queries";

interface TourDetailsClientProps {
  tourId: string;
  initialData: ToursResponse;
  destinationSlug?: string;
}

export default function TourDetailsClient({
  tourId,
  initialData,
  destinationSlug,
}: TourDetailsClientProps) {
  const [isBookingMode] = React.useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  React.useEffect(() => {
    try {
      localStorage.removeItem("nextRoute");
      localStorage.removeItem("like");
    } catch {}
  }, []);

  React.useEffect(() => {
    if (!tourId) return;
    if (
      searchParams.get("amenities") === "true" ||
      searchParams.get("features") === "true"
    ) {
      router.replace(`/tours/${tourId}/amenities`);
    } else if (searchParams.get("description") === "true") {
      router.replace(`/tours/${tourId}/description`);
    }
  }, [searchParams, tourId, router]);

  const { data: tourDetailsData, isLoading } = useTourDetailsQuery(tourId);
  const resolvedData =
    (tourDetailsData?.data as ToursData | undefined) ?? initialData.data;

  if (!resolvedData?.company?.name) {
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
          <TourDetailsContextProvider tourid={tourId}>
            <HotelItems
              data={resolvedData}
              loading={Boolean(isLoading && !resolvedData)}
              isBookingMode={isBookingMode}
            />
          </TourDetailsContextProvider>
        </Suspense>
      </ErrorBoundary>

      <section
        aria-label="Explore related destination tours"
        className="mx-auto w-full max-w-screen-2xl px-4 md:px-6 lg:px-10 pb-8 pt-4 border-t border-border/60"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Compass className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>
              Exploring {resolvedData.company.city || "India"} with{" "}
              <strong className="text-foreground">{resolvedData.company.name}</strong>
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            {destinationSlug && (
              <Link
                href={`/destinations/${destinationSlug}`}
                className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                {resolvedData.company.city} Stays &amp; Guide{" "}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            <Link
              href="/tours"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
            >
              All Tour Operators <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
