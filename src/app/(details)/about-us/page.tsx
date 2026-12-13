import PolicyTemplate from "@/components/policy/PolicyTemplate";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, generateBreadcrumbJsonLd } from "@/lib/seo";

export const metadata = buildMetadata("aboutUs");

export default function AboutUsPage() {
  return (
    <>
      <JsonLd
        data={generateBreadcrumbJsonLd([
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about-us" },
        ])}
      />
      <PolicyTemplate currentSlug="about-us" />
    </>
  );
}
