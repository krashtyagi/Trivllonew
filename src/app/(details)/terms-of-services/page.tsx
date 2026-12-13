import PolicyTemplate from "@/components/policy/PolicyTemplate";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata("termsOfServices");

export default function TermsOfServicesPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Terms & Conditions", url: "/terms-of-services" },
        ])}
      />
      <PolicyTemplate currentSlug="terms-of-services" />
    </>
  );
}
