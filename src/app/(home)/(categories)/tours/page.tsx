import type { Metadata } from "next";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import ToursClientPage from "./tours-client";
import JsonLd from "@/components/seo/JsonLd";
import DestinationDirectoryLinks from "@/components/seo/DestinationDirectoryLinks";
import TrivlloBrandFaq, { TOURS_FAQS } from "@/components/seo/TrivlloBrandFaq";
import {
  buildMetadata,
  generateBreadcrumbJsonLd,
  generateCollectionPageJsonLd,
  generateFAQJsonLd,
} from "@/lib/seo";
import { getTourCompaniesServer } from "@/lib/server/tours";
import {
  getTourSectionsServer,
  getRankedTourCompaniesServer,
  TOUR_SECTIONS_PAGE_SIZE,
} from "@/lib/server/home-discovery";
import { getAllActiveDestinationSummaries } from "@/lib/server/destinations";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata("tours");

export default async function Page() {
  const queryClient = new QueryClient();

  const [tourCompaniesRes, destinations] = await Promise.all([
    queryClient.fetchQuery({
      queryKey: ["getTourCompanies", undefined],
      queryFn: () => getTourCompaniesServer(),
    }),
    getAllActiveDestinationSummaries(),
    queryClient.prefetchInfiniteQuery({
      queryKey: ["tour_sections_feed", TOUR_SECTIONS_PAGE_SIZE],
      queryFn: ({ pageParam = 1 }) =>
        getTourSectionsServer(pageParam as number, TOUR_SECTIONS_PAGE_SIZE),
      initialPageParam: 1,
    }),
    queryClient.prefetchInfiniteQuery({
      queryKey: ["ranked_tour_companies", "A"],
      queryFn: ({ pageParam = 1 }) =>
        getRankedTourCompaniesServer("A", pageParam as number, 10),
      initialPageParam: 1,
    }),
  ]);

  const collectionItems = (tourCompaniesRes?.data || [])
    .slice(0, 20)
    .map((company) => ({
      name: `${company.name}${company.city ? ` — ${company.city}` : ""}`,
      url: `/tours/${company._id}`,
      image: company.thumbnail || company.image || company.logo,
    }));

  return (
    <>
      <JsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Tours", url: "/tours" },
        ])}
      />
      <JsonLd data={generateFAQJsonLd(TOURS_FAQS)} />
      {collectionItems.length > 0 && (
        <JsonLd
          data={generateCollectionPageJsonLd({
            name: "Verified Guided Tours & Holiday Operators Across India — Trivllo",
            description:
              "Discover verified tour operators, adventure activities, and curated itineraries across India.",
            url: "/tours",
            items: collectionItems,
          })}
        />
      )}

      <HydrationBoundary state={dehydrate(queryClient)}>
        <ToursClientPage />
        <DestinationDirectoryLinks destinations={destinations} focus="tours" />
        <TrivlloBrandFaq variant="tours" />
      </HydrationBoundary>
    </>
  );
}
