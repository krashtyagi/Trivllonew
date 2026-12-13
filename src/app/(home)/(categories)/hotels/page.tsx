import type { Metadata } from "next";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import HotelsClientPage from "./hotels-client";
import JsonLd from "@/components/seo/JsonLd";
import DestinationDirectoryLinks from "@/components/seo/DestinationDirectoryLinks";
import {
  buildMetadata,
  generateBreadcrumbJsonLd,
  generateCollectionPageJsonLd,
} from "@/lib/seo";
import { getHomeHotelsServer } from "@/lib/server/hotels";
import { getAllActiveDestinationSummaries } from "@/lib/server/destinations";

export {
  type HotelFramePageProps,
  type HotelData,
  type hoteldata,
} from "./hotels-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata("hotels");

export default async function Page() {
  const queryClient = new QueryClient();

  const [homeHotels, destinations] = await Promise.all([
    queryClient.fetchQuery({
      queryKey: ["gethotels_home"],
      queryFn: getHomeHotelsServer,
    }),
    getAllActiveDestinationSummaries(),
  ]);

  const collectionItems = (homeHotels?.data || []).slice(0, 20).map((hotel) => ({
    name: `${hotel.name} — ${hotel.city}`,
    url: `/hotels/${hotel._id}`,
    image: hotel.image,
  }));

  return (
    <>
      <JsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Hotels", url: "/hotels" },
        ])}
      />
      {collectionItems.length > 0 && (
        <JsonLd
          data={generateCollectionPageJsonLd({
            name: "Verified Hotels & Stays Across India — Trivllo",
            description:
              "Browse verified hotels, boutique stays, homestays, and resorts across India.",
            url: "/hotels",
            items: collectionItems,
          })}
        />
      )}

      <HydrationBoundary state={dehydrate(queryClient)}>
        <HotelsClientPage type="hotels" />
        <DestinationDirectoryLinks destinations={destinations} focus="hotels" />
      </HydrationBoundary>
    </>
  );
}
