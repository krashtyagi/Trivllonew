import Link from "next/link";
import { HelpCircle, ShieldCheck, ArrowRight, ChevronDown } from "lucide-react";
import trivlloData from "@/../trivllo.json";
import { LEGAL_NAME, SITE_NAME } from "@/lib/seo";

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: "What is Trivllo (trivllo.com)?",
    answer:
      "Trivllo (also searched as trivllo) is an Indian online hotel booking and travel discovery platform operated by Trivllo Technologies Pvt. Ltd. Based in Gwalior, Madhya Pradesh, Trivllo helps travelers discover, compare, and book verified hotels, resorts, homestays, guided tours, and holiday packages across India with transparent pricing.",
  },
  {
    question: "How do I book a hotel or tour package on Trivllo?",
    answer:
      "Search by city, travel dates, and guest count on trivllo.com to compare verified hotels or tour operators. Review photos, amenities, cancellation rules, and tax-inclusive rates before completing your booking through our secure third-party payment gateway for instant confirmation.",
  },
  {
    question: "Are hotels and tour operators listed on Trivllo verified?",
    answer:
      "Yes. Every hotel, homestay, resort, and tour operator listed on Trivllo undergoes a verification review before going live. You can inspect property overviews, verified amenities, location details, and real guest reviews where available before reserving your stay or itinerary.",
  },
  {
    question: "How do cancellations and refunds work on Trivllo?",
    answer:
      "Cancellation policies vary by service provider and are displayed clearly on every listing before checkout. Where a refund applies, Trivllo processes eligible refunds to your original payment method within 7 to 14 business days, with platform support available for disruptions.",
  },
  {
    question: "How can hotels and tour operators list on Trivllo?",
    answer:
      "Hotels, resorts, homestays, and tour companies can register for free through the Trivllo Partner Network at /partner-with-us. There are zero upfront setup or listing fees, and verified listings typically go live within 24 to 48 hours after review.",
  },
];

export const HOTELS_FAQS: FaqItem[] = [
  {
    question: "What types of stays can I book on Trivllo Hotels?",
    answer:
      "Trivllo offers verified luxury resorts, boutique hotels, budget stays, heritage havelis, villas, and homestays across top Indian destinations including Shimla, Manali, Goa, Rishikesh, Jaipur, Udaipur, Delhi, Mumbai, and Bengaluru.",
  },
  {
    question: "Do hotel prices on Trivllo include applicable taxes?",
    answer:
      "Prices displayed on Trivllo include applicable taxes unless explicitly stated otherwise on the listing. Room rates, cancellation terms, and amenities are shown transparently before you complete payment so there are no hidden checkout surprises.",
  },
  {
    question: "How does Trivllo protect my payment details?",
    answer:
      "All hotel reservations on Trivllo (trivllo.com) are processed through secure, encrypted third-party payment gateways. Trivllo does not store your card details on its servers, and bookings are confirmed directly with the verified property.",
  },
];

export const TOURS_FAQS: FaqItem[] = [
  {
    question: "What kind of guided tours and packages are available on Trivllo?",
    answer:
      "Trivllo connects travelers with verified tour operators offering adventure expeditions, Himalayan treks, river rafting, cultural circuits, wildlife safaris, honeymoon packages, group tours, and custom multi-day itineraries across India.",
  },
  {
    question: "Can I view the full itinerary before booking a tour on Trivllo?",
    answer:
      "Yes. Each tour package page lists the duration, destinations covered, inclusions, operator details, and transparent per-person or package pricing so you can compare verified itineraries before booking.",
  },
  {
    question: "Are tour operators on Trivllo verified?",
    answer:
      "Every tour company and activity provider listed on Trivllo passes a review process before publishing packages. Travelers can check operator profiles, included features, and cancellation policies before confirming their trip.",
  },
];

interface TrivlloBrandFaqProps {
  variant?: "home" | "hotels" | "tours";
}

export default function TrivlloBrandFaq({ variant = "home" }: TrivlloBrandFaqProps) {
  const faqs =
    variant === "hotels"
      ? HOTELS_FAQS
      : variant === "tours"
        ? TOURS_FAQS
        : HOME_FAQS;

  const heading =
    variant === "hotels"
      ? "Frequently Asked Questions About Booking Hotels on Trivllo"
      : variant === "tours"
        ? "Frequently Asked Questions About Trivllo Tours & Packages"
        : `About ${SITE_NAME} & Frequently Asked Questions`;

  return (
    <section
      aria-labelledby={`trivllo-faq-${variant}`}
      className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 pt-4 pb-6"
    >
      <div className="rounded-2xl border border-border/60 bg-card p-5 sm:p-7 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 space-y-3" data-speakable="brand-summary">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-600/20 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{SITE_NAME} • {trivlloData.headquarters.city}, India</span>
            </div>

            <h2
              id={`trivllo-faq-${variant}`}
              className="text-lg sm:text-xl font-bold tracking-tight text-foreground"
            >
              {heading}
            </h2>

            {variant === "home" && (
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                <strong>{SITE_NAME}</strong> (also searched as{" "}
                <span className="font-medium text-foreground">trivllo</span> or{" "}
                <span className="font-medium text-foreground">trivllo.com</span>) is an
                Indian hotel booking and travel discovery platform operated by{" "}
                {LEGAL_NAME}, headquartered in {trivlloData.headquarters.city},{" "}
                {trivlloData.headquarters.state}. Founded in {trivlloData.founded}, we bring
                together verified hotels, resorts, homestays, and guided tours across India
                with transparent pricing and instant booking confirmation.
              </p>
            )}

            {variant === "hotels" && (
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Compare verified accommodations across India on{" "}
                <strong>{SITE_NAME}</strong> (trivllo.com). From mountain homestays in
                Himachal Pradesh to coastal resorts in Goa and heritage stays in Rajasthan,
                review real amenities, locations, and tax-inclusive rates in one place.
              </p>
            )}

            {variant === "tours" && (
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Plan your next journey with verified local operators on{" "}
                <strong>{SITE_NAME}</strong> (trivllo.com). Browse day-wise itineraries,
                adventure experiences, and multi-day holiday packages across popular Indian
                travel hubs.
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-semibold">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                About {SITE_NAME} <ArrowRight className="h-3 w-3" />
              </Link>
              <Link
                href="/partner-with-us"
                className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Partner With Us <ArrowRight className="h-3 w-3" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Travel Guides <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-2.5" data-speakable="brand-faq">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-border/70 bg-muted/20 px-4 py-3 open:bg-muted/35 transition-colors"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-foreground">
                  <span className="inline-flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-2.5 pl-6 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
