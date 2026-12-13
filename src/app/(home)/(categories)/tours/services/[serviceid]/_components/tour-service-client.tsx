"use client";

import React, { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { HotelPageSkeleton } from "@/components/ui/skeleton";
import { MessageModal } from "@/components/messagemodal";
import { ScrollToTop } from "../../../../../../../../scrolltoto";
import { useRouter, useSearchParams } from "next/navigation";
import { useTourServiceDetails } from "@/services/tours/tours.queries";
import TourServicesDetails, {
  type TourServiceData,
  type TourServiceResponse,
} from "./HotelItems";

export default function TourServiceClient({
  serviceId,
  initialData,
}: {
  serviceId: string;
  initialData: TourServiceResponse;
}) {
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
    if (!serviceId) return;
    if (
      searchParams.get("amenities") === "true" ||
      searchParams.get("features") === "true"
    ) {
      router.replace(`/tours/services/${serviceId}/amenities`);
    } else if (searchParams.get("description") === "true") {
      router.replace(`/tours/services/${serviceId}/description`);
    }
  }, [searchParams, serviceId, router]);

  const { data: tourDetailsData, isLoading } = useTourServiceDetails(serviceId);
  const resolvedData =
    (tourDetailsData?.data as TourServiceData | undefined) ?? initialData.data;

  if (!resolvedData?.company || !resolvedData?.service) {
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
          <TourServicesDetails
            data={resolvedData}
            loading={Boolean(isLoading && !resolvedData)}
            isBookingMode={isBookingMode}
          />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
