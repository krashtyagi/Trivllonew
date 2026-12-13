import type { Metadata } from "next";
import { buildMetadata, SITE_NAME } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ serviceid: string }>;
}): Promise<Metadata> {
  const { serviceid } = await params;
  return buildMetadata({
    title: `Tour Package Details | ${SITE_NAME}`,
    description: `Read full tour package details and itinerary on ${SITE_NAME}.`,
    canonical: `/tours/services/${serviceid}`,
    noIndex: true,
    noFollow: false,
  });
}

export default function TourServiceDescriptionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
