import { permanentRedirect } from "next/navigation";

export default async function TourDescriptionTypoRedirect({
  params,
}: {
  params: Promise<{ tourid: string }>;
}) {
  const { tourid } = await params;
  permanentRedirect(`/tours/${tourid}/description`);
}
