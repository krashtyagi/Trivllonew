import PolicyTemplate from "@/components/policy/PolicyTemplate";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata("privacyPolicy");

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "Privacy Policy", url: "/privacy-policy" },
        ])}
      />
      <PolicyTemplate currentSlug="privacy-policy" />
    </>
  );
}
