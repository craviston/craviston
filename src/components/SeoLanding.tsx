import { LOGO_DARK } from "@/lib/brand-assets";
import { SWIGGY_URL, ZOMATO_URL } from "@/lib/site";

export type SeoLandingProps = {
  area: string;
  heading: string;
  intro: string;
  nearby: string;
};

const BESTSELLERS = [
  {
    name: "KitKat Crunch Loaded Waffle",
    price: 149,
    image: "/images/KitKat Crunch Loaded Waffle.png",
    alt: "KitKat Crunch Loaded Waffle sandwich with chocolate filling",
    text: "Warm waffle sandwich loaded with crunchy KitKat pieces and chocolate filling.",
  },
  {
    name: "Triple Chocolate Overload Waffle",
    price: 129,
    image: "/images/Triple Chocolate Overload Waffle New.png",
    alt: "Triple Chocolate Overload Waffle sandwich with dark milk and white chocolate",
    text: "Rich chocolate waffle layered with silky dark, milk and white chocolate fillings.",
  },
  {
    name: "White Chocolate Bliss Waffle",
    price: 139,
    image: "/images/White Chocolate Bliss Waffle.png",
    alt: "White Chocolate Bliss Waffle sandwich with colourful sprinkles",
    text: "Golden waffle sandwich filled with creamy white chocolate and colourful sprinkles.",
  },
];

const MENU = [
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

const AREA_LINKS = [
  { label: "Waffles in Nilje", href: "/waffles-in-nilje" },
  { label: "Waffles in Palava City", href: "/waffles-in-palava-city" },
  { label: "Waffles in Dombivli", href: "/waffles-in-dombivli" },
];

export default function SeoLanding({ area, heading, intro, nearby }: SeoLandingProps) {
  const faqs = [
    {
      q: `Where can I order waffles in ${area}?`,
      a: `Craviston is a pure veg cloud kitchen in Nilje, Palava City, Dombivli East. You can order loaded waffle sandwiches on Zomato and Swiggy, subject to the delivery area shown in the app for your address.`,
    },
    {
      q: "What are Craviston timings?",
      a: "Craviston is open every day from 10am to 12am. App availability can vary, so please check the listing before ordering late at night.",
    },
    {
      q: "What is the price of Craviston waffles?",
      a: "Loaded waffle sandwiches are priced from ₹119 to ₹149 on this site. Prices, taxes and delivery charges on Zomato and Swiggy can differ, so confirm the final bill in the app.",
    },
    {
      q: "Which waffle should I try first?",
      a: "KitKat Crunch, Triple Chocolate Overload and White Chocolate Bliss are marked as bestsellers. KitKat is the crunchy pick, Triple Chocolate is for chocolate lovers, and White Chocolate is the sweet family favourite.",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#1d0f06] text-[#fff3e2]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(255,122,26,0.28), transparent 55%), radial-gradient(ellipse at bottom left, rgba(255,179,71,0.16), transparent 55%), linear-gradient(180deg, #241105, #1d0f06 45%, #160a03)",
        }}
      />
      <header className="relative z-10 mx-auto max-w-6xl px-4 pt-4 sm:px-6">
        <div className="glass flex flex-wrap items-center justify-between gap-3 rounded-full px-4 py-2">
          <a href="/" aria-label="Craviston home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_DARK} alt="Craviston" className="h-10 w-auto sm:h-11" />
          </a>
          <nav className="flex flex-wrap gap-1 text-sm font-extrabold">
            <a href="/" className="rounded-full px-3 py-2 hover:bg-white/10">Home</a>
            {AREA_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="rounded-full px-3 py-2 hover:bg-white/10">
                {link.label.replace("Waffles in ", "")}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <section className="pt-12">
          <p className="text-sm font-black uppercase tracking-widest text-[#ffb347]">
            Craviston, Nilje, Palava City, Dombivli East 421204
          </p>
          <h1 className="font-display mt-3 text-6xl leading-[0.95] sm:text-7xl">{heading}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#d8bfa4]">{intro}</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-[#d8bfa4]">{nearby}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={ZOMATO_URL} target="_blank" rel="noopener noreferrer" className="glow rounded-full bg-[#e23744] px-7 py-3.5 font-black text-white transition hover:scale-[1.03]">
              Order on Zomato
            </a>
            <a href={SWIGGY_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#fc8019] px-7 py-3.5 font-black text-white transition hover:scale-[1.03]">
              Order on Swiggy
            </a>
            <a href="/" className="rounded-full border border-[rgba(255,179,71,0.28)] bg-white/5 px-7 py-3.5 font-black transition hover:bg-white/10">
              See full website
            </a>
          </div>
          <div className="mt-7 flex flex-wrap gap-2 text-sm font-extrabold">
            {["Pure veg", "Made to order", "Open 10am to 12am", "From ₹119"].map((chip) => (
              <span key={chip} className="rounded-full bg-white/[0.08] px-3.5 py-1.5 ring-1 ring-white/10">{chip}</span>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-4xl sm:text-5xl">Bestseller waffles near {area}</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-3">
            {BESTSELLERS.map((item) => (
              <article key={item.name} className="glass overflow-hidden rounded-[18px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={`${item.alt}, made fresh for ${area} orders`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <h3 className="text-lg font-black">{item.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#d8bfa4]">{item.text}</p>
                  <p className="mt-3 font-black text-[#ffb347]">₹{item.price}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="glass mt-16 rounded-[18px] p-6 sm:p-8">
          <h2 className="font-display text-4xl">Full waffle menu and prices</h2>
          <p className="mt-2 max-w-2xl text-[#d8bfa4]">
            Nine loaded waffle sandwiches from ₹119 to ₹149. Red Velvet Bliss is listed on this
            site and may not appear on the delivery apps right now, so please check availability
            in the app.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {MENU.map(([name, price]) => (
              <li key={name} className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-4 py-3 font-bold">
                <span>{name}</span>
                <span className="font-black text-[#ffb347]">₹{price}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className="font-display text-4xl sm:text-5xl">Questions about waffles in {area}</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {faqs.map((faq) => (
              <article key={faq.q} className="glass rounded-[18px] p-6">
                <h3 className="text-lg font-black">{faq.q}</h3>
                <p className="mt-2 leading-relaxed text-[#d8bfa4]">{faq.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="glass mt-16 rounded-[18px] p-6 sm:p-8">
          <h2 className="font-display text-4xl">Order Craviston today</h2>
          <p className="mt-2 max-w-2xl text-[#d8bfa4]">
            Open every day from 10am to 12am for {area} and nearby Dombivli East areas through
            Zomato and Swiggy. For bulk and birthday enquiries, use the enquiry builder on the
            home page.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={ZOMATO_URL} target="_blank" rel="noopener noreferrer" className="glow rounded-full bg-[#e23744] px-7 py-3.5 font-black text-white">Order on Zomato</a>
            <a href={SWIGGY_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#fc8019] px-7 py-3.5 font-black text-white">Order on Swiggy</a>
          </div>
          <nav className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-extrabold">
            <a href="/" className="text-[#ffb347] hover:underline">Craviston home</a>
            {AREA_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-[#ffb347] hover:underline">{link.label}</a>
            ))}
          </nav>
        </section>
      </main>
    </div>
  );
}
