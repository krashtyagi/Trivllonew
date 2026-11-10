import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import HotelHomeClient from "./hotel-home-client";

export const revalidate = 60; // ISR cache revalidation every 60s for lightning-fast loads

async function fetchHomeHotelsServer() {
  try {
    const rawBase = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000")
      .trim()
      .replace(/\/+$/, "");
    const baseURL = rawBase.endsWith("/api/v1") ? rawBase : `${rawBase}/api/v1`;

    const res = await fetch(`${baseURL}/hotels/home`, {
      next: { revalidate: 60 },
      headers: {
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      return { success: false, count: 0, data: [], sections: [] };
    }
    return res.json();
  } catch (error) {
    console.error("fetchHomeHotelsServer error:", error);
    return { success: false, count: 0, data: [], sections: [] };
  }
}

export default async function Page() {
  const queryClient = new QueryClient();

  try {
    await queryClient.prefetchQuery({
      queryKey: ["gethotels_home"],
      queryFn: fetchHomeHotelsServer,
    });
  } catch (error) {
    console.error("Error prefetching hotels/home on server:", error);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HotelHomeClient />
    </HydrationBoundary>
  );
}
