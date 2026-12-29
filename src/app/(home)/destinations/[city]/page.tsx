import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  MapPin,
  Calendar,
  Plane,
  Star,
  ArrowRight,
  Compass,
  Building2,
  CheckCircle2,
  Search,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildMetadata,
  DEFAULT_KEYWORDS,
  generateBreadcrumbJsonLd,
  generateCollectionPageJsonLd,
  generateFAQJsonLd,
  SITE_NAME,
} from "@/lib/seo";
import { getDestinationPageData } from "@/lib/server/destinations";
import { optimizeCloudinaryUrl, IMAGE_PRESETS } from "@/lib/image-optimizer";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ city: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { city } = await params;
  const data = await getDestinationPageData(city);

  if (!data) {
    notFound();
  }

  const locationSuffix = data.state ? `, ${data.state}` : "";
  const fullTitle = `Hotels & Tours in ${data.name}${locationSuffix} | ${SITE_NAME}`;
  const title =
    fullTitle.length <= 65
      ? fullTitle
      : `Hotels & Tours in ${data.name} | ${SITE_NAME}`;
  const description = data.guide?.summary
    ? `${data.guide.summary} Discover verified hotels, travel highlights, and tour operators in ${data.name} on ${SITE_NAME}.`
    : `Explore verified hotels, stays, and local tour operators in ${data.name}${locationSuffix}. Compare locations, amenities, and booking availability on ${SITE_NAME}.`;

  const heroImageRaw = data.hotels[0]?.image || data.tours[0]?.image || data.tours[0]?.thumbnail;
  const heroImage = heroImageRaw
    ? optimizeCloudinaryUrl(heroImageRaw, IMAGE_PRESETS.detailGalleryMain)
    : undefined;

  return buildMetadata({
    title,
    description:
      description.length <= 165
        ? description
        : description.slice(0, 162).trimEnd() + "...",
    canonical: `/destinations/${data.slug}`,
    keywords: [
      ...DEFAULT_KEYWORDS,
      `hotels in ${data.name}`,
      `${data.name} hotels`,
      `${data.name} travel guide`,
      `things to do in ${data.name}`,
      ...(data.state ? [`${data.state} stays`] : []),
    ],
    noIndex: !data.isIndexable,
    noFollow: false,
    ogTitle: title,
    ogDescription: description,
    images: heroImage
      ? [
          {
            url: heroImage,
            width: 1200,
            height: 630,
            alt: `Hotels & Travel Guide in ${data.name}`,
          },
        ]
      : undefined,
  });
}

export default async function DestinationCityPage({ params }: PageProps) {
  const { city } = await params;
  const data = await getDestinationPageData(city);

  if (!data) {
    notFound();
  }

  const { name, state, region, guide, hotels, tours, nearbyDestinations, slug } = data;

  const listItems = [
    ...hotels.map((hotel) => ({
      name: `${hotel.name} in ${hotel.city}`,
      url: `/hotels/${hotel._id}`,
      image: hotel.image,
    })),
    ...tours.map((tour) => ({
      name: tour.name,
      url: `/tours/${tour._id}`,
      image: tour.thumbnail || tour.image || tour.logo,
    })),
  ];

  const uniqueAmenities = Array.from(
    new Set(hotels.flatMap((h) => h.amenities || []).filter(Boolean)),
  ).slice(0, 8);

  const destinationFaqs = guide
    ? [
        {
          question: `What is the best time to visit ${name}?`,
          answer: guide.bestTimeToVisit,
        },
        {
          question: `Which are the best areas to stay in ${name}?`,
          answer: `Popular areas to stay in ${name} include ${guide.popularAreas.join(", ")}.`,
        },
        {
          question: `How can I reach ${name}?`,
          answer: guide.gettingThere,
        },
        {
          question: `Can I book verified hotels and tours in ${name} on ${SITE_NAME}?`,
          answer: `Yes. ${SITE_NAME} (trivllo.com) lets you compare verified stays, amenities, and local tour operators in ${name} with transparent rates and instant booking confirmation.`,
        },
      ]
    : [];

  return (
    <>
      <JsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Destinations", url: "/destinations" },
          { name, url: `/destinations/${slug}` },
        ])}
      />
      {listItems.length > 0 && (
        <JsonLd
          data={generateCollectionPageJsonLd({
            name: `Verified Hotels & Tours in ${name} — ${SITE_NAME}`,
            description:
              guide?.summary ||
              `Browse verified hotels and tour operators in ${name}.`,
            url: `/destinations/${slug}`,
            items: listItems,
          })}
        />
      )}
      {destinationFaqs.length > 0 && (
        <JsonLd data={generateFAQJsonLd(destinationFaqs)} />
      )}

      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-10 py-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/destinations" className="hover:text-foreground transition-colors">
            Destinations
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">{name}</span>
        </nav>

        {/* Destination Hero & Distinct Guide Header */}
        <header className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-3 py-1">
                <MapPin className="h-3.5 w-3.5" />
                {state ? `${name}, ${state}` : name}
              </span>
              {region && (
                <span className="rounded-full bg-muted px-3 py-1 text-muted-foreground">
                  {region}
                </span>
              )}
            </div>

            <Link
              href={`/hotels/destination?city=${encodeURIComponent(name)}`}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 text-xs font-semibold transition-colors"
            >
              <Search className="h-3.5 w-3.5" />
              Check Room Availability in {name}
            </Link>
          </div>

          <div className="space-y-3 max-w-4xl">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-foreground">
              Hotels, Stays &amp; Travel Guide for {name}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {guide?.overview ||
                `Plan your trip to ${name}${state ? `, ${state}` : ""} with verified hotel listings, local amenities, and trusted regional operators available on ${SITE_NAME}.`}
            </p>
          </div>

          {guide && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-border/60">
              <div className="space-y-1.5">
                <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                  Best Time to Visit
                </h2>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {guide.bestTimeToVisit}
                </p>
              </div>

              <div className="space-y-1.5">
                <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                  Popular Areas to Stay
                </h2>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {guide.popularAreas.join(" • ")}
                </p>
              </div>

              <div className="space-y-1.5">
                <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Plane className="h-3.5 w-3.5 text-emerald-600" />
                  Getting There
                </h2>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {guide.gettingThere}
                </p>
              </div>
            </div>
          )}
        </header>

        {/* Verified Hotels Section */}
        <section aria-labelledby="destination-hotels-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="destination-hotels-heading"
                className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2"
              >
                <Building2 className="h-5 w-5 text-emerald-600 shrink-0" />
                Verified Hotels in {name}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                {hotels.length > 0
                  ? `Showing ${hotels.length} verified ${hotels.length === 1 ? "property" : "properties"} currently listed in ${name}.`
                  : `Currently no active hotel listings match ${name} for instant booking.`}
              </p>
            </div>
            <Link
              href="/hotels"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Browse All Hotels <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {hotels.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {hotels.map((hotel, idx) => (
                <Link
                  key={hotel._id}
                  href={`/hotels/${hotel._id}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card hover:border-emerald-600/50 hover:shadow-lg transition-all"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    <Image
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      src={optimizeCloudinaryUrl(
                        hotel.image || "/hotels/room1.png",
                        IMAGE_PRESETS.carouselCard,
                      )}
                      alt={`${hotel.name} in ${hotel.city || name}`}
                      priority={idx < 4}
                      unoptimized={(hotel.image || "").includes("dicebear.com")}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {typeof hotel.numReviews === "number" &&
                      hotel.numReviews > 0 &&
                      typeof hotel.rating === "number" &&
                      hotel.rating > 0 && (
                        <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                          <Star className="h-3 w-3 fill-emerald-400 text-emerald-400" />
                          <span>{hotel.rating.toFixed(1)}</span>
                          <span className="text-white/75 font-normal">
                            ({hotel.numReviews})
                          </span>
                        </div>
                      )}
                  </div>

                  <div className="p-4 flex flex-col justify-between flex-1 space-y-2">
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-foreground line-clamp-1 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {hotel.name}
                      </h3>
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span className="line-clamp-1">
                          {hotel.city || name}
                          {hotel.country ? `, ${hotel.country}` : ""}
                        </span>
                      </p>
                    </div>

                    {Array.isArray(hotel.amenities) && hotel.amenities.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {hotel.amenities.slice(0, 3).map((amenity) => (
                          <span
                            key={amenity}
                            className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs">
                      {typeof hotel.startingPrice === "number" &&
                      hotel.startingPrice > 0 ? (
                        <span className="font-bold text-emerald-700 dark:text-emerald-400">
                          From ₹{hotel.startingPrice.toLocaleString("en-IN")} / night
                        </span>
                      ) : (
                        <span className="font-medium text-muted-foreground">
                          Check Availability
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 font-semibold text-foreground group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        View Hotel <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border p-8 text-center space-y-3">
              <p className="text-sm font-medium text-muted-foreground">
                Verified hotels for {name} are being updated. Explore all verified Indian stays or nearby destinations below.
              </p>
              <Link
                href="/hotels"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
              >
                Explore Available Hotels <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </section>

        {/* Verified Tours in Destination (if available) */}
        {tours.length > 0 && (
          <section aria-labelledby="destination-tours-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="destination-tours-heading"
                  className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2"
                >
                  <Compass className="h-5 w-5 text-emerald-600 shrink-0" />
                  Guided Tours &amp; Operators in {name}
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Explore curated local itineraries and verified tour operators in {name}.
                </p>
              </div>
              <Link
                href="/tours"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Explore All Tours <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {tours.map((company) => {
                const imgSrc =
                  company.thumbnail ||
                  company.image ||
                  company.logo ||
                  "/tours/tour.png";
                return (
                  <Link
                    key={company._id}
                    href={`/tours/${company._id}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card hover:border-emerald-600/50 hover:shadow-lg transition-all"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                      <Image
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        src={optimizeCloudinaryUrl(
                          imgSrc,
                          IMAGE_PRESETS.carouselCard,
                        )}
                        alt={`${company.name} — Tour Operator in ${name}`}
                        loading="lazy"
                        unoptimized={imgSrc.includes("dicebear.com")}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <h3 className="text-base font-bold text-foreground line-clamp-1 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {company.name}
                      </h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>{company.city || name}</span>
                      </p>
                      <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs">
                        {typeof company.startingPrice === "number" &&
                        company.startingPrice > 0 ? (
                          <span className="font-bold text-emerald-700 dark:text-emerald-400">
                            From ₹{company.startingPrice.toLocaleString("en-IN")}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">View Packages</span>
                        )}
                        <span className="inline-flex items-center gap-1 font-semibold">
                          Explore <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Local Destination Highlights & Common Verified Amenities */}
        {(guide?.highlights?.length || uniqueAmenities.length > 0) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guide?.highlights && guide.highlights.length > 0 && (
              <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                <h2 className="text-lg font-bold text-foreground">
                  Highlights in {name}
                </h2>
                <ul className="space-y-2.5">
                  {guide.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
              <h2 className="text-lg font-bold text-foreground">
                Travel Styles &amp; Available Property Features
              </h2>
              {guide?.idealFor && (
                <div className="flex flex-wrap gap-2">
                  {guide.idealFor.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-emerald-600/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {uniqueAmenities.length > 0 && (
                <div className="pt-2">
                  <p className="text-xs font-semibold text-muted-foreground mb-2">
                    Frequently offered across listed stays in {name}:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {uniqueAmenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="rounded-md bg-muted px-2.5 py-1 text-xs text-foreground/85"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Destination FAQs (AEO / Voice Search) */}
        {destinationFaqs.length > 0 && (
          <section
            aria-labelledby="destination-faq-heading"
            className="border-t border-border/60 pt-6 space-y-3"
          >
            <h2
              id="destination-faq-heading"
              className="text-base sm:text-lg font-bold text-foreground"
            >
              Frequently Asked Questions About {name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {destinationFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-border bg-card p-4 space-y-1.5"
                >
                  <h3 className="text-sm font-bold text-foreground">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Internal Linking: Nearby Destinations */}
        {nearbyDestinations.length > 0 && (
          <section aria-label="Nearby destinations" className="border-t border-border/60 pt-6 space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground">
              Explore Nearby Indian Destinations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {nearbyDestinations.map((nearby) => (
                <Link
                  key={nearby.slug}
                  href={`/destinations/${nearby.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 hover:border-emerald-600/50 transition-colors"
                >
                  <div>
                    <p className="text-sm font-bold text-foreground group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                      Hotels in {nearby.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{nearby.state}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-emerald-600 transition-colors" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
