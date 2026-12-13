import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import JsonLd from "@/components/seo/JsonLd";
import TourServiceClient from "./_components/tour-service-client";
import type {
  TourServiceResponse,
  TourServiceData,
  TourService,
  TourCompany,
} from "./_components/HotelItems";
import {
  buildMetadata,
  DEFAULT_KEYWORDS,
  generateBreadcrumbJsonLd,
  generateTouristTripJsonLd,
  SITE_NAME,
} from "@/lib/seo";
import { getTourServiceDetailsServer } from "@/lib/server/tours";
import { optimizeCloudinaryUrl, IMAGE_PRESETS } from "@/lib/image-optimizer";

export type { TourServiceResponse, TourServiceData, TourService, TourCompany };

export const revalidate = 60;

type PageProps = {
  params: Promise<{ serviceid: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { serviceid } = await params;
  const response = await getTourServiceDetailsServer(serviceid);

  if (!response?.data?.service || !response?.data?.company) {
    notFound();
  }

  const { service, company } = response.data;
  const city = (company.city || "").trim() || "India";
  const seoTitle = `${service.title} (${service.duration || "Tour Package"}) by ${company.name} | ${SITE_NAME}`;
  const seoDescription = `Book ${service.title} in ${city} organized by ${company.name}. Inspect day-wise itinerary, inclusions, duration, and verified pricing on ${SITE_NAME}.`;

  const rawImg = service.images?.[0]?.url || company.images?.[0]?.url;
  const heroImage = rawImg
    ? optimizeCloudinaryUrl(rawImg, IMAGE_PRESETS.detailGalleryMain)
    : undefined;

  return buildMetadata({
    title: seoTitle,
    description: seoDescription,
    canonical: `/tours/services/${serviceid}`,
    keywords: [
      ...DEFAULT_KEYWORDS,
      service.title,
      company.name,
      `${city} tour package`,
      ...(service.destinations || []),
    ],
    ogTitle: seoTitle,
    ogDescription: seoDescription,
    images: heroImage
      ? [
          {
            url: heroImage,
            width: 1200,
            height: 630,
            alt: `${service.title} — ${company.name}`,
          },
        ]
      : undefined,
  });
}

export default async function TourServiceDetailsPage({ params }: PageProps) {
  const { serviceid } = await params;
  const response = await getTourServiceDetailsServer(serviceid);

  if (!response?.data?.service || !response?.data?.company) {
    notFound();
  }

  const { service, company } = response.data;
  const imageUrls = (service.images || [])
    .map((img) => img?.url)
    .filter((u): u is string => Boolean(u));

  const queryClient = new QueryClient();
  queryClient.setQueryData(["getTourServiceDetails", serviceid], response);

  return (
    <>
      <JsonLd
        data={generateTouristTripJsonLd({
          id: serviceid,
          title: service.title,
          description: service.description,
          destinations: service.destinations,
          images: imageUrls,
          providerName: company.name,
          providerId: company.companyId,
          price: service.price,
        })}
      />
      <JsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Tours", url: "/tours" },
          { name: company.name, url: `/tours/${company.companyId}` },
          { name: service.title, url: `/tours/services/${serviceid}` },
        ])}
      />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <TourServiceClient serviceId={serviceid} initialData={response} />
      </HydrationBoundary>
    </>
  );
}
