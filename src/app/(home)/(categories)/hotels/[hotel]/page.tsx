import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import JsonLd from "@/components/seo/JsonLd";
import HotelDetailsClient from "./_components/hotel-details-client";
import {
  buildMetadata,
  DEFAULT_KEYWORDS,
  generateBreadcrumbJsonLd,
  generateHotelJsonLd,
  SITE_NAME,
} from "@/lib/seo";
import {
  getHomeHotelsServer,
  getHotelDetailsServer,
} from "@/lib/server/hotels";
import { toCitySlug } from "@/lib/server/destinations";
import { optimizeCloudinaryUrl, IMAGE_PRESETS } from "@/lib/image-optimizer";
import { formatAddress } from "@/lib/utils";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ hotel: string }>;
};

function getHeroHotelImageUrl(images: unknown): string | undefined {
  if (!Array.isArray(images) || images.length === 0) return undefined;
  const first = images[0];
  const raw = typeof first === "string" ? first : (first as { url?: string })?.url;
  if (!raw || !raw.trim()) return undefined;
  return optimizeCloudinaryUrl(raw, IMAGE_PRESETS.detailGalleryMain);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { hotel: hotelId } = await params;
  const hotel = await getHotelDetailsServer(hotelId);

  if (!hotel) {
    notFound();
  }

  const city = (hotel.city || "").trim() || "India";
  const nameHasCity = hotel.name.toLowerCase().includes(city.toLowerCase());
  const longTitle = nameHasCity
    ? `${hotel.name} | Rooms & Booking | ${SITE_NAME}`
    : `${hotel.name}, ${city} | Rooms & Booking | ${SITE_NAME}`;
  const seoTitle =
    longTitle.length <= 65
      ? longTitle
      : nameHasCity
        ? `${hotel.name} | ${SITE_NAME}`
        : `${hotel.name}, ${city} | ${SITE_NAME}`;

  const addressSummary = formatAddress(hotel.address);
  const locationPhrase = addressSummary && addressSummary !== city
    ? `${addressSummary}`
    : city;

  const baseDescription = `Explore ${hotel.name} in ${locationPhrase}. Discover rooms, verified amenities, location map, photographs and booking availability on ${SITE_NAME}.`;
  const seoDescription =
    baseDescription.length <= 165
      ? baseDescription
      : baseDescription.slice(0, 162).trimEnd() + "...";

  const heroImage = getHeroHotelImageUrl(hotel.images);

  return buildMetadata({
    title: seoTitle,
    description: seoDescription,
    canonical: `/hotels/${hotel._id}`,
    keywords: [
      ...DEFAULT_KEYWORDS,
      hotel.name,
      `${hotel.name} ${city}`,
      `hotels in ${city}`,
      `${city} hotel booking`,
      ...(hotel.amenities || []).slice(0, 5).map((a) => `${hotel.name} ${a.replace(/_/g, " ")}`),
    ],
    ogTitle: seoTitle,
    ogDescription: seoDescription,
    images: heroImage
      ? [
          {
            url: heroImage,
            width: 1200,
            height: 630,
            alt: `${hotel.name} in ${city}`,
          },
        ]
      : undefined,
  });
}

export default async function HotelDetailsPage({ params }: PageProps) {
  const { hotel: hotelId } = await params;
  const hotel = await getHotelDetailsServer(hotelId);

  if (!hotel) {
    notFound();
  }

  const homeHotelsRes = await getHomeHotelsServer();
  const normalizedCity = (hotel.city || "").trim().toLowerCase();
  const nearbyHotels = (homeHotelsRes.data || [])
    .filter(
      (candidate) =>
        candidate._id !== hotel._id &&
        (candidate.city || "").trim().toLowerCase() === normalizedCity,
    )
    .slice(0, 4);

  const destinationSlug = normalizedCity ? toCitySlug(hotel.city) : undefined;

  const queryClient = new QueryClient();
  queryClient.setQueryData(["hotel_details", hotelId], hotel);

  const breadcrumbItems = [
    { name: "Home", url: "/" },
    { name: "Hotels", url: "/hotels" },
    ...(hotel.city && destinationSlug
      ? [{ name: hotel.city, url: `/destinations/${destinationSlug}` }]
      : []),
    { name: hotel.name, url: `/hotels/${hotel._id}` },
  ];

  return (
    <>
      <JsonLd data={generateHotelJsonLd(hotel)} />
      <JsonLd data={generateBreadcrumbJsonLd(breadcrumbItems)} />
      <HydrationBoundary state={dehydrate(queryClient)}>
        <HotelDetailsClient
          hotelId={hotelId}
          initialHotel={hotel}
          nearbyHotels={nearbyHotels}
          destinationSlug={destinationSlug}
        />
      </HydrationBoundary>
    </>
  );
}
