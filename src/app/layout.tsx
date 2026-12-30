import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://craviston.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Craviston | Waffle Sandwiches in Palava City, Nilje, Dombivli East",
  description:
    "Loaded waffle sandwiches from Rs 119, made fresh in Palava City and Nilje, Dombivli East. Pure veg cloud kitchen open 10am to 12am. Order on Zomato and Swiggy.",
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Craviston",
    title: "Craviston | Waffle Sandwiches in Palava City, Nilje, Dombivli East",
    description:
      "Loaded waffle sandwiches from Rs 119, made fresh in Palava City. Order on Zomato and Swiggy.",
    images: [
      {
        url: "/favicon.svg",
        width: 512,
        height: 512,
        alt: "Craviston",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Craviston | Waffle Sandwiches in Palava City, Nilje, Dombivli East",
    description:
      "Loaded waffle sandwiches from Rs 119, made fresh in Palava City. Order on Zomato and Swiggy.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Nunito:wght@400;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="overflow-x-hidden bg-[#160b06] font-body text-[#f8e9d4] antialiased">
        {children}
      </body>
    </html>
  );
}
