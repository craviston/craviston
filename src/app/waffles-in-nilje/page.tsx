import type { Metadata } from "next";
import SeoLanding from "@/components/SeoLanding";

export const metadata: Metadata = {
  title: "Waffles in Nilje, Palava City | Craviston",
  description: "Craviston loaded waffle sandwiches in Nilje from \u20b9119. Pure veg cloud kitchen in Palava City, Dombivli East, open 10am to 12am. Order on Zomato and Swiggy.",
  alternates: { canonical: "https://craviston.in/waffles-in-nilje" },
  openGraph: {
    type: "website",
    url: "https://craviston.in/waffles-in-nilje",
    siteName: "Craviston",
    title: "Waffles in Nilje, Palava City | Craviston",
    description: "Craviston loaded waffle sandwiches in Nilje from \u20b9119. Pure veg cloud kitchen in Palava City, Dombivli East, open 10am to 12am. Order on Zomato and Swiggy.",
    images: [{ url: "/images/KitKat%20Crunch%20Loaded%20Waffle.png", alt: "KitKat Crunch Loaded Waffle sandwich by Craviston for Nilje" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Waffles in Nilje, Palava City | Craviston",
    description: "Craviston loaded waffle sandwiches in Nilje from \u20b9119. Pure veg cloud kitchen in Palava City, Dombivli East, open 10am to 12am. Order on Zomato and Swiggy.",
    images: ["/images/KitKat%20Crunch%20Loaded%20Waffle.png"],
  },
};

export default function Page() {
  return (
    <SeoLanding
      area="Nilje"
      heading="Waffles in Nilje"
      intro="Searching for waffles in Nilje? Craviston makes loaded waffle sandwiches fresh in the Nilje and Palava City area, from \u20b9119. KitKat Crunch, Triple Chocolate and White Chocolate are the bestsellers our neighbours order most."
      nearby="We are a delivery only cloud kitchen near Gokuldham, Lodha Hevan, 421204, serving Nilje and nearby Palava City societies through Zomato and Swiggy. There is no dine in counter, every waffle is cooked when your order lands."
    />
  );
}
