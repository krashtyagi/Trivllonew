import type { Metadata } from "next";
import { buildMetadata, SITE_NAME } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ serviceid: string }>;
}): Promise<Metadata> {
  const { serviceid } = await params;
  return buildMetadata({
    title: `Tour Package Inclusions & Features | ${SITE_NAME}`,
    description: `View package inclusions and features on ${SITE_NAME}.`,
    canonical: `/tours/services/${serviceid}`,
    noIndex: true,
    noFollow: false,
  });
}

export default function TourServiceAmenitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
