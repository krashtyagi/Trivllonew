import { cache } from "react";
import type { TourCompanyItem } from "@/services/tours/tours.service";
import { getHomeHotelsServer, type HomeHotelSummary } from "./hotels";
import { getTourCompaniesServer } from "./tours";

export interface DestinationGuide {
  slug: string;
  name: string;
  state: string;
  region: string;
  aliases?: string[];
  summary: string;
  overview: string;
  bestTimeToVisit: string;
  idealFor: string[];
  popularAreas: string[];
  gettingThere: string;
  highlights: string[];
  nearbySlugs: string[];
}

export const CURATED_DESTINATIONS: DestinationGuide[] = [
  {
    slug: "shimla",
    name: "Shimla",
    state: "Himachal Pradesh",
    region: "Himalayas",
    aliases: ["kufri", "mashobra", "sanjauli", "chotta shimla", "shoghi", "new shimla"],
    summary:
      "Colonial-era ridge views, pine-scented mountain stays, and Himalayan toy-train heritage across Himachal Pradesh's capital.",
    overview:
      "Perched along forested mountain ridges in Himachal Pradesh, Shimla blends historic Mall Road promenades with quiet cedar retreats in Mashobra, Kufri, and Shoghi. Travelers visit year-round for crisp cedar air, snow-dusted winter vistas, and easy access from Chandigarh and Delhi.",
    bestTimeToVisit: "March to June for pleasant summer hills; December to February for winter snowfall.",
    idealFor: ["Family Holidays", "Mountain Escapes", "Weekend Getaways", "Honeymoon Stays"],
    popularAreas: ["The Ridge & Mall Road", "Mashobra", "Kufri", "Shoghi", "Summer Hill"],
    gettingThere:
      "Accessible via Chandigarh International Airport (approx. 115 km), Kalka railway station with the UNESCO-listed Kalka-Shimla Toy Train, and NH-5 highway.",
    highlights: [
      "Heritage walks along Mall Road, Scandal Point, and Viceregal Lodge",
      "Cedar forest trails and panoramic viewpoints in Mashobra and Jakhoo",
      "Day excursions to Kufri meadows and Naldehra golf glades",
    ],
    nearbySlugs: ["manali", "mussoorie", "rishikesh", "dharamshala"],
  },
  {
    slug: "manali",
    name: "Manali",
    state: "Himachal Pradesh",
    region: "Kullu Valley",
    aliases: ["old manali", "solang", "solang valley", "vashisht", "naggar", "prini"],
    summary:
      "Riverside stays, alpine passes, and adventure basecamps set along the Beas River in Himachal Pradesh.",
    overview:
      "Nestled high in the Kullu Valley beside the rushing Beas River, Manali pairs bohemian cafe culture in Old Manali with high-altitude scenery toward Solang Valley and Atal Tunnel. From cosy wooden homestays to full-service mountain resorts, the valley caters to families, trekkers, and long-stay travelers.",
    bestTimeToVisit: "March to June for lush valleys and outdoor adventures; October to February for crisp autumn foliage and winter snow.",
    idealFor: ["Adventure Seekers", "Mountain Retreats", "Workations", "Couples"],
    popularAreas: ["Old Manali", "Mall Road", "Vashisht", "Solang Valley", "Naggar"],
    gettingThere:
      "Served by Kullu-Manali Airport at Bhuntar (~50 km away) and overnight highway coaches from Delhi and Chandigarh via NH-3.",
    highlights: [
      "Snow sports, paragliding, and cable-car views at Solang Valley",
      "Deodar forest walks around Hadimba Devi Temple and Van Vihar",
      "Scenic drive through Atal Tunnel into Lahaul & Sissu valley",
    ],
    nearbySlugs: ["shimla", "dharamshala", "kasol", "leh"],
  },
  {
    slug: "goa",
    name: "Goa",
    state: "Goa",
    region: "Konkan Coast",
    aliases: ["north goa", "south goa", "calangute", "candolim", "baga", "anjuna", "panaji", "panjim", "morjim", "arambol", "colva", "benaulim", "vagator"],
    summary:
      "Golden coastline resorts in North Goa and peaceful palm-fringed retreats across South Goa.",
    overview:
      "India's premier coastal destination seamlessly balances vibrant beach towns in North Goa with serene, heritage-rich enclaves in South Goa and Panaji's Latin Quarter. Whether you want boutique villas near Anjuna and Morjim or tranquil beachfront properties in Benaulim and Colva, Goa offers stays for every pace of travel.",
    bestTimeToVisit: "November to March for dry, sunny beach weather; June to September for lush monsoon greenery.",
    idealFor: ["Beach Vacations", "Luxury Resorts", "Remote Work", "Friends & Group Trips"],
    popularAreas: ["Calangute & Candolim", "Anjuna & Vagator", "Morjim & Ashwem", "Panaji", "Benaulim & Colva"],
    gettingThere:
      "Served by two international airports: Manohar International Airport (Mopa) in North Goa and Dabolim Airport in Central/South Goa, plus Konkan Railway stations.",
    highlights: [
      "Sun-soaked beaches stretching from Arambol in the north to Palolem in the south",
      "Portuguese-era churches in Old Goa and colorful lanes in Fontainhas",
      "Spice plantations, coastal forts like Chapora and Aguada, and estuary sunsets",
    ],
    nearbySlugs: ["mumbai", "coorg", "bengaluru", "kochi"],
  },
  {
    slug: "rishikesh",
    name: "Rishikesh",
    state: "Uttarakhand",
    region: "Garhwal Foothills",
    aliases: ["tapovan", "shivpuri", "laxman jhula", "ram jhula"],
    summary:
      "Himalayan foothills hub along the Ganges known for wellness retreats, riverside camps, and white-water rafting.",
    overview:
      "Where the emerald Ganges leaves the Garhwal mountains, Rishikesh brings together tranquil wellness resorts in Tapovan, riverside stays near Laxman Jhula, and outdoor adventure basecamps at Shivpuri. It is equally beloved by yoga practitioners, weekend road-trippers from Delhi NCR, and adventure groups.",
    bestTimeToVisit: "February to May and September to November for rafting, trekking, and outdoor sightseeing.",
    idealFor: ["River Rafting & Adventure", "Wellness & Yoga", "Weekend Trips", "Solo Travel"],
    popularAreas: ["Tapovan", "Laxman Jhula", "Shivpuri", "Ram Jhula", "Swarg Ashram"],
    gettingThere:
      "Closest airport is Jolly Grant Airport (Dehradun, ~20 km away), with direct rail links to Haridwar & Yog Nagari Rishikesh station and road access via NH-34.",
    highlights: [
      "White-water rafting expeditions from Shivpuri and Marine Drive along the Ganga",
      "Evening Ganga Aarti along Parmarth Niketan and Triveni Ghat",
      "Riverside cafes, forest trails, and Himalayan foothills panoramas",
    ],
    nearbySlugs: ["mussoorie", "nainital", "new-delhi", "shimla"],
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    region: "Golden Triangle",
    aliases: ["pink city", "amer", "c-scheme", "bani park"],
    summary:
      "Royal heritage havelis, hilltop forts, and vibrant bazaars across Rajasthan's Pink City.",
    overview:
      "Jaipur anchors India's classic Golden Triangle circuit with rose-tinted palaces, grand courtyard hotels, and craft-filled walled city streets. Visitors choose between restored heritage properties near Bani Park and C-Scheme or serene luxury resorts set beneath the Aravalli hills near Amer.",
    bestTimeToVisit: "October to March when desert days are crisp and pleasant for fort exploration.",
    idealFor: ["Heritage & Culture", "Luxury Palace Stays", "Family Vacations", "Weekend Escapes"],
    popularAreas: ["Bani Park", "C-Scheme", "Old City", "Amer Road", "Malviya Nagar"],
    gettingThere:
      "Direct domestic and international flights to Jaipur International Airport, high-speed Vande Bharat/Shatabdi trains, and seamless expressway connectivity from Delhi.",
    highlights: [
      "Morning views over Amber Fort, Nahargarh Ridge, and Jal Mahal",
      "UNESCO-listed Jantar Mantar, City Palace, and Hawa Mahal facade",
      "Textile, gem, and blue-pottery shopping across Johari and Bapu Bazaars",
    ],
    nearbySlugs: ["udaipur", "agra", "new-delhi", "gwalior"],
  },
  {
    slug: "udaipur",
    name: "Udaipur",
    state: "Rajasthan",
    region: "Mewar Hills",
    aliases: ["lake pichola", "fateh sagar", "city of lakes"],
    summary:
      "Lakeside palace hotels, Aravalli sunset viewpoints, and romantic Rajasthani architecture in the City of Lakes.",
    overview:
      "Set around shimmering lakes ringed by the Aravalli Range, Udaipur is one of India's most atmospheric destinations for heritage hospitality. Boutique havelis along Lake Pichola and resort retreats overlooking Fateh Sagar provide an unforgettable backdrop for slow travel and celebrations.",
    bestTimeToVisit: "September to March for lakeside boat rides, mild winter afternoons, and cultural festivals.",
    idealFor: ["Romantic Escapes", "Heritage Luxury", "Architecture Lovers", "Cultural Travel"],
    popularAreas: ["Lake Pichola Waterfront", "Fateh Sagar", "Old City", "Ambamata"],
    gettingThere:
      "Connected via Maharana Pratap Airport (Dabok, ~22 km away), Udaipur City Railway Station, and NH-48 corridor.",
    highlights: [
      "Sunset boat rides past Jag Mandir and Lake Palace on Lake Pichola",
      "Expansive City Palace museums and Monsoon Palace ridge panoramas",
      "Courtyard rooftop dining overlooking illuminated ghats",
    ],
    nearbySlugs: ["jaipur", "new-delhi", "mumbai", "gwalior"],
  },
  {
    slug: "srinagar",
    name: "Srinagar",
    state: "Jammu & Kashmir",
    region: "Kashmir Valley",
    aliases: ["dal lake", "lal chowk", "dalgate", "nishat", "shalimar", "rajbagh"],
    summary:
      "Iconic houseboats, Mughal lakeside gardens, and mountain-framed hotels in the heart of Kashmir Valley.",
    overview:
      "Cradled around Dal Lake and Nigeen Lake at 1,585 meters, Srinagar captivates visitors with cedar-carved houseboats, blooming tulip and Mughal gardens, and warm Kashmiri hospitality. It also serves as the natural gateway for day and multi-day circuits to Gulmarg, Pahalgam, and Sonamarg.",
    bestTimeToVisit: "April to October for Mughal gardens and alpine meadows; December to February for snow scenery.",
    idealFor: ["Lake & Mountain Stays", "Family Vacations", "Cultural Circuits", "Photography"],
    popularAreas: ["Dal Lake Boulevard", "Nigeen Lake", "Rajbagh", "Dalgate", "Nishat"],
    gettingThere:
      "Served by Sheikh ul-Alam International Airport (Srinagar, ~12 km from city center) with year-round flights from Delhi and Mumbai.",
    highlights: [
      "Morning Shikara cruises past floating vegetable markets and lotus gardens",
      "Terraced Chinar groves at Shalimar Bagh and Nishat Bagh",
      "Basecamp access to Gulmarg meadows and Pahalgam pine valleys",
    ],
    nearbySlugs: ["leh", "manali", "shimla", "dharamshala"],
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    region: "Deccan Plateau",
    aliases: ["bangalore", "whitefield", "koramangala", "indiranagar", "electronic city", "mg road"],
    summary:
      "Modern business hotels, leafy boutique neighborhoods, and easy access to southern hill getaways in Karnataka's capital.",
    overview:
      "Known as India's Garden City and tech capital, Bengaluru offers tree-lined boulevards, acclaimed craft dining, and reliable business and leisure accommodation across Indiranagar, Koramangala, MG Road, and Whitefield. It also pairs effortlessly with weekend trips to Coorg, Mysuru, and Ooty.",
    bestTimeToVisit: "Year-round mild plateau climate, especially pleasant from September to February.",
    idealFor: ["Business Travel", "Food & Nightlife", "Tech Stays", "Southern Circuit Hub"],
    popularAreas: ["Indiranagar", "Koramangala", "MG Road & Ulsoor", "Whitefield", "Electronic City"],
    gettingThere:
      "Kempegowda International Airport connects major global and Indian hubs alongside KSR Bengaluru and Yesvantpur rail terminals.",
    highlights: [
      "Morning walks beneath rain trees in Cubbon Park and Lalbagh Botanical Garden",
      "Specialty coffee roasters, breweries, and global kitchens in Indiranagar",
      "Quick highway access to Nandi Hills, Mysuru, and Coorg coffee estates",
    ],
    nearbySlugs: ["coorg", "ooty", "mumbai", "kochi"],
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    region: "Arabian Sea Coast",
    aliases: ["navi mumbai", "bandra", "andheri", "colaba", "juhu", "powai", "bkc"],
    summary:
      "Sea-facing luxury hotels, Bandra boutique addresses, and bustling transit stays across India's financial capital.",
    overview:
      "Stretching along the Arabian Sea from historic Colaba and Marine Drive to creative Bandra and modern BKC, Mumbai delivers diverse hospitality for business travelers, transit stays, and city explorers alike.",
    bestTimeToVisit: "November to March for pleasant sea breezes and dry coastal evenings.",
    idealFor: ["Business & Events", "Art & Heritage", "City Breaks", "Dining & Shopping"],
    popularAreas: ["Colaba & Fort", "Bandra & Khar", "Juhu", "Bandra Kurla Complex (BKC)", "Andheri & Powai"],
    gettingThere:
      "Connected globally via Chhatrapati Shivaji Maharaj International Airport (BOM) and major Western and Central Railway termini.",
    highlights: [
      "Victorian Gothic and Art Deco promenades around Marine Drive and Gateway of India",
      "Boutique cafes, galleries, and coastal promenades across Bandra West",
      "Short ferry and hill trips to Elephanta Caves, Alibaug, and Lonavala",
    ],
    nearbySlugs: ["goa", "udaipur", "bengaluru", "new-delhi"],
  },
  {
    slug: "new-delhi",
    name: "New Delhi",
    state: "Delhi",
    region: "National Capital Region",
    aliases: ["delhi", "aerocity", "connaught place", "karol bagh", "south delhi", "mahipalpur"],
    summary:
      "Central business stays, boutique neighborhoods, and airport hotels anchoring northern India's Golden Triangle.",
    overview:
      "India's vibrant capital weaves centuries-old Mughal monuments and Lutyens' avenues into cosmopolitan neighborhoods from Connaught Place and South Delhi to modern Aerocity. It is the starting gateway for itineraries covering Agra, Jaipur, Rishikesh, and Himachal Pradesh.",
    bestTimeToVisit: "October to March for crisp sunny afternoons ideal for monument and street-food walks.",
    idealFor: ["Heritage Sightseeing", "Business & Transit", "Shopping & Cuisine", "North India Gateway"],
    popularAreas: ["Aerocity", "Connaught Place", "South Delhi", "Karol Bagh", "Paharganj"],
    gettingThere:
      "Indira Gandhi International Airport (DEL), extensive Delhi Metro network, and New Delhi/Hazrat Nizamuddin rail hubs.",
    highlights: [
      "UNESCO landmarks including Humayun's Tomb, Qutub Minar, and Red Fort",
      "Craft bazaars at Dilli Haat, Khan Market, and Old Delhi lanes",
      "Fast train and expressway links to Agra and Jaipur",
    ],
    nearbySlugs: ["agra", "jaipur", "rishikesh", "shimla"],
  },
  {
    slug: "gwalior",
    name: "Gwalior",
    state: "Madhya Pradesh",
    region: "Central India",
    aliases: ["city centre", "lashkar", "morar", "thatipur"],
    summary:
      "Monumental hilltop fortress views, royal Scindia heritage stays, and warm hospitality in northern Madhya Pradesh.",
    overview:
      "Crowned by the sprawling sandstone citadel of Gwalior Fort overlooking the city plains, Gwalior merges classical musical heritage, intricate palace architecture, and comfortable modern stays convenient for Agra-Orchha heritage travelers.",
    bestTimeToVisit: "October to March for comfortable daylight sightseeing across hilltop fort complexes.",
    idealFor: ["Heritage & History", "Cultural Trips", "Weekend Drives", "Central India Circuit"],
    popularAreas: ["City Centre", "Lashkar", "Morar", "Race Course Road"],
    gettingThere:
      "Connected via Rajmata Vijaya Raje Scindia Airport (GWL) and Gwalior Junction on the major Delhi-Agra-Bhopal main railway line.",
    highlights: [
      "Panoramic ramparts, Gujari Mahal Museum, and Teli ka Mandir inside Gwalior Fort",
      "Jai Vilas Palace Museum showcasing historic royal collections",
      "Musical heritage honoring Tansen and evening light-and-sound performances",
    ],
    nearbySlugs: ["agra", "jaipur", "new-delhi", "udaipur"],
  },
  {
    slug: "mussoorie",
    name: "Mussoorie",
    state: "Uttarakhand",
    region: "Garhwal Himalayas",
    aliases: ["landour", "mall road mussoorie", "kempty", "queen of hills"],
    summary:
      "Misty Himalayan ridge hotels, quiet Landour cottages, and panoramic Doon Valley sunsets in Uttarakhand.",
    overview:
      "Overlooking the Doon Valley from wooded ridges, Mussoorie and neighboring Landour offer classic hillside stays, cloud-kissed walking lanes, and brisk drives up from Dehradun.",
    bestTimeToVisit: "March to June and September to November; winter offers crisp ridge views.",
    idealFor: ["Weekend Hill Escapes", "Family Holidays", "Quiet Retreats"],
    popularAreas: ["Landour", "Library Bazaar", "Picture Palace", "Kempty Road"],
    gettingThere:
      "Approx. 35 km uphill from Dehradun railway station and 60 km from Jolly Grant Airport.",
    highlights: [
      "Quiet bakery lanes and deodar paths in upper Landour & Lal Tibba",
      "Sunset strolls along Camel's Back Road overlooking Doon Valley",
      "Day excursions to Cloud's End and Dhanaulti forests",
    ],
    nearbySlugs: ["rishikesh", "nainital", "shimla", "new-delhi"],
  },
  {
    slug: "nainital",
    name: "Nainital",
    state: "Uttarakhand",
    region: "Kumaon Hills",
    aliases: ["bhimtal", "naukuchiatal", "sattal", "mallital"],
    summary:
      "Emerald lakefront resorts and peaceful Kumaon hillside stays around Naini Lake and Bhimtal.",
    overview:
      "Built around emerald Naini Lake and surrounded by quiet sister lakes like Bhimtal and Sattal, Nainital is Kumaon's signature mountain escape for boating, pine walks, and panoramic ridge views.",
    bestTimeToVisit: "March to June and October to December for clear mountain skies and boating weather.",
    idealFor: ["Lakefront Retreats", "Family Trips", "Road Trips from Delhi NCR"],
    popularAreas: ["Mallital & The Mall", "Tallital", "Bhimtal", "Naukuchiatal"],
    gettingThere:
      "Connected via Kathgodam Railway Station (~34 km downhill) and Pantnagar Airport (~65 km).",
    highlights: [
      "Rowboat rides on Naini Lake and cable car views to Snow View Point",
      "Quiet lakeside stays around Bhimtal, Sattal, and Pangot bird sanctuaries",
      "Himalayan peaks visible along Naina Peak and Kilbury ridges",
    ],
    nearbySlugs: ["mussoorie", "rishikesh", "new-delhi", "shimla"],
  },
  {
    slug: "dharamshala",
    name: "Dharamshala",
    state: "Himachal Pradesh",
    region: "Kangra Valley",
    aliases: ["mcleod ganj", "mcleodganj", "bhagsu", "dharamkot", "kangra"],
    summary:
      "Dhauladhar mountain views, Tibetan monasteries, and relaxed hillside stays across McLeod Ganj and Dharamkot.",
    overview:
      "Towered over by snow-dusted Dhauladhar granite walls, Dharamshala and upper McLeod Ganj combine peaceful cedar neighborhoods with vibrant monasteries, waterfall trails, and mountain-view cafes.",
    bestTimeToVisit: "March to June and September to November for clear Dhauladhar treks and cool valley air.",
    idealFor: ["Mountain Culture", "Trekking & Cafes", "Mindful Retreats"],
    popularAreas: ["McLeod Ganj", "Dharamkot", "Bhagsunag", "Naddi"],
    gettingThere:
      "Gaggal (Kangra) Airport sits ~15 km away alongside overnight buses from Delhi and Chandigarh.",
    highlights: [
      "Morning serenity at Tsuglagkhang Complex and Namgyal Monastery",
      "Half-day and overnight hikes toward Triund ridge",
      "Sunsets over the Kangra Valley plains from Naddi viewpoint",
    ],
    nearbySlugs: ["manali", "shimla", "srinagar", "leh"],
  },
  {
    slug: "coorg",
    name: "Coorg",
    state: "Karnataka",
    region: "Western Ghats",
    aliases: ["kodagu", "madikeri", "kushalnagar", "virajpet"],
    summary:
      "Misty coffee plantation villas and rainforest resorts nestled across Karnataka's Kodagu highlands.",
    overview:
      "Often called the Scotland of India, Coorg (Kodagu) wraps rolling hills in shade-grown coffee estates, spice groves, and misty valleys — offering serene homestays and plantation resorts a scenic drive from Bengaluru and Mysuru.",
    bestTimeToVisit: "October to March for cool estate walks; June to September for atmospheric monsoon mist.",
    idealFor: ["Nature & Coffee Estates", "Couples", "Weekend Drives from Bengaluru"],
    popularAreas: ["Madikeri", "Kushalnagar", "Virajpet", "Pollibetta"],
    gettingThere:
      "Closest airports are Kannur (~90 km), Mysuru (~120 km), and Bengaluru (~265 km via highway).",
    highlights: [
      "Guided coffee and pepper plantation walks directly from hillside stays",
      "Raja's Seat sunsets and misty cascades at Abbey Falls",
      "Golden Temple monastery at Bylakuppe near Kushalnagar",
    ],
    nearbySlugs: ["bengaluru", "ooty", "munnar", "kochi"],
  },
  {
    slug: "agra",
    name: "Agra",
    state: "Uttar Pradesh",
    region: "Golden Triangle",
    aliases: ["tajganj", "fatehabad road"],
    summary:
      "Mughal architectural heritage and comfortable gateway hotels minutes from the Taj Mahal and Agra Fort.",
    overview:
      "Home to the UNESCO-listed Taj Mahal, Agra Fort, and nearby Fatehpur Sikri, Agra anchors northern India's Golden Triangle with hospitality choices spanning luxury view properties along Fatehabad Road and practical city stays near Tajganj.",
    bestTimeToVisit: "October to March for cool sunrise views over the Yamuna riverfront.",
    idealFor: ["Heritage Wonder", "Golden Triangle", "Weekend Trips"],
    popularAreas: ["Tajganj", "Fatehabad Road", "Sadar Bazaar"],
    gettingThere:
      "Fast Gatimaan & Vande Bharat rail connections and Yamuna Expressway access (~3.5 hrs from Delhi).",
    highlights: [
      "Sunrise entry at the Taj Mahal and evening views from Mehtab Bagh",
      "Red sandstone courtyards of Agra Fort and Akbar's Tomb at Sikandra",
      "Half-day excursion to historic Fatehpur Sikri",
    ],
    nearbySlugs: ["new-delhi", "jaipur", "gwalior", "varanasi"],
  },
];

export function toCitySlug(cityName: string): string {
  return cityName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeCityToken(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function resolveCuratedGuide(slugOrCity: string): DestinationGuide | undefined {
  const normalizedSlug = toCitySlug(slugOrCity);
  const normalizedText = normalizeCityToken(slugOrCity);

  return CURATED_DESTINATIONS.find(
    (dest) =>
      dest.slug === normalizedSlug ||
      normalizeCityToken(dest.name) === normalizedText ||
      dest.aliases?.some(
        (alias) => toCitySlug(alias) === normalizedSlug || normalizeCityToken(alias) === normalizedText,
      ),
  );
}

function matchesDestinationHotel(hotel: HomeHotelSummary, guide?: DestinationGuide, citySlug?: string): boolean {
  const cityToken = normalizeCityToken(hotel.city || "");
  const formattedAddress =
    typeof hotel.address === "string"
      ? normalizeCityToken(hotel.address)
      : normalizeCityToken(
          [
            hotel.address?.city,
            hotel.address?.areaName,
            hotel.address?.district,
            hotel.address?.state,
            hotel.address?.formattedAddress,
          ]
            .filter(Boolean)
            .join(" "),
        );

  if (guide) {
    const terms = [guide.name, ...(guide.aliases || [])].map(normalizeCityToken);
    return terms.some((term) => cityToken.includes(term) || formattedAddress.includes(term));
  }

  if (!citySlug) return false;
  return toCitySlug(hotel.city || "") === citySlug;
}

function matchesDestinationTour(tour: TourCompanyItem, guide?: DestinationGuide, citySlug?: string): boolean {
  const rawCity = tour.city || tour.location?.city || "";
  const cityToken = normalizeCityToken(rawCity);
  if (!cityToken) return false;

  if (guide) {
    const terms = [guide.name, ...(guide.aliases || [])].map(normalizeCityToken);
    return terms.some((term) => cityToken.includes(term));
  }

  if (!citySlug) return false;
  return toCitySlug(rawCity) === citySlug;
}

export interface DestinationPageData {
  slug: string;
  name: string;
  state?: string;
  region?: string;
  guide: DestinationGuide | null;
  hotels: HomeHotelSummary[];
  tours: TourCompanyItem[];
  backendReachable: boolean;
  nearbyDestinations: Array<{ slug: string; name: string; state: string }>;
  isIndexable: boolean;
}

/**
 * Resolves full server data for `/destinations/[city]` strictly from real backend hotels/tours
 * plus curated authentic destination information. Returns null if the slug represents neither
 * a curated destination nor any verified hotel/tour city in the database.
 */
export const getDestinationPageData = cache(
  async (rawSlug: string): Promise<DestinationPageData | null> => {
    const cleanSlug = toCitySlug(decodeURIComponent(rawSlug || ""));
    if (!cleanSlug) return null;

    const curated = resolveCuratedGuide(cleanSlug) ?? null;

    const [homeHotelsRes, tourCompaniesRes] = await Promise.all([
      getHomeHotelsServer(),
      getTourCompaniesServer({ limit: 200 }),
    ]);

    const backendReachable = Boolean(homeHotelsRes.reachable || tourCompaniesRes.reachable);

    const matchingHotels = homeHotelsRes.data.filter((h) =>
      matchesDestinationHotel(h, curated ?? undefined, cleanSlug),
    );
    const matchingTours = tourCompaniesRes.data.filter((t) =>
      matchesDestinationTour(t, curated ?? undefined, cleanSlug),
    );

    if (!curated && matchingHotels.length === 0 && matchingTours.length === 0) {
      return null;
    }

    const displayName =
      curated?.name ||
      matchingHotels[0]?.city ||
      matchingTours[0]?.city ||
      cleanSlug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");

    const nearbySlugs = curated?.nearbySlugs || ["goa", "shimla", "manali", "jaipur"];
    const nearbyDestinations = nearbySlugs
      .map((slug) => CURATED_DESTINATIONS.find((d) => d.slug === slug))
      .filter((d): d is DestinationGuide => Boolean(d))
      .filter((d) => d.slug !== (curated?.slug || cleanSlug))
      .slice(0, 4)
      .map((d) => ({ slug: d.slug, name: d.name, state: d.state }));

    const hasLiveListings = matchingHotels.length > 0 || matchingTours.length > 0;
    const isIndexable = Boolean(curated) && (hasLiveListings || !backendReachable)
      ? true
      : hasLiveListings;

    return {
      slug: curated?.slug || cleanSlug,
      name: displayName,
      state:
        curated?.state ||
        (typeof matchingHotels[0]?.address === "object" ? matchingHotels[0]?.address?.state : undefined) ||
        matchingTours[0]?.location?.state,
      region: curated?.region,
      guide: curated,
      hotels: matchingHotels,
      tours: matchingTours,
      backendReachable,
      nearbyDestinations,
      isIndexable,
    };
  },
);

/**
 * Returns unique active destination slugs derived from real verified backend hotels/tours
 * plus curated destination hubs for internal linking and sitemap generation.
 */
export const getAllActiveDestinationSummaries = cache(async () => {
  const [homeHotelsRes, tourCompaniesRes] = await Promise.all([
    getHomeHotelsServer(),
    getTourCompaniesServer({ limit: 200 }),
  ]);

  const map = new Map<
    string,
    { slug: string; name: string; state?: string; hotelCount: number; tourCount: number; summary?: string }
  >();

  for (const dest of CURATED_DESTINATIONS) {
    map.set(dest.slug, {
      slug: dest.slug,
      name: dest.name,
      state: dest.state,
      hotelCount: 0,
      tourCount: 0,
      summary: dest.summary,
    });
  }

  for (const hotel of homeHotelsRes.data) {
    const matchedCurated = resolveCuratedGuide(hotel.city || "");
    const slug = matchedCurated?.slug || toCitySlug(hotel.city || "");
    if (!slug) continue;
    const existing = map.get(slug);
    if (existing) {
      existing.hotelCount += 1;
    } else if (hotel.city) {
      map.set(slug, {
        slug,
        name: hotel.city.trim(),
        state: typeof hotel.address === "object" ? hotel.address?.state : undefined,
        hotelCount: 1,
        tourCount: 0,
      });
    }
  }

  for (const tour of tourCompaniesRes.data) {
    const rawCity = tour.city || tour.location?.city || "";
    const matchedCurated = resolveCuratedGuide(rawCity);
    const slug = matchedCurated?.slug || toCitySlug(rawCity);
    if (!slug) continue;
    const existing = map.get(slug);
    if (existing) {
      existing.tourCount += 1;
    } else if (rawCity) {
      map.set(slug, {
        slug,
        name: rawCity.trim(),
        state: tour.location?.state,
        hotelCount: 0,
        tourCount: 1,
      });
    }
  }

  return Array.from(map.values()).sort(
    (a, b) => b.hotelCount + b.tourCount - (a.hotelCount + a.tourCount),
  );
});
