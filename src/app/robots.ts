import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const PRIVATE_DISALLOW_PATHS = [
  "/api/",
  "/auth-callback/",
  "/profile/",
  "/book/",
  "/booknow/",
  "/login/",
  "/og-main-preview.png", // Add exact path from /public (e.g., "/images/og-main-preview.png" if inside a subfolder)
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_DISALLOW_PATHS,
      },
      {
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Google-Extended",
          "GPTBot",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot",
          "bingbot",
        ],
        allow: "/",
        disallow: PRIVATE_DISALLOW_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}