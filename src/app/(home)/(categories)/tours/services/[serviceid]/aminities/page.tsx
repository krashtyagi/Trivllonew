import { permanentRedirect } from "next/navigation";

export default async function TourServiceAmenitiesTypoRedirect({
  params,
}: {
  params: Promise<{ serviceid: string }>;
}) {
  const { serviceid } = await params;
  permanentRedirect(`/tours/services/${serviceid}/amenities`);
}
