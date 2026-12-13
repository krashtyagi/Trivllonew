import type { Metadata } from "next";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import HotelHomeClient from "./hotel-home-client";
import JsonLd from "@/components/seo/JsonLd";
import DestinationDirectoryLinks from "@/components/seo/DestinationDirectoryLinks";
import {
  buildMetadata,
  generateCollectionPageJsonLd,
  generateOrganizationJsonLd,
  generateTravelAgencyJsonLd,
  generateWebSiteJsonLd,
} from "@/lib/seo";
import { getHomeHotelsServer } from "@/lib/server/hotels";
import { getAllActiveDestinationSummaries } from "@/lib/server/destinations";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata("home");

export default async function Page() {
  const queryClient = new QueryClient();

  const [homeHotels, destinations] = await Promise.all([
    queryClient.fetchQuery({
      queryKey: ["gethotels_home"],
      queryFn: getHomeHotelsServer,
    }),
    getAllActiveDestinationSummaries(),
  ]);

  const featuredCollectionItems = (homeHotels?.data || [])
    .slice(0, 12)
    .map((hotel) => ({
      name: `${hotel.name} in ${hotel.city}`,
      url: `/hotels/${hotel._id}`,
      image: hotel.image,
    }));

  return (
    <>
      <JsonLd data={generateOrganizationJsonLd()} />
      <JsonLd data={generateWebSiteJsonLd()} />
      <JsonLd data={generateTravelAgencyJsonLd()} />
      {featuredCollectionItems.length > 0 && (
        <JsonLd
          data={generateCollectionPageJsonLd({
            name: "Featured Hotels & Verified Stays in India — Trivllo",
            description:
              "Explore verified hotels, resorts, and homestays across top destinations in India on Trivllo.",
            url: "/",
            items: featuredCollectionItems,
          })}
        />
      )}

      <HydrationBoundary state={dehydrate(queryClient)}>
        <HotelHomeClient />
        <DestinationDirectoryLinks destinations={destinations} focus="all" />
      </HydrationBoundary>
    </>
  );
}
