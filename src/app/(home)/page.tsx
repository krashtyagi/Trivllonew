import type { Metadata } from "next";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import HotelHomeClient from "./hotel-home-client";
import JsonLd from "@/components/seo/JsonLd";
import DestinationDirectoryLinks from "@/components/seo/DestinationDirectoryLinks";
import TrivlloBrandFaq, { HOME_FAQS } from "@/components/seo/TrivlloBrandFaq";
import {
  buildMetadata,
  generateCollectionPageJsonLd,
  generateFAQJsonLd,
  generateOrganizationJsonLd,
  generateSpeakableWebPageJsonLd,
  generateTravelAgencyJsonLd,
  generateWebSiteJsonLd,
  PAGE_SEO,
} from "@/lib/seo";
import { getHomeHotelsServer } from "@/lib/server/hotels";
import {
  getHomeFeedServer,
  getRankedHotelsServer,
  HOME_FEED_PAGE_SIZE,
} from "@/lib/server/home-discovery";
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
    queryClient.prefetchInfiniteQuery({
      queryKey: ["home_discovery_feed", HOME_FEED_PAGE_SIZE],
      queryFn: ({ pageParam = 1 }) =>
        getHomeFeedServer(pageParam as number, HOME_FEED_PAGE_SIZE),
      initialPageParam: 1,
    }),
    queryClient.prefetchInfiniteQuery({
      queryKey: ["ranked_hotels", "A"],
      queryFn: ({ pageParam = 1 }) =>
        getRankedHotelsServer("A", pageParam as number, 10),
      initialPageParam: 1,
    }),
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
      <JsonLd
        data={generateSpeakableWebPageJsonLd({
          name: PAGE_SEO.home.title,
          description: PAGE_SEO.home.description,
          url: "/",
          cssSelectors: [
            "[data-speakable='brand-summary']",
            "[data-speakable='brand-faq']",
          ],
        })}
      />
      <JsonLd data={generateFAQJsonLd(HOME_FAQS)} />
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
        <TrivlloBrandFaq variant="home" />
      </HydrationBoundary>
    </>
  );
}
