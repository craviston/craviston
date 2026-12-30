import type { Metadata } from "next";
import SeoLanding from "@/components/SeoLanding";

export const metadata: Metadata = {
  title: "Waffles in Dombivli East | Craviston Nilje Palava",
  description: "Craviston waffles in Dombivli East, made in Nilje, Palava City. Loaded waffle sandwiches from \u20b9119, pure veg, open 10am to 12am on Zomato and Swiggy.",
  alternates: { canonical: "https://craviston.in/waffles-in-dombivli" },
  openGraph: {
    type: "website",
    url: "https://craviston.in/waffles-in-dombivli",
    siteName: "Craviston",
    title: "Waffles in Dombivli East | Craviston Nilje Palava",
    description: "Craviston waffles in Dombivli East, made in Nilje, Palava City. Loaded waffle sandwiches from \u20b9119, pure veg, open 10am to 12am on Zomato and Swiggy.",
    images: [{ url: "/images/KitKat%20Crunch%20Loaded%20Waffle.png", alt: "KitKat Crunch Loaded Waffle sandwich by Craviston for Dombivli" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Waffles in Dombivli East | Craviston Nilje Palava",
    description: "Craviston waffles in Dombivli East, made in Nilje, Palava City. Loaded waffle sandwiches from \u20b9119, pure veg, open 10am to 12am on Zomato and Swiggy.",
    images: ["/images/KitKat%20Crunch%20Loaded%20Waffle.png"],
  },
};

export default function Page() {
  return (
    <SeoLanding
      area="Dombivli"
      heading="Waffles in Dombivli East"
      intro="If you searched for waffles in Dombivli, Craviston is the neighbourhood option from Nilje, Palava City in Dombivli East. Nine loaded waffle sandwiches from \u20b9119 to \u20b9149, pure veg and made to order."
      nearby="We serve Dombivli East areas around Nilje and Palava City through Zomato and Swiggy. Delivery availability depends on your exact address in the app, so check the listing for your location before ordering."
    />
  );
}
