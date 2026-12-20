import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Outfit, Dancing_Script, Playfair_Display } from "next/font/google";
import Script from "next/script";

import "./globals.css";

import MainProvider from "@/providers/main-provider/main-provider";
import { Toaster } from "@/components/ui/sonner";
import TopLoader from "./toploader";

import trivlloData from "@/../trivllo.json";

import {
  DEFAULT_KEYWORDS,
  OG_IMAGE,
  ROBOTS_INDEX_FOLLOW,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import { GoogleAnalytics } from "@next/third-parties/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const dancingScript = Dancing_Script({
  variable: "--font-cursive",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,

  title: {
    default: `${SITE_NAME} — Book Verified Hotels & Tours in India`,
    template: `%s | ${SITE_NAME}`,
  },

  description: `${SITE_NAME} is India's travel discovery and hotel booking platform. Compare verified hotels, resorts, homestays, and curated tour packages across India with transparent pricing and instant confirmation.`,

  keywords: DEFAULT_KEYWORDS,

  authors: [
    {
      name: `${SITE_NAME} Team`,
    },
  ],

  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "travel",
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },

  robots: ROBOTS_INDEX_FOLLOW,
  verification: {
    google: "185_4dmYsPnC_HqaFGhTqHj2m_YhyptqlcA7JbzhvHA",
    other: {
      "facebook-domain-verification": "kthtqxpp6w141r75p1d6q8y6jgsymo",
    },
  },

  icons: {
    icon: [
      { url: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/trivllo-logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icons/icon-96.png",
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Book Verified Hotels & Guided Tours in India`,
    description: `${SITE_NAME} (trivllo.com) is India's travel platform for booking verified hotels, resorts, homestays, and curated tour packages.`,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Book Verified Hotels & Guided Tours in India`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@trivllo",
    creator: "@trivllo",
    title: `${SITE_NAME} — Book Verified Hotels & Guided Tours in India`,
    description:
      "Discover and book verified hotels, resorts, homestays, and curated tour packages across India on Trivllo (trivllo.com).",
    images: [OG_IMAGE],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#015e09",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${dancingScript.variable} ${playfairDisplay.variable} antialiased `}
      >
        <MainProvider>
          <TopLoader />

          {children}

          <Toaster position="bottom-left" expand />
        </MainProvider>
        <GoogleAnalytics gaId="G-WVD3DDLSLV" />

        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
