/**
 * Server component that safely injects JSON-LD structured data into the page.
 * Escapes "<" to "\u003c" to prevent </script> injection from dynamic values.
 */

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

function sanitizeJsonLd(data: JsonLdProps["data"]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: sanitizeJsonLd(data),
      }}
    />
  );
}
