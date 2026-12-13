import type { Metadata } from "next";
import { buildMetadata, SITE_NAME } from "@/lib/seo";
import { getHotelDetailsServer } from "@/lib/server/hotels";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ hotel: string }>;
}): Promise<Metadata> {
  const { hotel: hotelId } = await params;
  const hotel = await getHotelDetailsServer(hotelId);
  const label = hotel?.name ? `${hotel.name} — Overview` : "Hotel Overview";

  return buildMetadata({
    title: `${label} | ${SITE_NAME}`,
    description: hotel?.name
      ? `Read full property overview and details for ${hotel.name} in ${hotel.city || "India"} on ${SITE_NAME}.`
      : `Read hotel property details on ${SITE_NAME}.`,
    canonical: `/hotels/${hotelId}`,
    noIndex: true,
    noFollow: false,
  });
}

export default function HotelDescriptionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
