import { permanentRedirect } from "next/navigation";

export default async function TourServiceDescriptionTypoRedirect({
  params,
}: {
  params: Promise<{ serviceid: string }>;
}) {
  const { serviceid } = await params;
  permanentRedirect(`/tours/services/${serviceid}/description`);
}
