import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Outfit, Dancing_Script } from "next/font/google";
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
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dancingScript = Dancing_Script({
  variable: "--font-cursive",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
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

  robots: ROBOTS_INDEX_FOLLOW,
  verification: {
    google: "185_4dmYsPnC_HqaFGhTqHj2m_YhyptqlcA7JbzhvHA",
    other: {
      "facebook-domain-verification": "kthtqxpp6w141r75p1d6q8y6jgsymo",
    },
  },

  icons: {
    icon: "/trivllo-logo.svg",
    shortcut: "/trivllo-logo.svg",
    apple: "/trivllo-logo.svg",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Book Verified Hotels & Tours in India`,
    description: `${SITE_NAME} is India's travel platform for booking verified hotels, resorts, homestays, and curated tour packages.`,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — Book Verified Hotels & Tours in India`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Book Verified Hotels & Tours in India`,
    description:
      "Discover and book verified hotels, resorts, homestays, and curated tour packages across India.",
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${dancingScript.variable} antialiased `}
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
