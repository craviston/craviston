"use client";

import { useEffect, useMemo, useState } from "react";
import { LOGO_DARK } from "@/lib/brand-assets";
import rating from "@/lib/rating.json";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SWIGGY_URL,
  WHATSAPP_NUMBER,
  ZOMATO_URL,
} from "@/lib/site";

type View = "home" | "menu" | "why" | "reviews" | "order";

type Item = {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  tags: string[];
  bestseller?: boolean;
  siteOnly?: boolean;
};

const img = (index: number) => PlaceHolderImages[index].imageUrl;

const MENU: Item[] = [
  {
    id: 1,
    name: "KitKat Crunch Loaded Waffle",
    price: 149,
    description:
      "Warm waffle sandwich loaded with crunchy KitKat pieces and chocolate filling for the perfect bite.",
    image: img(3),
    tags: ["chocolate", "crunchy"],
    bestseller: true,
  },
  {
    id: 2,
    name: "Triple Chocolate Overload Waffle",
    price: 129,
    description:
      "Rich chocolate waffle layered with silky dark, milk and white chocolate fillings.",
    image: img(7),
    tags: ["chocolate"],
    bestseller: true,
  },
  {
    id: 3,
    name: "White Chocolate Bliss Waffle",
    price: 139,
    description:
      "Golden waffle sandwich filled with creamy white chocolate and topped with colourful sprinkles.",
    image: img(8),
    tags: ["chocolate", "classic"],
    bestseller: true,
  },
  {
    id: 4,
    name: "Dark Chocolate Loaded Waffle",
    price: 119,
    description:
      "Crispy waffle sandwich filled with rich dark chocolate and finished with a smooth chocolate drizzle.",
    image: img(1),
    tags: ["chocolate"],
  },
  {
    id: 5,
    name: "Honey Butter Delight Waffle",
    price: 119,
    description:
      "Warm waffle sandwich with a light honey drizzle for a simple and comforting sweetness.",
    image: img(2),
    tags: ["classic", "light"],
  },
  {
    id: 6,
    name: "Creamy Milk Chocolate Waffle",
    price: 129,
    description:
      "Soft waffle sandwich filled with smooth and creamy milk chocolate, balanced and satisfying.",
    image: img(0),
    tags: ["chocolate", "classic"],
  },
  {
    id: 7,
    name: "Mango Delight Waffle",
    price: 139,
    description:
      "Golden waffle filled with luscious mango cream and topped with white chocolate chips.",
    image: img(4),
    tags: ["fruity", "light"],
  },
  {
    id: 8,
    name: "Oreo Crunch Blast Waffle",
    price: 149,
    description:
      "Chocolate waffle sandwich packed with crushed Oreo and rich chocolate filling for a crunchy treat.",
    image: img(5),
    tags: ["chocolate", "crunchy"],
  },
  {
    id: 9,
    name: "Red Velvet Bliss Waffle",
    price: 149,
    description:
      "Rich red velvet waffle layered with smooth white chocolate cream and colourful sprinkles.",
    image: img(6),
    tags: ["classic"],
    siteOnly: true,
  },
];

const FILTERS = [
  { id: "all", label: "All waffles" },
  { id: "bestsellers", label: "Bestsellers" },
  { id: "chocolate", label: "Chocolate" },
  { id: "crunchy", label: "Crunchy" },
  { id: "fruity", label: "Fruity" },
  { id: "light-classic", label: "Light and classic" },
  { id: "under-130", label: "Under ₹130" },
];

const NAV: { id: View; label: string; short?: string }[] = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "why", label: "Why Craviston", short: "Why" },
  { id: "reviews", label: "Reviews" },
  { id: "order", label: "Order" },
];

function useOpenStatus() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) return { open: true, countdown: "", ready: false };

  const ist = new Date(
    now.getTime() + (330 + now.getTimezoneOffset()) * 60000
  );
  const seconds =
    ist.getHours() * 3600 + ist.getMinutes() * 60 + ist.getSeconds();
  const open = ist.getHours() >= 10;
  const remaining = open ? 86400 - seconds : 36000 - seconds;
  const pad = (n: number) => String(n).padStart(2, "0");
  const countdown = `${pad(Math.floor(remaining / 3600))}:${pad(
    Math.floor((remaining % 3600) / 60)
  )}:${pad(remaining % 60)}`;
  return { open, countdown, ready: true };
}

function OrderButtons({
  compact = false,
  glowZomato = false,
}: {
  compact?: boolean;
  glowZomato?: boolean;
}) {
  const size = compact
    ? "px-3 py-2 text-[13px] sm:px-4 sm:py-2.5 sm:text-sm"
    : "px-6 py-3.5 text-base";
  return (
    <>
      <a
        href={ZOMATO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`whitespace-nowrap rounded-full bg-[#e23744] font-black text-white transition hover:scale-[1.03] ${size} ${glowZomato ? "glow" : ""}`}
      >
        Order on Zomato
      </a>
      <a
        href={SWIGGY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`whitespace-nowrap rounded-full bg-[#fc8019] font-black text-white transition hover:scale-[1.03] ${size}`}
      >
        Order on Swiggy
      </a>
    </>
  );
}

function ItemCard({
  item,
  delay = 0,
  combo,
  onQty,
}: {
  item: Item;
  delay?: number;
  combo?: Record<number, number>;
  onQty?: (id: number, delta: number) => void;
}) {
  return (
    <article
      className="glass card-hover anim-rise overflow-hidden rounded-[18px]"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
        {item.bestseller && (
          <span className="absolute left-3 top-3 rounded-full bg-[#ff7a1a] px-3 py-1 text-xs font-black text-[#2a1400]">
            BESTSELLER
          </span>
        )}
        {item.siteOnly && (
          <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-black text-[#ffb347]">
            SITE ONLY · CHECK AVAILABILITY
          </span>
        )}
        <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 font-black text-white">
          ₹{item.price}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-black leading-snug text-[#fff3e2]">
          {item.name}
        </h3>
        <p className="mt-1.5 text-sm text-[#d8bfa4]">{item.description}</p>
        {item.siteOnly && (
          <p className="mt-2 text-xs font-bold text-[#ffb347]">
            Listed on this site. It may not appear on Zomato or Swiggy right
            now, so please check in the app.
          </p>
        )}
        {combo && onQty &&
          (item.siteOnly ? (
            <p className="mt-4 text-sm font-extrabold text-[#d8bfa4]">
              Not in the combo builder until app availability is confirmed.
            </p>
          ) : (
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm font-extrabold text-[#d8bfa4]">
                Add to combo
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={`Remove one ${item.name} from combo`}
                  onClick={() => onQty(item.id, -1)}
                  className="h-9 w-9 rounded-full bg-white/10 text-lg font-black text-[#fff3e2] transition hover:bg-white/20"
                >
                  −
                </button>
                <span className="w-6 text-center font-black text-[#fff3e2]">
                  {combo[item.id] || 0}
                </span>
                <button
                  type="button"
                  aria-label={`Add one ${item.name} to combo`}
                  onClick={() => onQty(item.id, 1)}
                  className="h-9 w-9 rounded-full bg-[#ff7a1a] text-lg font-black text-[#2a1400] transition hover:scale-105"
                >
                  +
                </button>
              </div>
            </div>
          ))}
      </div>
    </article>
  );
}

export default function CravistonSite() {
  const [view, setView] = useState<View>("home");
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [combo, setCombo] = useState<Record<number, number>>({});
  const [occasion, setOccasion] = useState("Bulk order");
  const [name, setName] = useState("");
  const [people, setPeople] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);
  const status = useOpenStatus();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (next: View) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeQty = (id: number, delta: number) => {
    setCombo((prev) => ({
      ...prev,
      [id]: Math.min(20, Math.max(0, (prev[id] || 0) + delta)),
    }));
  };

  const visible = useMemo(
    () =>
      MENU.filter((item) => {
        const q = query.trim().toLowerCase();
        const matchesQuery =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q);
        const matchesFilter =
          filter === "all" ||
          (filter === "bestsellers" && item.bestseller) ||
          (filter === "under-130" && item.price < 130) ||
          (filter === "light-classic" &&
            (item.tags.includes("light") || item.tags.includes("classic"))) ||
          item.tags.includes(filter);
        return matchesQuery && matchesFilter;
      }),
    [query, filter]
  );

  const comboItems = MENU.filter((item) => (combo[item.id] || 0) > 0);
  const comboCount = comboItems.reduce(
    (sum, item) => sum + (combo[item.id] || 0),
    0
  );
  const comboTotal = comboItems.reduce(
    (sum, item) => sum + item.price * (combo[item.id] || 0),
    0
  );

  const message = useMemo(() => {
    const lines = [
      `Hello Craviston, I would like to enquire about a ${occasion.toLowerCase()}.`,
    ];
    if (name.trim()) lines.push(`Name: ${name.trim()}`);
    if (people.trim()) lines.push(`People: ${people.trim()}`);
    if (date) {
      const formatted = new Date(`${date}T00:00:00`).toLocaleDateString(
        "en-IN",
        { day: "numeric", month: "short", year: "numeric" }
      );
      lines.push(`Date: ${formatted}`);
    }
    if (details.trim()) lines.push(`Details: ${details.trim()}`);
    lines.push("Please share availability and the best price. Thank you.");
    return lines.join("\n");
  }, [occasion, name, people, date, details]);

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[rgba(255,179,71,0.28)] bg-white/5 px-4 py-3 font-bold text-[#fff3e2] placeholder:text-[#d8bfa4]/70";
  const ghostClass =
    "rounded-full border border-[rgba(255,179,71,0.28)] bg-white/5 px-6 py-3.5 font-black text-[#fff3e2] transition hover:scale-[1.03] hover:bg-white/10";

  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-hidden overflow-x-clip text-[#fff3e2] [touch-action:pan-y_pinch-zoom]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(255,122,26,0.28), transparent 55%), radial-gradient(ellipse at bottom left, rgba(255,179,71,0.16), transparent 50%), linear-gradient(180deg, #241105, #1d0f06 45%, #160a03)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,179,71,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,179,71,0.5) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at center, black, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black, transparent 75%)",
        }}
      />

      <header className="sticky top-0 z-40">
        <div className="glass mx-3 mt-3 flex max-w-6xl flex-col items-center gap-1 rounded-3xl px-3 py-2 sm:mx-4 sm:flex-row sm:rounded-full lg:mx-auto">
          <button
            type="button"
            aria-label="Craviston home"
            onClick={() => go("home")}
            className="shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LOGO_DARK}
              alt="Craviston"
              className="h-10 w-auto drop-shadow-[0_6px_18px_rgba(255,122,26,0.35)] sm:h-11"
            />
          </button>
          <nav
            aria-label="Main"
            className="flex w-full items-center justify-between gap-0.5 sm:justify-end sm:gap-1"
          >
            {NAV.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => go(entry.id)}
                className={`whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-extrabold transition sm:px-3 sm:text-sm ${
                  view === entry.id
                    ? "bg-[#ff7a1a] text-[#2a1400]"
                    : "text-[#fff3e2] hover:bg-white/10"
                }`}
              >
                {entry.short ? (
                  <>
                    <span className="sm:hidden">{entry.short}</span>
                    <span className="hidden sm:inline">{entry.label}</span>
                  </>
                ) : (
                  entry.label
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full min-w-0 max-w-6xl overflow-x-clip px-4 pb-32 sm:px-6">
        {view === "home" && (
          <>
            <section className="grid min-w-0 items-center gap-10 pt-10 lg:grid-cols-2 lg:pt-16">
              <div className="anim-rise min-w-0">
                <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,179,71,0.28)] bg-white/5 px-3.5 py-1.5 text-xs font-black tracking-wide text-[#ffb347]">
                  <span
                    className={`anim-pulse-dot h-2 w-2 rounded-full ${status.open ? "bg-emerald-400" : "bg-red-400"}`}
                  />
                  {status.ready
                    ? status.open
                      ? `Open now · closes in ${status.countdown}`
                      : `Closed now · opens in ${status.countdown}`
                    : "Open every day · 10am to 12am"}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={LOGO_DARK}
                  alt="Craviston"
                  className="mt-6 w-64 drop-shadow-[0_12px_34px_rgba(255,122,26,0.38)] sm:w-80"
                />
                <h1 className="font-display mt-4 text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">
                  <span className="block text-[#fff3e2]">CRAVE.</span>
                  <span className="block text-[#ff7a1a]">SATISFY.</span>
                  <span className="block text-[#fff3e2]">REPEAT.</span>
                </h1>
                <p className="mt-5 max-w-lg text-lg text-[#d8bfa4]">
                  Loaded waffle sandwiches from ₹119, made fresh in Palava
                  City and Nilje. The neighbourhood dessert run for families,
                  students and late evening cravings.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <OrderButtons glowZomato />
                  <button
                    type="button"
                    onClick={() => go("menu")}
                    className={ghostClass}
                  >
                    See the menu
                  </button>
                </div>
                <ul className="mt-7 flex flex-wrap gap-2 text-sm font-extrabold text-[#fff3e2]">
                  {[
                    "Pure veg",
                    "Made to order",
                    "Open 10am to 12am",
                    "From ₹119",
                  ].map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full bg-white/[0.08] px-3.5 py-1.5 ring-1 ring-white/10"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => go("reviews")}
                  className="glass card-hover mt-7 flex items-center gap-3 rounded-2xl px-4 py-3 text-left"
                >
                  <span className="rounded-lg bg-[#24963f] px-2 py-1 text-lg font-black text-white">
                    {rating.rating.toFixed(1)} ★
                  </span>
                  <span>
                    <span className="block font-bold text-[#fff3e2]">
                      {rating.count} delivery ratings on Zomato
                    </span>
                    <span className="block text-xs text-[#d8bfa4]">
                      See what our customers are saying
                    </span>
                  </span>
                </button>
              </div>

              <div className="anim-rise relative mx-auto w-full min-w-0 max-w-md lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="anim-spin-slow absolute left-1/2 top-1/2 aspect-square w-[92%] rounded-full border border-dashed border-[#ffb347]/40"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff7a1a]/25 blur-3xl"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={MENU[0].image}
                  alt="KitKat Crunch Loaded Waffle sandwich with chocolate drizzle"
                  className="anim-floaty glow relative aspect-square w-full rounded-[2rem] object-cover"
                />
                <span className="glass absolute right-4 top-5 rounded-full px-3.5 py-1.5 text-sm font-black text-[#ffb347]">
                  From ₹119
                </span>
                <div className="absolute bottom-5 left-5 rounded-2xl border border-[#ffb347]/40 bg-black/65 px-4 py-3 backdrop-blur-md">
                  <p className="text-xs font-black tracking-wide text-[#ffb347]">
                    BESTSELLER
                  </p>
                  <p className="font-extrabold text-[#fff3e2]">
                    KitKat Crunch Loaded
                  </p>
                  <p className="text-sm text-[#d8bfa4]">
                    ₹149 · crunchy in every bite
                  </p>
                </div>
              </div>
            </section>

            <div
              aria-hidden="true"
              className="mt-14 max-w-full overflow-clip rounded-full border border-[rgba(255,179,71,0.28)] bg-white/5 py-2.5 [contain:paint]"
            >
              <div className="anim-marquee font-display flex w-max gap-8 whitespace-nowrap text-xl tracking-wider text-[#ffb347]">
                {[0, 1].map((copy) => (
                  <span key={copy}>
                    FRESH WAFFLES ✦ LOADED FILLINGS ✦ PALAVA CITY ✦ NILJE ✦
                    OPEN TILL 12AM ✦ PURE VEG ✦ ORDER ON ZOMATO ✦ ORDER ON
                    SWIGGY ✦&nbsp;
                  </span>
                ))}
              </div>
            </div>

            <section className="mt-16">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-4xl sm:text-5xl">
                    The three everyone orders
                  </h2>
                  <p className="mt-1 text-[#d8bfa4]">
                    Marked as bestsellers on Swiggy. Cooked fresh when you
                    order.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => go("menu")}
                  className="rounded-full bg-white/[0.08] px-5 py-2.5 font-black text-[#fff3e2] ring-1 ring-white/10 transition hover:bg-white/15"
                >
                  Full menu
                </button>
              </div>
              <div className="mt-7 grid gap-5 sm:grid-cols-3">
                {MENU.slice(0, 3).map((item, index) => (
                  <ItemCard key={item.id} item={item} delay={index * 120} />
                ))}
              </div>
            </section>

            <section className="glass mt-16 grid items-center gap-6 rounded-[18px] p-6 sm:p-8 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="font-display text-4xl">
                  Birthday or bulk order?
                </h2>
                <p className="mt-2 max-w-xl text-[#d8bfa4]">
                  Planning a society treat, office snack or birthday box in
                  Palava and Nilje? Build your enquiry in seconds and send it
                  on WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={() => go("order")}
                className="glow rounded-full bg-[#ff7a1a] px-7 py-3.5 font-black text-[#2a1400] transition hover:scale-[1.03]"
              >
                Build my enquiry
              </button>
            </section>

            <section className="glass mt-16 rounded-[18px] p-6 sm:p-8">
              <h2 className="font-display text-4xl">
                Waffles in Nilje, Palava City and Dombivli East
              </h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-[#d8bfa4]">
                Craviston is a pure veg cloud kitchen in Nilje, Palava City,
                Dombivli East 421204, making loaded waffle sandwiches from
                ₹119. Open every day from 10am to 12am, order on Zomato and
                Swiggy for delivery to Nilje, Palava City and nearby Dombivli
                East areas.
              </p>
              <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-extrabold">
                <a href="/waffles-in-nilje" className="text-[#ffb347] hover:underline">
                  Waffles in Nilje
                </a>
                <a href="/waffles-in-palava-city" className="text-[#ffb347] hover:underline">
                  Waffles in Palava City
                </a>
                <a href="/waffles-in-dombivli" className="text-[#ffb347] hover:underline">
                  Waffles in Dombivli
                </a>
              </nav>
            </section>
          </>
        )}

        {view === "menu" && (
          <section className="pt-10">
            <h1 className="font-display text-5xl sm:text-6xl">The lineup</h1>
            <p className="mt-2 max-w-2xl text-[#d8bfa4]">
              Nine loaded waffle sandwiches from ₹119 to ₹149. Pure veg and
              made to order in Palava City and Nilje. A chocolate dip at ₹39
              is listed as an add on in the delivery apps.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-start">
              <div className="w-full sm:max-w-sm">
                <label htmlFor="menu-search" className="sr-only">
                  Search the menu
                </label>
                <input
                  id="menu-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search KitKat, mango, honey…"
                  className="w-full rounded-full border border-[rgba(255,179,71,0.28)] bg-white/5 px-5 py-3 font-bold text-[#fff3e2] placeholder:text-[#d8bfa4]/70"
                />
              </div>
              <div
                role="group"
                aria-label="Menu filters"
                className="flex flex-wrap gap-2"
              >
                {FILTERS.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    aria-pressed={filter === entry.id}
                    onClick={() => setFilter(entry.id)}
                    className={`rounded-full px-4 py-2 text-sm font-extrabold transition ${
                      filter === entry.id
                        ? "bg-[#ff7a1a] text-[#2a1400]"
                        : "bg-white/[0.08] text-[#fff3e2] ring-1 ring-white/10 hover:bg-white/15"
                    }`}
                  >
                    {entry.label}
                  </button>
                ))}
              </div>
            </div>

            {visible.length === 0 ? (
              <div className="glass mt-8 rounded-[18px] p-8 text-center">
                <h2 className="font-display text-3xl">
                  Nothing matched that craving
                </h2>
                <p className="mt-2 text-[#d8bfa4]">
                  Try a shorter search or pick another filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                  }}
                  className="mt-5 rounded-full bg-[#ff7a1a] px-5 py-2.5 font-black text-[#2a1400] transition hover:scale-[1.03]"
                >
                  Show everything
                </button>
              </div>
            ) : (
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((item, index) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    delay={(index % 3) * 100}
                    combo={combo}
                    onQty={changeQty}
                  />
                ))}
              </div>
            )}

            <section
              aria-label="Combo builder"
              className="glass glow mt-10 rounded-[18px] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-4xl">Build your combo</h2>
                  <p className="mt-1 text-sm text-[#d8bfa4]">
                    Tap plus on any waffle above. The total updates on its
                    own.
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-extrabold text-[#d8bfa4]">
                    {comboCount} {comboCount === 1 ? "waffle" : "waffles"}
                  </p>
                  <p className="font-display text-5xl leading-none text-[#ffb347]">
                    ₹{comboTotal}
                  </p>
                </div>
              </div>
              {comboCount === 0 ? (
                <p className="mt-5 rounded-xl bg-white/5 px-4 py-3 font-bold text-[#d8bfa4]">
                  Your combo is empty. A good start is one KitKat Crunch and
                  one Triple Chocolate to share.
                </p>
              ) : (
                <>
                  <ul className="mt-5 space-y-2">
                    {comboItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-2.5 font-bold"
                      >
                        <span>
                          {item.name}{" "}
                          <span className="text-[#d8bfa4]">
                            × {combo[item.id]}
                          </span>
                        </span>
                        <span>₹{item.price * (combo[item.id] || 0)}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm text-[#d8bfa4]">
                    Menu total only. Delivery app prices, taxes and delivery
                    charges can differ, so confirm the final bill in the app.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <OrderButtons />
                    <button
                      type="button"
                      onClick={() => setCombo({})}
                      className="rounded-full border border-[rgba(255,179,71,0.28)] bg-white/5 px-5 py-3 font-black text-[#fff3e2] transition hover:bg-white/10"
                    >
                      Clear combo
                    </button>
                  </div>
                </>
              )}
            </section>

            <p className="mt-6 text-sm text-[#d8bfa4]">
              Ordering for a group?{" "}
              <button
                type="button"
                onClick={() => go("order")}
                className="font-black text-[#ffb347] hover:underline"
              >
                Use the WhatsApp enquiry builder
              </button>{" "}
              for bulk and birthday orders.
            </p>
          </section>
        )}

        {view === "why" && (
          <section className="pt-10">
            <h1 className="font-display text-5xl sm:text-6xl">
              Why Craviston
            </h1>
            <p className="mt-2 max-w-2xl text-[#d8bfa4]">
              A small local kitchen with a tight menu, fair prices and waffles
              made fresh for Palava City and Nilje.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                {
                  number: "01",
                  title: "Cooked when you order",
                  body: "Craviston is a cloud kitchen, so there is no dine in counter and no tray of waffles waiting around. Your waffle goes on the iron after the order lands.",
                },
                {
                  number: "02",
                  title: "Family treat, student price",
                  body: "Loaded waffles from ₹119 to ₹149, priced for a post dinner family run and a student snack alike. Honest prices, generous fillings.",
                },
                {
                  number: "03",
                  title: "Pure veg, sweet and simple",
                  body: "The menu does one thing well. Sweet loaded waffle sandwiches with chocolate, fruit and classic fillings. Nothing on this page pretends to be anything else.",
                },
                {
                  number: "04",
                  title: "Your neighbourhood kitchen",
                  body: "Made in the Palava City and Nilje area of Dombivli East, close to the housing societies we serve. Open every day from 10am to 12am.",
                },
              ].map((card, index) => (
                <article
                  key={card.number}
                  className="glass card-hover anim-rise rounded-[18px] p-6"
                  style={{ animationDelay: `${index * 110}ms` }}
                >
                  <span className="font-display text-4xl text-[#ff7a1a]">
                    {card.number}
                  </span>
                  <h2 className="mt-2 text-xl font-black">{card.title}</h2>
                  <p className="mt-2 leading-relaxed text-[#d8bfa4]">
                    {card.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 grid items-center gap-6 lg:grid-cols-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={MENU[1].image}
                alt="Triple Chocolate Overload Waffle sandwich"
                className="anim-floaty glow aspect-[4/3] w-full rounded-[18px] object-cover"
              />
              <div>
                <h2 className="font-display text-4xl sm:text-5xl">
                  Made fresh in Palava. Priced for the neighbourhood.
                </h2>
                <p className="mt-3 text-[#d8bfa4]">
                  Evening dessert after dinner, a weekend treat for the kids,
                  or a sweet break with friends. That is the moment Craviston
                  is built for, every day from 10am to 12am.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <OrderButtons />
                  <button
                    type="button"
                    onClick={() => go("reviews")}
                    className={ghostClass}
                  >
                    See our ratings
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {view === "reviews" && (
          <section className="pt-10">
            <h1 className="font-display text-5xl sm:text-6xl">
              What our customers say
            </h1>
            <p className="mt-2 max-w-2xl text-[#d8bfa4]">
              Ratings from people who ordered Craviston waffles in Palava City
              and Nilje. We are a young kitchen, and every order helps us
              grow.
            </p>

            <section className="glass glow mt-8 grid items-center gap-6 rounded-[18px] p-6 sm:p-8 lg:grid-cols-[auto_1fr_auto]">
              <div className="text-center">
                <p className="font-display text-7xl leading-none text-[#ffb347]">
                  {rating.rating.toFixed(1)}
                </p>
                <p
                  aria-label={`Rated ${rating.rating.toFixed(1)} out of 5`}
                  className="mt-1 text-lg tracking-widest"
                >
                  <span className="text-[#ffb347]">
                    {"★".repeat(Math.round(rating.rating))}
                  </span>
                  <span className="text-white/25">
                    {"★".repeat(5 - Math.round(rating.rating))}
                  </span>
                </p>
              </div>
              <div>
                <h2 className="text-xl font-black">
                  {rating.count} delivery ratings on Zomato
                </h2>
                <p className="mt-2 text-sm text-[#d8bfa4]">
                  Order a waffle, taste it fresh, and tell us how we did. On
                  Swiggy, Craviston is still collecting its first ratings, so
                  your review there means a lot to our small local kitchen.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href={ZOMATO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#e23744] px-6 py-3 text-center font-black text-white transition hover:scale-[1.03]"
                >
                  View on Zomato
                </a>
                <a
                  href={SWIGGY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#fc8019] px-6 py-3 text-center font-black text-white transition hover:scale-[1.03]"
                >
                  View on Swiggy
                </a>
              </div>
            </section>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <article className="glass card-hover rounded-[18px] p-6">
                <h2 className="font-display text-3xl">Ordered recently?</h2>
                <p className="mt-2 text-[#d8bfa4]">
                  If we made you smile, an honest rating on Zomato or Swiggy
                  helps our small Palava kitchen more than you know. If
                  something was not right, message us first and we will make
                  it right.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <OrderButtons compact />
                </div>
              </article>
              <article className="glass card-hover rounded-[18px] p-6">
                <h2 className="font-display text-3xl">New here?</h2>
                <p className="mt-2 text-[#d8bfa4]">
                  Start with a bestseller. KitKat Crunch Loaded, Triple
                  Chocolate Overload and White Chocolate Bliss are the three
                  our customers order most.
                </p>
                <button
                  type="button"
                  onClick={() => go("menu")}
                  className="mt-4 rounded-full bg-[#ff7a1a] px-6 py-3 font-black text-[#2a1400] transition hover:scale-[1.03]"
                >
                  See the menu
                </button>
              </article>
            </div>
          </section>
        )}

        {view === "order" && (
          <section className="pt-10">
            <h1 className="font-display text-5xl sm:text-6xl">
              Order your craving
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-[#d8bfa4]">
              <span
                className={`anim-pulse-dot h-2.5 w-2.5 rounded-full ${status.open ? "bg-emerald-400" : "bg-red-400"}`}
              />
              {status.ready
                ? status.open
                  ? `We are open now and close at 12am, in ${status.countdown}.`
                  : `We open at 10am, in ${status.countdown}. You can still plan your order below.`
                : "Open every day from 10am to 12am."}
              <span>Serving Palava City and Nilje, Dombivli East.</span>
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <article className="glass card-hover rounded-[18px] p-6">
                <h2 className="font-display text-3xl">Order on Zomato</h2>
                <p className="mt-2 text-[#d8bfa4]">
                  Full waffle menu with live prices, offers and delivery
                  tracking in the app.
                </p>
                <a
                  href={ZOMATO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow mt-5 inline-block rounded-full bg-[#e23744] px-7 py-3.5 font-black text-white transition hover:scale-[1.03]"
                >
                  Open Zomato listing
                </a>
              </article>
              <article className="glass card-hover rounded-[18px] p-6">
                <h2 className="font-display text-3xl">Order on Swiggy</h2>
                <p className="mt-2 text-[#d8bfa4]">
                  Loaded waffle sandwiches with bestsellers marked, delivered
                  through Swiggy.
                </p>
                <a
                  href={SWIGGY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block rounded-full bg-[#fc8019] px-7 py-3.5 font-black text-white transition hover:scale-[1.03]"
                >
                  Open Swiggy listing
                </a>
              </article>
            </div>

            <section
              aria-label="WhatsApp enquiry builder"
              className="glass glow mt-8 rounded-[18px] p-6 sm:p-8"
            >
              <h2 className="font-display text-4xl">
                Bulk and birthday enquiries
              </h2>
              <p className="mt-1 text-sm text-[#d8bfa4]">
                Fill what you know. Your WhatsApp message writes itself below.
              </p>
              <form
                className="mt-5 grid gap-4 sm:grid-cols-2"
                onSubmit={(event) => event.preventDefault()}
              >
                <div>
                  <label
                    htmlFor="occasion"
                    className="mb-1 block text-sm font-extrabold"
                  >
                    Occasion
                  </label>
                  <select
                    id="occasion"
                    value={occasion}
                    onChange={(event) => setOccasion(event.target.value)}
                    className={inputClass}
                  >
                    {[
                      "Bulk order",
                      "Birthday",
                      "Society order",
                      "Office order",
                      "Something else",
                    ].map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="bg-[#2e1a0d]"
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="your-name"
                    className="mb-1 block text-sm font-extrabold"
                  >
                    Your name
                  </label>
                  <input
                    id="your-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="people"
                    className="mb-1 block text-sm font-extrabold"
                  >
                    How many people
                  </label>
                  <input
                    id="people"
                    value={people}
                    onChange={(event) => setPeople(event.target.value)}
                    inputMode="numeric"
                    placeholder="For example 25"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="date-needed"
                    className="mb-1 block text-sm font-extrabold"
                  >
                    Date needed
                  </label>
                  <input
                    id="date-needed"
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="anything-else"
                    className="mb-1 block text-sm font-extrabold"
                  >
                    Anything else
                  </label>
                  <textarea
                    id="anything-else"
                    value={details}
                    onChange={(event) => setDetails(event.target.value)}
                    rows={3}
                    placeholder="Flavours you like, delivery area in Palava or Nilje, time needed…"
                    className={inputClass}
                  />
                </div>
              </form>

              <label
                htmlFor="your-message"
                className="mb-1 mt-5 block text-sm font-extrabold"
              >
                Your message
              </label>
              <textarea
                id="your-message"
                value={message}
                readOnly
                rows={6}
                className={`${inputClass} whitespace-pre-wrap`}
              />
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow rounded-full bg-[#25d366] px-7 py-3.5 font-black text-[#07331a] transition hover:scale-[1.03]"
                >
                  Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={copyMessage}
                  className="rounded-full border border-[rgba(255,179,71,0.28)] bg-white/5 px-6 py-3.5 font-black text-[#fff3e2] transition hover:bg-white/10"
                >
                  {copied ? "Copied" : "Copy message"}
                </button>
              </div>
            </section>

            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {[
                {
                  title: "Hours",
                  body: "Every day from 10am to 12am, India time.",
                },
                {
                  title: "Area",
                  body: "Palava City and Nilje in Dombivli East, 421204. Cloud kitchen, delivery only.",
                },
                {
                  title: "Follow along",
                  body: "New flavours and kitchen moments on Instagram at @craviston.",
                },
              ].map((card) => (
                <article
                  key={card.title}
                  className="glass card-hover rounded-[18px] p-5"
                >
                  <h2 className="font-display text-2xl text-[#ffb347]">
                    {card.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#d8bfa4]">{card.body}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="relative z-10 mx-auto max-w-6xl px-4 pb-36 sm:px-6">
        <div className="glass rounded-[18px] p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_DARK} alt="Craviston" className="w-48" />
          <p className="mt-4 max-w-xl text-sm text-[#d8bfa4]">
            Loaded waffle sandwiches made fresh in Palava City and Nilje,
            Dombivli East. Cloud kitchen near Gokuldham, Lodha Hevan, 421204.
            Open every day from 10am to 12am.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-extrabold">
            {[
              { label: "Instagram @craviston", href: INSTAGRAM_URL },
              { label: "Facebook", href: FACEBOOK_URL },
              { label: "Zomato", href: ZOMATO_URL },
              { label: "Swiggy", href: SWIGGY_URL },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ffb347] hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#d8bfa4]">
            Menu prices shown here can differ on delivery apps. Please check
            the final price in the app before you pay.
          </p>
        </div>
      </footer>

      <div
        className={`fixed inset-x-0 bottom-0 z-40 transition duration-500 ${
          scrolled
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-24 opacity-0"
        }`}
      >
        <div className="glass mx-3 mb-3 flex max-w-xl items-center justify-between gap-2 rounded-full px-3 py-2 sm:mx-auto sm:px-4 sm:py-2.5">
          <span className="flex items-center gap-2 text-[13px] font-extrabold sm:text-sm">
            <span
              className={`anim-pulse-dot h-2.5 w-2.5 rounded-full ${status.open ? "bg-emerald-400" : "bg-red-400"}`}
            />
            {status.open ? "Open" : "Opens 10am"}
          </span>
          <span className="flex gap-2">
            <OrderButtons compact />
          </span>
        </div>
      </div>
    </div>
  );
}
