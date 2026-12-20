import type { MetadataRoute } from "next";

/**
 * Web App Manifest for PWA & SEO.
 * Improves mobile search ranking signals and enables Add-to-Homescreen.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Trivllo — Book Hotels & Tours in India",
    short_name: "Trivllo",
    description:
      "India's trusted travel platform. Book premium hotels, resorts, homestays, and curated tour packages across India with Trivllo.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#015e09",
    orientation: "portrait-primary",
    categories: ["travel", "lifestyle", "shopping"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
