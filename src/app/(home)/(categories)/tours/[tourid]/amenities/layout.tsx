import type { Metadata } from "next";
import { buildMetadata, SITE_NAME } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tourid: string }>;
}): Promise<Metadata> {
  const { tourid } = await params;
  return buildMetadata({
    title: `Tour Features & Amenities | ${SITE_NAME}`,
    description: `Explore features and inclusions for this tour operator on ${SITE_NAME}.`,
    canonical: `/tours/${tourid}`,
    noIndex: true,
    noFollow: false,
  });
}

export default function TourAmenitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
