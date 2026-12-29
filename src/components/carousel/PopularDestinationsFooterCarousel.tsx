"use client";

import React from "react";
import { MapPin } from "lucide-react";
import { PopularDestinationCarousel } from "./tabs-carousel";
import type { Item } from "./onlyColursel";
import { usePopularDestinations } from "@/services/home-discovery/home-discovery.queries";
import { CarouselRowSkeleton } from "../loader/skeleton";
import { cn } from "@/lib/utils";

export function PopularDestinationsFooterCarousel({
  className,
  tagline = "Popular Destinations",
  subtitle = "Explore handpicked Indian getaways travelers love most",
}: {
  className?: string;
  tagline?: string;
  subtitle?: string;
}) {
  const { data, isLoading } = usePopularDestinations();

  const items: Item[] = React.useMemo(() => {
    const raw = data?.data || [];
    return raw.map((d) => {
      const cityQuery = String(d.cityQuery || d.name);
      return {
        _id: d._id || cityQuery,
        title: d.name,
        name: d.name,
        city: cityQuery,
        image: d.imageUrl || "",
        country: d.state || "India",
        badgeLabel: d.badgeLabel || d.tagline || "",
        description: d.tagline || "",
        href: `/hotels/destination?city=${encodeURIComponent(cityQuery.toLowerCase())}`,
      };
    });
  }, [data]);

  if (isLoading) {
    return (
      <div className={cn("w-full pt-4 pb-2", className)}>
        <CarouselRowSkeleton variant="destination" />
      </div>
    );
  }

  if (items.length === 0) return null;

  return (
    <section
      aria-label="Popular destinations"
      className={cn("w-full pt-4 pb-2 border-t border-border/50", className)}
    >
      <PopularDestinationCarousel
        tagline={tagline}
        subtitle={subtitle}
        type="hotels"
        items={items}
        isLoading={false}
        isDestination
        galleryCardHide
        viewAllHref="/destinations"
        icon={
          <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
        }
      />
    </section>
  );
}

export default PopularDestinationsFooterCarousel;
