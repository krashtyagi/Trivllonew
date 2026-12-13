import { cache } from "react";
import type { TourCompanyItem } from "@/services/tours/tours.service";
import type { ToursResponse } from "@/app/(home)/(categories)/tours/[tourid]/_providers_context/TourDetailsContextProvider";
import type { TourServiceResponse } from "@/app/(home)/(categories)/tours/services/[serviceid]/_components/HotelItems";
import { fetchApiJson } from "./api";
import { isValidObjectId } from "./hotels";

export interface TourCompaniesResponse {
  success: boolean;
  data: TourCompanyItem[];
  total?: number;
  page?: number;
  limit?: number;
  reachable?: boolean;
}

/**
 * Deduplicated per-request fetch of all verified tour companies with active packages.
 */
export const getTourCompaniesServer = cache(
  async (params?: { city?: string; limit?: number }): Promise<TourCompaniesResponse> => {
    const query = new URLSearchParams();
    if (params?.city) query.set("city", params.city);
    if (params?.limit) query.set("limit", String(params.limit));
    const qs = query.toString();

    const result = await fetchApiJson<TourCompaniesResponse>(
      `/tours/companies${qs ? `?${qs}` : ""}`,
      { revalidate: 60 },
    );

    if (!result.ok || !result.data) {
      return { success: false, data: [], total: 0, reachable: false };
    }

    return {
      success: Boolean(result.data.success),
      data: Array.isArray(result.data.data) ? result.data.data : [],
      total: result.data.total,
      page: result.data.page,
      limit: result.data.limit,
      reachable: true,
    };
  },
);

/**
 * Deduplicated per-request fetch of a single verified tour company + its active tour packages.
 * Returns null if missing, invalid ObjectId, or unverified/inactive.
 */
export const getTourCompanyDetailsServer = cache(
  async (tourId: string): Promise<ToursResponse | null> => {
    const cleanId = tourId.trim();
    if (!isValidObjectId(cleanId)) {
      return null;
    }

    const result = await fetchApiJson<ToursResponse>(
      `/tour-services/company/${encodeURIComponent(cleanId)}`,
      { revalidate: 60 },
    );

    if (!result.ok || !result.data?.data?.company?.name) {
      return null;
    }

    return result.data;
  },
);

/**
 * Deduplicated per-request fetch of a single active tour package detail page.
 * Returns null if missing, invalid ObjectId, or unverified/inactive.
 */
export const getTourServiceDetailsServer = cache(
  async (serviceId: string): Promise<TourServiceResponse | null> => {
    const cleanId = serviceId.trim();
    if (!isValidObjectId(cleanId)) {
      return null;
    }

    const result = await fetchApiJson<TourServiceResponse>(
      `/tour-services/${encodeURIComponent(cleanId)}`,
      { revalidate: 60 },
    );

    if (!result.ok || !result.data?.data?.company?.name || !result.data?.data?.service?.title) {
      return null;
    }

    return result.data;
  },
);
