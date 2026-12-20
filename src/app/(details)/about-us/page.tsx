import PolicyTemplate from "@/components/policy/PolicyTemplate";
import JsonLd from "@/components/seo/JsonLd";
import trivlloData from "@/../trivllo.json";
import {
  buildMetadata,
  generateAboutPageJsonLd,
  generateBreadcrumbJsonLd,
  generateOrganizationJsonLd,
  LEGAL_NAME,
  SITE_NAME,
} from "@/lib/seo";

export const metadata = buildMetadata("aboutUs");

export default function AboutUsPage() {
  const companyFacts = [
    { label: "Brand Name", value: `${SITE_NAME} (trivllo)` },
    { label: "Legal Entity", value: LEGAL_NAME },
    { label: "Official Website", value: trivlloData.contact.website },
    { label: "Founded", value: String(trivlloData.founded) },
    {
      label: "Headquarters",
      value: `${trivlloData.headquarters.city}, ${trivlloData.headquarters.state}, ${trivlloData.headquarters.country}`,
    },
    { label: "Core Services", value: trivlloData.services.join(", ") },
  ];

  return (
    <>
      <JsonLd data={generateOrganizationJsonLd()} />
      <JsonLd data={generateAboutPageJsonLd()} />
      <JsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about-us" },
        ])}
      />
      <PolicyTemplate currentSlug="about-us" />

      <section
        aria-labelledby="company-facts-heading"
        className="max-w-7xl mx-auto px-4 sm:px-3 lg:px-4 pb-12"
      >
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-card p-6 md:p-8 shadow-sm space-y-5">
          <div className="space-y-1">
            <h2
              id="company-facts-heading"
              className="text-xl font-bold tracking-tight text-foreground"
            >
              {SITE_NAME} Company Quick Facts
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Verified entity details for travelers, partners, and media referencing {SITE_NAME} (trivllo.com).
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {companyFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-border/60 bg-muted/20 p-4"
              >
                <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground break-words">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
