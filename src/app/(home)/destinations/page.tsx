import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight, Building2, Compass } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildMetadata,
  generateBreadcrumbJsonLd,
  generateCollectionPageJsonLd,
  SITE_NAME,
} from "@/lib/seo";
import {
  CURATED_DESTINATIONS,
  getAllActiveDestinationSummaries,
} from "@/lib/server/destinations";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata("destinations");

export default async function DestinationsIndexPage() {
  const summaries = await getAllActiveDestinationSummaries();
  const guideMap = new Map(CURATED_DESTINATIONS.map((g) => [g.slug, g]));

  return (
    <>
      <JsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Destinations", url: "/destinations" },
        ])}
      />
      <JsonLd
        data={generateCollectionPageJsonLd({
          name: `Explore Travel Destinations Across India — ${SITE_NAME}`,
          description:
            "Browse Indian travel destinations for verified hotels, boutique stays, resorts, and guided tour packages.",
          url: "/destinations",
          items: summaries.map((dest) => ({
            name: `${dest.name} Hotels & Tours`,
            url: `/destinations/${dest.slug}`,
          })),
        })}
      />

      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">Destinations</span>
        </nav>

        <header className="max-w-3xl space-y-3">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-foreground">
            Explore Destinations Across India
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Discover regional travel guides, seasonal tips, verified hotels, and local tour operators across hill stations, coastal retreats, and heritage cities.
          </p>
        </header>

        <section
          aria-label="Destination directory"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {summaries.map((dest) => {
            const guide = guideMap.get(dest.slug);
            return (
              <Link
                key={dest.slug}
                href={`/destinations/${dest.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 hover:border-emerald-600/50 hover:shadow-lg transition-all"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      {dest.state || "India"}
                    </span>
                    {guide?.region && (
                      <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                        {guide.region}
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-bold text-foreground group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {dest.name}
                  </h2>

                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    {guide?.summary ||
                      `Browse verified accommodations and travel experiences available in ${dest.name} on ${SITE_NAME}.`}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    {dest.hotelCount > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="h-3.5 w-3.5 text-emerald-600" />
                        {dest.hotelCount} {dest.hotelCount === 1 ? "stay" : "stays"}
                      </span>
                    )}
                    {dest.tourCount > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <Compass className="h-3.5 w-3.5 text-emerald-600" />
                        {dest.tourCount} {dest.tourCount === 1 ? "tour" : "tours"}
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </section>
      </div>
    </>
  );
}
