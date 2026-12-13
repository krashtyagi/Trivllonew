import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import JsonLd from "@/components/seo/JsonLd";
import TourDetailsClient from "./_components/tour-details-client";
import {
  buildMetadata,
  DEFAULT_KEYWORDS,
  generateBreadcrumbJsonLd,
  generateTourOperatorJsonLd,
  SITE_NAME,
} from "@/lib/seo";
import { getTourCompanyDetailsServer } from "@/lib/server/tours";
import { toCitySlug } from "@/lib/server/destinations";
import { optimizeCloudinaryUrl, IMAGE_PRESETS } from "@/lib/image-optimizer";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ tourid: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { tourid } = await params;
  const response = await getTourCompanyDetailsServer(tourid);
  const company = response?.data?.company;

  if (!company) {
    notFound();
  }

  const city = (company.city || "").trim() || "India";
  const seoTitle = `${company.name} in ${city} | Tour Packages & Booking | ${SITE_NAME}`;
  const seoDescription = `Explore guided tours and holiday packages by ${company.name} in ${city}. Compare verified itineraries, features, and transparent rates on ${SITE_NAME}.`;

  const rawHero =
    typeof company.images?.[0] === "string"
      ? company.images[0]
      : company.images?.[0]?.url;
  const heroImage = rawHero
    ? optimizeCloudinaryUrl(rawHero, IMAGE_PRESETS.detailGalleryMain)
    : undefined;

  return buildMetadata({
    title: seoTitle,
    description: seoDescription,
    canonical: `/tours/${tourid}`,
    keywords: [
      ...DEFAULT_KEYWORDS,
      company.name,
      `${company.name} tours`,
      `${city} tour packages`,
      `tours in ${city}`,
    ],
    ogTitle: seoTitle,
    ogDescription: seoDescription,
    images: heroImage
      ? [
          {
            url: heroImage,
            width: 1200,
            height: 630,
            alt: `${company.name} — Tours in ${city}`,
          },
        ]
      : undefined,
  });
}

export default async function TourDetailsPage({ params }: PageProps) {
  const { tourid } = await params;
  const response = await getTourCompanyDetailsServer(tourid);

  if (!response?.data?.company) {
    notFound();
  }

  const { company } = response.data;
  const destinationSlug = company.city ? toCitySlug(company.city) : undefined;
  const imageUrls = (company.images || [])
    .map((img) => (typeof img === "string" ? img : img?.url))
    .filter((u): u is string => Boolean(u));

  const queryClient = new QueryClient();
  queryClient.setQueryData(["getTourDetails", tourid], response);

  const breadcrumbItems = [
    { name: "Home", url: "/" },
    { name: "Tours", url: "/tours" },
    ...(company.city && destinationSlug
      ? [{ name: company.city, url: `/destinations/${destinationSlug}` }]
      : []),
    { name: company.name, url: `/tours/${tourid}` },
  ];

  return (
    <>
      <JsonLd
        data={generateTourOperatorJsonLd({
          id: tourid,
          name: company.name,
          description: company.description,
          city: company.city,
          state: company.state,
          images: imageUrls,
          rating: company.rating,
          reviewsCount: company.reviews,
        })}
      />
      <JsonLd data={generateBreadcrumbJsonLd(breadcrumbItems)} />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <TourDetailsClient
          tourId={tourid}
          initialData={response}
          destinationSlug={destinationSlug}
        />
      </HydrationBoundary>
    </>
  );
}
