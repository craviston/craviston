import type { Metadata } from "next";
import SeoLanding from "@/components/SeoLanding";

export const metadata: Metadata = {
  title: "Waffles in Palava City, Nilje | Craviston",
  description: "Loaded waffle sandwiches in Palava City from \u20b9119 by Craviston, Nilje, Dombivli East. Pure veg, open 10am to 12am. Order on Zomato and Swiggy.",
  alternates: { canonical: "https://craviston.in/waffles-in-palava-city" },
  openGraph: {
    type: "website",
    url: "https://craviston.in/waffles-in-palava-city",
    siteName: "Craviston",
    title: "Waffles in Palava City, Nilje | Craviston",
    description: "Loaded waffle sandwiches in Palava City from \u20b9119 by Craviston, Nilje, Dombivli East. Pure veg, open 10am to 12am. Order on Zomato and Swiggy.",
    images: [{ url: "/images/KitKat%20Crunch%20Loaded%20Waffle.png", alt: "KitKat Crunch Loaded Waffle sandwich by Craviston for Palava City" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Waffles in Palava City, Nilje | Craviston",
    description: "Loaded waffle sandwiches in Palava City from \u20b9119 by Craviston, Nilje, Dombivli East. Pure veg, open 10am to 12am. Order on Zomato and Swiggy.",
    images: ["/images/KitKat%20Crunch%20Loaded%20Waffle.png"],
  },
};

export default function Page() {
  return (
    <SeoLanding
      area="Palava City"
      heading="Waffles in Palava City"
      intro="For a Palava City dessert run that does not need a trip to the mall, Craviston loaded waffle sandwiches start at \u20b9119 and are made fresh in Nilje, right next to Palava. Family treat, student price, open till 12am."
      nearby="Order from Palava City homes and nearby Nilje societies through Zomato and Swiggy, subject to the delivery area in the app. Evening dessert after dinner, weekend treats for kids, or a sweet break with friends, that is the moment we cook for."
    />
  );
}
