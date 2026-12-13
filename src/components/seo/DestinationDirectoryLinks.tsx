import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { CURATED_DESTINATIONS } from "@/lib/server/destinations";

interface DestinationDirectoryLinksProps {
  destinations?: Array<{ slug: string; name: string; hotelCount?: number; tourCount?: number }>;
  focus?: "all" | "hotels" | "tours";
}

export default function DestinationDirectoryLinks({
  destinations,
  focus = "all",
}: DestinationDirectoryLinksProps) {
  const list =
    destinations && destinations.length > 0
      ? destinations.slice(0, 12)
      : CURATED_DESTINATIONS.slice(0, 12).map((d) => ({
          slug: d.slug,
          name: d.name,
          hotelCount: 0,
          tourCount: 0,
        }));

  const heading =
    focus === "tours"
      ? "Explore Indian Travel Destinations & Tour Hubs"
      : focus === "hotels"
        ? "Browse Hotels by Popular Indian Destinations"
        : "Explore Stays & Tours Across Top Indian Destinations";

  return (
    <section
      aria-label={heading}
      className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 pt-6 pb-2"
    >
      <div className="rounded-2xl border border-border/60 bg-muted/20 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-foreground">
              {heading}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Compare verified hotels, seasonal travel guides, and local tour operators by city.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <Link
              href="/hotels"
              className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              All Hotels <ArrowRight className="h-3 w-3" />
            </Link>
            <Link
              href="/tours"
              className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              All Tours <ArrowRight className="h-3 w-3" />
            </Link>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              All Destinations <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        <nav aria-label="Popular destinations" className="flex flex-wrap gap-2">
          {list.map((dest) => (
            <Link
              key={dest.slug}
              href={`/destinations/${dest.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background px-3 py-1.5 text-xs font-medium text-foreground/90 hover:border-emerald-600/50 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
            >
              <MapPin className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Hotels &amp; Tours in {dest.name}</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
