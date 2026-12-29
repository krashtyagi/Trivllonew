import trivlloData from "@/../trivllo.json";

export const SITE_URL = trivlloData.contact.website.replace(/\/+$/, "");
export const SITE_NAME = trivlloData.company_name;
export const LEGAL_NAME = "Trivllo Technologies Pvt. Ltd.";
export const OG_IMAGE = "/og/trivllo-og.jpg";
export const TOUR_OG_IMAGE = "/og/trivllo-tours-og.jpg";
export const LOGO_URL = "/icons/icon-512.png";
export const LOCALE = "en_IN";

export const VERIFIED_SOCIAL_PROFILES: string[] = [
  "https://www.instagram.com/trivllo",
  "https://www.facebook.com/profile.php?id=61590569073379",
  "https://twitter.com/trivllo",
];

export const DEFAULT_KEYWORDS: string[] = [
  "Trivllo",
  "trivllo",
  "trivllo.com",
  "www.trivllo.com",
  "trivllo india",
  "trivllo travel",
  "trivllo hotel booking",
  "trivllo tours",
  "Trivllo Technologies",
  "hotel booking India",
  "book hotels online India",
  "best hotels in India",
  "tours and activities India",
  "holiday packages India",
  "verified hotels India",
  "boutique hotels and resorts India",
  "budget hotels and homestays",
  "travel booking platform India",
];

export const ROBOTS_INDEX_FOLLOW = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large" as const,
    "max-video-preview": -1,
    "max-snippet": -1,
  },
};

export const ROBOTS_NOINDEX_FOLLOW = {
  index: false,
  follow: true,
  googleBot: {
    index: false,
    follow: true,
  },
};

export const ROBOTS_NOINDEX_NOFOLLOW = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};

export interface PageSeoEntry {
  title: string;
  description: string;
  canonical: string;
  keywords?: string[];
  noIndex?: boolean;
  noFollow?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: "website" | "article";
  images?: Array<{
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  }>;
}

export const PAGE_SEO = {
  home: {
    title: "Trivllo — Book Verified Hotels & Guided Tours in India",
    description:
      "Book verified hotels, resorts, homestays, and guided tours across India on Trivllo (trivllo.com). Transparent pricing, real availability, instant booking.",
    canonical: "/",
    keywords: [
      ...DEFAULT_KEYWORDS,
      "Shimla hotels",
      "Manali hotels",
      "Goa resorts",
      "Rishikesh tours",
      "India travel deals",
    ],
    ogTitle: "Trivllo — Verified Hotels, Stays & Curated Tours in India",
    ogDescription:
      "Explore verified hotels, resorts, homestays, and guided tours across top Indian destinations on Trivllo (trivllo.com) with instant booking confirmation.",
  },
  hotels: {
    title: "Hotels & Stays in India — Book Verified Rooms | Trivllo",
    description:
      "Browse verified hotels, resorts, homestays, and budget stays across India on Trivllo. Compare real room availability, amenities, and transparent rates.",
    canonical: "/hotels",
    keywords: [
      ...DEFAULT_KEYWORDS,
      "book hotels India",
      "verified hotel rooms",
      "luxury resorts India",
      "affordable stays India",
    ],
    ogTitle: "Book Verified Hotels & Stays Across India | Trivllo",
    ogDescription:
      "Compare verified hotels, resorts, and homestays across top Indian destinations and book with instant confirmation.",
  },
  hotelsFind: {
    title: "Search Hotels by City, Dates & Filters | Trivllo",
    description:
      "Filter and compare available hotel rooms across India by city, check-in dates, guest capacity, price range, and verified amenities.",
    canonical: "/hotels/destination",
    noIndex: true,
    noFollow: false,
  },
  tours: {
    title: "Guided Tours & Holiday Packages in India | Trivllo",
    description:
      "Explore verified tour operators, Himalayan treks, adventure activities, cultural circuits, and custom holiday packages across India on Trivllo.",
    canonical: "/tours",
    keywords: [
      ...DEFAULT_KEYWORDS,
      "India tour packages",
      "guided tours India",
      "adventure tours Rishikesh",
      "verified tour operators India",
    ],
    ogTitle: "Guided Tours, Adventure & Holiday Packages | Trivllo",
    ogDescription:
      "Discover verified tour operators and curated multi-day itineraries across India on Trivllo.",
    images: [
      {
        url: TOUR_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Guided Tours & Holiday Packages in India — Trivllo",
      },
    ],
  },
  toursFind: {
    title: "Search Tour Packages & Activities | Trivllo",
    description:
      "Search verified tour operators and holiday itineraries across India by destination, travel dates, and group size.",
    canonical: "/tours/find",
    noIndex: true,
    noFollow: false,
  },
  destinations: {
    title: "Top Travel Destinations in India — Hotels & Tours | Trivllo",
    description:
      "Explore top Indian travel destinations including Goa, Shimla, Manali, Rishikesh, Jaipur, Udaipur, and Bengaluru. Find verified stays and local tours on Trivllo.",
    canonical: "/destinations",
    keywords: [
      ...DEFAULT_KEYWORDS,
      "Indian travel destinations",
      "hill station hotels India",
      "beach resorts India",
      "heritage destinations India",
    ],
  },
  login: {
    title: "Sign In | Trivllo",
    description:
      "Sign in to your Trivllo account to manage bookings, saved stays, and traveler preferences.",
    canonical: "/login",
    noIndex: true,
    noFollow: true,
  },
  authCallback: {
    title: "Completing Sign In | Trivllo",
    description: "Completing authentication on Trivllo.",
    canonical: "/auth-callback",
    noIndex: true,
    noFollow: true,
  },
  profile: {
    title: "My Account & Bookings | Trivllo",
    description: "Manage your bookings, saved hotels, and profile details on Trivllo.",
    canonical: "/profile",
    noIndex: true,
    noFollow: true,
  },
  book: {
    title: "Complete Hotel Booking | Trivllo",
    description: "Review room selection, guest details, and confirm your Trivllo hotel reservation.",
    canonical: "/book",
    noIndex: true,
    noFollow: true,
  },
  booknow: {
    title: "Complete Tour Booking | Trivllo",
    description: "Review your itinerary details and confirm your Trivllo tour booking.",
    canonical: "/booknow",
    noIndex: true,
    noFollow: true,
  },
  aboutUs: {
    title: "About Trivllo — Verified Hotels & Travel Discovery in India",
    description:
      "Learn about Trivllo, our mission to simplify hotel and tour booking across India with verified properties, transparent pricing, and reliable support.",
    canonical: "/about-us",
    keywords: [
      ...DEFAULT_KEYWORDS,
      "about Trivllo",
      "Trivllo Technologies",
      "Indian travel platform",
    ],
  },
  privacyPolicy: {
    title: "Privacy Policy | Trivllo",
    description:
      "Read Trivllo's Privacy Policy detailing how we collect, protect, and process traveler information securely.",
    canonical: "/privacy-policy",
    noIndex: false,
    noFollow: false,
  },
  termsOfServices: {
    title: "Terms & Conditions | Trivllo",
    description:
      "Review Trivllo's Terms of Service covering hotel reservations, tour bookings, cancellations, refunds, and traveler responsibilities.",
    canonical: "/terms-of-services",
    noIndex: false,
    noFollow: false,
  },
  partnerWithUs: {
    title: "Partner With Trivllo — List Your Hotel or Tour Company",
    description:
      "List your hotel, resort, homestay, or tour company on Trivllo. Reach travelers across India with transparent tools and instant booking management.",
    canonical: "/partner-with-us",
    keywords: [
      ...DEFAULT_KEYWORDS,
      "list hotel on Trivllo",
      "hotel partner India",
      "tour operator partner portal",
    ],
  },
  blog: {
    title: "Trivllo Travel Blog — Guides, Tips & Destination Stories",
    description:
      "Read destination travel guides, accommodation planning tips, and curated itinerary advice for exploring India on the Trivllo blog.",
    canonical: "/blog",
    keywords: [
      ...DEFAULT_KEYWORDS,
      "India travel blog",
      "travel guides India",
      "hotel booking tips",
    ],
  },
} as const satisfies Record<string, PageSeoEntry>;

export type PageSeoKey = keyof typeof PAGE_SEO;
