import type { Metadata } from "next";
import "./globals.css";
import rating from "@/lib/rating.json";

const SITE_URL = "https://craviston.in";
const OG_IMAGE = "/images/KitKat%20Crunch%20Loaded%20Waffle.png";
const TITLE = "Waffles in Nilje, Palava City | Craviston, Dombivli East";
const DESCRIPTION =
  "Loaded waffle sandwiches from \u20b9119 in Nilje and Palava City, Dombivli East 421204. Pure veg cloud kitchen, open 10am to 12am. Order Craviston on Zomato and Swiggy.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "waffles in Nilje",
    "waffles in Palava City",
    "waffle Dombivli",
    "waffle near me Dombivli East",
    "Craviston",
    "loaded waffle sandwich",
  ],
  alternates: { canonical: SITE_URL },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Craviston",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: "KitKat Crunch Loaded Waffle sandwich by Craviston in Nilje, Palava City" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const MENU_ITEMS = [
  ["KitKat Crunch Loaded Waffle", 149],
  ["Triple Chocolate Overload Waffle", 129],
  ["White Chocolate Bliss Waffle", 139],
  ["Dark Chocolate Loaded Waffle", 119],
  ["Honey Butter Delight Waffle", 119],
  ["Creamy Milk Chocolate Waffle", 129],
  ["Mango Delight Waffle", 139],
  ["Oreo Crunch Blast Waffle", 149],
  ["Red Velvet Bliss Waffle", 149],
] as const;

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Craviston",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.svg`,
  image: `${SITE_URL}${OG_IMAGE}`,
  telephone: "+918082476156",
  priceRange: "\u20b9119-\u20b9149",
  servesCuisine: ["Waffles", "Desserts"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nilje, Palava City, Dombivli East",
    addressRegion: "Maharashtra",
    postalCode: "421204",
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "10:00",
    closes: "24:00",
  },
  sameAs: [
    "https://www.instagram.com/craviston/",
    "https://www.facebook.com/people/Craviston/61590774712152/",
    "https://www.zomato.com/mumbai/craviston-gokuldham/order",
    "https://www.swiggy.com/city/mumbai/craviston-palava-city-rest1395661",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: rating.rating,
    reviewCount: rating.count,
  },
  hasMenu: {
    "@type": "Menu",
    hasMenuSection: {
      "@type": "MenuSection",
      name: "Loaded Waffle Sandwiches",
      hasMenuItem: MENU_ITEMS.map(([name, price]) => ({
        "@type": "MenuItem",
        name,
        offers: { "@type": "Offer", price, priceCurrency: "INR" },
      })),
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Nunito:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
      </head>
      <body className="overflow-x-hidden bg-[#160b06] font-body text-[#f8e9d4] antialiased">
        {children}
      </body>
    </html>
  );
}
