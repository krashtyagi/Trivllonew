import type { Hotel, HotelAddress } from "@/types";
import { buildCanonicalUrl, resolveSeoImageUrl } from "../canonical";

function normalizeHotelImages(hotel: Pick<Hotel, "images" | "thumbnail">): string[] {
  const urls: string[] = [];
  if (Array.isArray(hotel.images)) {
    for (const img of hotel.images) {
      const rawUrl = typeof img === "string" ? img : img?.url;
      if (typeof rawUrl === "string" && rawUrl.trim()) {
        urls.push(resolveSeoImageUrl(rawUrl));
      }
    }
  }
  if (urls.length === 0 && typeof hotel.thumbnail === "string" && hotel.thumbnail.trim()) {
    urls.push(resolveSeoImageUrl(hotel.thumbnail));
  }
  return Array.from(new Set(urls));
}

function buildPostalAddress(
  address: string | HotelAddress | undefined,
  fallbackCity?: string,
): Record<string, unknown> | undefined {
  if (!address && !fallbackCity) return undefined;

  if (typeof address === "string") {
    return {
      "@type": "PostalAddress",
      streetAddress: address,
      ...(fallbackCity ? { addressLocality: fallbackCity } : {}),
      addressCountry: "IN",
    };
  }

  const addrObj = address || {};
  const streetParts = [
    addrObj.doorNumber,
    addrObj.buildingName,
    addrObj.streetAddress,
    addrObj.areaName,
  ].filter((part): part is string => typeof part === "string" && part.trim().length > 0);

  const locality = addrObj.city || fallbackCity;

  return {
    "@type": "PostalAddress",
    ...(streetParts.length > 0
      ? { streetAddress: streetParts.join(", ") }
      : addrObj.formattedAddress
        ? { streetAddress: addrObj.formattedAddress }
        : {}),
    ...(locality ? { addressLocality: locality } : {}),
    ...(addrObj.state ? { addressRegion: addrObj.state } : {}),
    ...(addrObj.postalCode ? { postalCode: addrObj.postalCode } : {}),
    addressCountry: addrObj.countryCode || addrObj.country || "IN",
  };
}

function getRealPriceRange(hotel: Pick<Hotel, "roomTypes">): string | undefined {
  if (!Array.isArray(hotel.roomTypes) || hotel.roomTypes.length === 0) return undefined;
  const prices = hotel.roomTypes
    .map((room) => {
      const p =
        typeof room.displayPrice === "number" && room.displayPrice > 0
          ? room.displayPrice
          : typeof room.discountPrice === "number" && room.discountPrice > 0
            ? room.discountPrice
            : room.basePrice;
      return typeof p === "number" && Number.isFinite(p) && p > 0 ? p : null;
    })
    .filter((p): p is number => p !== null);

  if (prices.length === 0) return undefined;
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max
    ? `₹${min.toLocaleString("en-IN")}`
    : `₹${min.toLocaleString("en-IN")} - ₹${max.toLocaleString("en-IN")}`;
}

/**
 * Generates Schema.org Hotel JSON-LD strictly from verified backend hotel data.
 * Never fabricates ratings, review counts, geo coordinates, or prices.
 */
export function generateHotelJsonLd(hotel: Hotel): Record<string, unknown> {
  const url = buildCanonicalUrl(`/hotels/${hotel._id}`);
  const images = normalizeHotelImages(hotel);
  const address = buildPostalAddress(hotel.address, hotel.city);
  const priceRange = getRealPriceRange(hotel);

  const coords = hotel.location?.coordinates;
  const hasValidGeo =
    Array.isArray(coords) &&
    coords.length === 2 &&
    typeof coords[0] === "number" &&
    typeof coords[1] === "number" &&
    Number.isFinite(coords[0]) &&
    Number.isFinite(coords[1]) &&
    (coords[0] !== 0 || coords[1] !== 0);

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": `${url}#hotel`,
    name: hotel.name,
    url,
  };

  if (hotel.description && hotel.description.trim()) {
    schema.description = hotel.description.trim();
  }

  if (images.length > 0) {
    schema.image = images;
  }

  if (address) {
    schema.address = address;
  }

  if (hasValidGeo && coords) {
    schema.geo = {
      "@type": "GeoCoordinates",
      longitude: coords[0],
      latitude: coords[1],
    };
  }

  if (priceRange) {
    schema.priceRange = priceRange;
  }

  if (Array.isArray(hotel.amenities) && hotel.amenities.length > 0) {
    schema.amenityFeature = hotel.amenities
      .filter((a) => typeof a === "string" && a.trim().length > 0)
      .slice(0, 25)
      .map((amenity) => ({
        "@type": "LocationFeatureSpecification",
        name: amenity.replace(/_/g, " "),
        value: true,
      }));
  }

  if (
    typeof hotel.numReviews === "number" &&
    hotel.numReviews > 0 &&
    typeof hotel.rating === "number" &&
    hotel.rating > 0
  ) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: Number(hotel.rating.toFixed(1)),
      reviewCount: hotel.numReviews,
      bestRating: 5,
      worstRating: 1,
    };
  }

  return schema;
}
