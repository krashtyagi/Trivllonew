import { permanentRedirect } from "next/navigation";

export default async function HotelDescriptionTypoRedirect({
  params,
}: {
  params: Promise<{ hotel: string }>;
}) {
  const { hotel } = await params;
  permanentRedirect(`/hotels/${hotel}/description`);
}
