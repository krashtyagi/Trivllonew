import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  TrendingUp,
  LayoutDashboard,
  Zap,
  Headphones,
  BarChart3,
  ShieldCheck,
  Building2,
  Home as HomeIcon,
  Compass,
  Sparkles,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Mail,
  ChevronRight,
  HelpCircle,
  Quote,
} from "lucide-react";
import {
  buildMetadata,
  generateBreadcrumbJsonLd,
  generateFAQJsonLd,
  SITE_NAME,
} from "@/lib/seo.config";
import JsonLd from "@/components/seo/JsonLd";
import trivlloData from "@/../trivllo.json";

export const metadata: Metadata = buildMetadata("partnerWithUs");

const PARTNER_URL =
  process.env.NEXT_PUBLIC_PARTNER_URL || "https://partner.trivllo.com";

const PARTNER_BENEFITS = [
  {
    icon: TrendingUp,
    title: "Reach More Travelers",
    description:
      "Showcase your property or travel experiences directly to thousands of high-intent travelers actively searching for stays across India.",
  },
  {
    icon: LayoutDashboard,
    title: "Simple Listing Management",
    description:
      "Our partner portal makes managing room inventory, seasonal pricing, gallery photos, and real-time availability fast and effortless.",
  },
  {
    icon: Zap,
    title: "Instant Confirmed Bookings",
    description:
      "Say goodbye to manual back-and-forth. Receive instant booking notifications with verified guest details and booking vouchers.",
  },
  {
    icon: Headphones,
    title: "Dedicated Partner Support",
    description:
      "Our partner success managers assist you at every step — from listing onboarding and calendar sync to guest queries and dispute resolution.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Insights",
    description:
      "Access transparent analytics to track page views, occupancy rates, conversion statistics, and earnings to make smarter pricing decisions.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Setup & Listing Fees",
    description:
      "Joining Trivllo is completely free. No hidden registration or recurring subscription fees — we only succeed when you receive confirmed bookings.",
  },
];

const WHO_CAN_PARTNER = [
  {
    icon: Building2,
    title: "Hotels & Resorts",
    subtitle: "Boutique stays, 3-star to 5-star properties & luxury retreats",
  },
  {
    icon: HomeIcon,
    title: "Homestays & Villas",
    subtitle: "Heritage homes, private cottages, farm stays & vacation rentals",
  },
  {
    icon: Compass,
    title: "Tour Operators",
    subtitle: "Multi-day itineraries, group tours, sightseeing & travel agencies",
  },
  {
    icon: Sparkles,
    title: "Activity Providers",
    subtitle: "Water sports, safaris, trekking, wellness & culinary experiences",
  },
  {
    icon: MapPin,
    title: "Local Guides & Curators",
    subtitle: "Certified local experts offering city walks and cultural immersions",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Register Your Business",
    description:
      "Complete the partner onboarding form in under 10 minutes with your business and contact information.",
  },
  {
    step: "02",
    title: "Upload Your Listings",
    description:
      "Add high-resolution photos, describe amenities, set room categories, and define your flexible or standard rates.",
  },
  {
    step: "03",
    title: "Go Live & Get Bookings",
    description:
      "Our team reviews and approves your listing within 48 hours. Start receiving instant reservations from travelers nationwide.",
  },
  {
    step: "04",
    title: "Automated Bank Payouts",
    description:
      "Enjoy transparent, fast, and automated payouts deposited directly into your registered bank account after check-in.",
  },
];

const FAQS = [
  {
    q: "How much does it cost to list on Trivllo?",
    a: "Listing on Trivllo is 100% free with zero upfront registration or monthly maintenance fees. We operate on a fair, performance-based commission model on completed bookings.",
  },
  {
    q: "How quickly will my property or tour go live?",
    a: "Once you submit your details and photos through the partner portal, our verification team approves listings within 24 to 48 hours.",
  },
  {
    q: "How and when do I receive payouts?",
    a: "Payouts are transferred automatically via direct bank transfer (NEFT/RTGS/IMPS) according to standard settlement cycles following guest check-in.",
  },
  {
    q: "Can I adjust prices and availability on my own?",
    a: "Yes. The Trivllo Partner Dashboard gives you 24/7 full control over rates, blackout dates, promotional discounts, and inventory availability.",
  },
];

export default function PartnerWithUsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground animate-in fade-in duration-500">
      <JsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Partner With Us", url: "/partner-with-us" },
        ])}
      />
      <JsonLd
        data={generateFAQJsonLd(
          FAQS.map((faq) => ({ question: faq.q, answer: faq.a })),
        )}
      />

      {/* ── Breadcrumb Navigation ── */}
      <div className="border-b border-border/40 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium">Partner With Us</span>
          </nav>
        </div>
      </div>

      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-16 sm:py-24 border-b border-border/40">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-70" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Trivllo Partner Network
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground max-w-4xl mx-auto leading-[1.15]">
            Grow Your Travel Business with{" "}
            <span className="text-primary underline decoration-primary/30 decoration-wavy">
              Trivllo
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join thousands of hotels, resorts, homestays, and tour operators who
            trust {SITE_NAME} to connect them with high-intent travelers across
            India. Zero setup fee, instant bookings, and direct payouts.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={PARTNER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Register as a Partner</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href="mailto:partners@trivllo.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-border bg-card hover:bg-muted text-foreground font-semibold transition-colors"
            >
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span>Contact Partnerships Team</span>
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-border/60">
            <div className="p-4 rounded-xl bg-card/60 border border-border/40">
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground">
                0%
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Setup or Listing Fees
              </div>
            </div>
            <div className="p-4 rounded-xl bg-card/60 border border-border/40">
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground">
                48h
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Fast Listing Approval
              </div>
            </div>
            <div className="p-4 rounded-xl bg-card/60 border border-border/40">
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground">
                100%
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Confirmed Direct Bookings
              </div>
            </div>
            <div className="p-4 rounded-xl bg-card/60 border border-border/40">
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground">
                24/7
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Partner Operations Support
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Partner With Us ── */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Why Partner with {SITE_NAME}?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Everything you need to showcase, manage, and scale your hospitality
            or travel business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PARTNER_BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative p-6 sm:p-7 rounded-2xl border border-border/70 bg-card hover:bg-card/90 hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Who Can Partner With Us ── */}
      <section className="py-16 bg-muted/30 border-y border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Who Can Partner With Us?
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              From independent boutique homestays to established tour agencies,
              we welcome verified hosts across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHO_CAN_PARTNER.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-5 rounded-xl border border-border/60 bg-card"
                >
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      {cat.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How It Works Roadmap ── */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            How It Works
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Start receiving travelers in 4 straightforward steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS.map((step, idx) => (
            <div
              key={idx}
              className="relative p-6 rounded-2xl border border-border/70 bg-card flex flex-col justify-between"
            >
              <div>
                <span className="text-4xl font-black text-primary/25 block mb-4">
                  {step.step}
                </span>
                <h3 className="text-base font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Partner Testimonials ── */}
      <section className="py-16 bg-muted/20 border-y border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              What Our Partners Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="p-7 rounded-2xl border border-border/60 bg-card relative shadow-sm">
              <Quote className="w-8 h-8 text-primary/20 absolute top-5 right-5" />
              <p className="text-sm text-foreground/90 leading-relaxed italic">
                &ldquo;Since listing on Trivllo, our occupancy rate has
                increased significantly. The dashboard is simple and the support
                team is always responsive.&rdquo;
              </p>
              <div className="mt-5 pt-4 border-t border-border/40">
                <p className="text-xs font-bold text-foreground">
                  Hotel Partner
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Manali, Himachal Pradesh
                </p>
              </div>
            </div>

            <div className="p-7 rounded-2xl border border-border/60 bg-card relative shadow-sm">
              <Quote className="w-8 h-8 text-primary/20 absolute top-5 right-5" />
              <p className="text-sm text-foreground/90 leading-relaxed italic">
                &ldquo;Trivllo brought us guests we would never have reached
                through our own website. The onboarding was smooth and the team
                was helpful throughout.&rdquo;
              </p>
              <div className="mt-5 pt-4 border-t border-border/40">
                <p className="text-xs font-bold text-foreground">
                  Tour Operator Partner
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Jaipur, Rajasthan
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="py-16 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-semibold mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Partner Questions Answered
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-xl border border-border/60 bg-card"
            >
              <h3 className="text-sm sm:text-base font-bold text-foreground mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Ready to Get Started Bottom Banner ── */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary to-emerald-900 text-white p-8 sm:p-14 text-center shadow-xl">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Ready to Welcome More Travelers?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              Register as a {SITE_NAME} partner today and start receiving confirmed bookings with zero upfront risk.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={PARTNER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-900 font-bold shadow-md transition-all hover:scale-[1.02]"
              >
                <span>Launch Partner Portal</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${trivlloData.contact.email}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-800/60 hover:bg-emerald-800/80 text-white border border-white/20 font-semibold transition-colors"
              >
                <span>Email {trivlloData.contact.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
