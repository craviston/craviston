"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowRight, Minus, Plus, Search, Sparkles } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { SWIGGY_URL, ZOMATO_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

type Item = {
  id: number;
  name: string;
  price: number;
  group: "Chocolate" | "Fruity" | "Classic";
  description: string;
  image: (typeof PlaceHolderImages)[number];
  bestseller?: boolean;
  note?: string;
};

const MENU_ITEMS: Item[] = [
  {
    id: 1,
    name: "Creamy Milk Chocolate Waffle",
    price: 129,
    group: "Chocolate",
    description:
      "Soft waffle sandwich filled with smooth and creamy milk chocolate, balanced and satisfying.",
    image: PlaceHolderImages[0],
  },
  {
    id: 2,
    name: "Dark Chocolate Loaded Waffle",
    price: 119,
    group: "Chocolate",
    description:
      "Crispy waffle sandwich filled with rich dark chocolate and finished with a smooth chocolate drizzle.",
    image: PlaceHolderImages[1],
  },
  {
    id: 3,
    name: "Honey Butter Delight Waffle",
    price: 119,
    group: "Classic",
    description:
      "Warm waffle sandwich with a light honey drizzle for a simple and comforting sweetness.",
    image: PlaceHolderImages[2],
  },
  {
    id: 4,
    name: "KitKat Crunch Loaded Waffle",
    price: 149,
    group: "Chocolate",
    description:
      "Warm waffle sandwich loaded with crunchy KitKat pieces and chocolate filling for the perfect bite.",
    image: PlaceHolderImages[3],
    bestseller: true,
  },
  {
    id: 5,
    name: "Mango Delight Waffle",
    price: 139,
    group: "Fruity",
    description:
      "Golden waffle filled with luscious mango cream and topped with white chocolate chips for a fruity tropical delight.",
    image: PlaceHolderImages[4],
  },
  {
    id: 6,
    name: "Oreo Crunch Blast Waffle",
    price: 149,
    group: "Chocolate",
    description:
      "Chocolate waffle sandwich packed with crushed Oreo and rich chocolate filling for a crunchy treat.",
    image: PlaceHolderImages[5],
  },
  {
    id: 7,
    name: "Red Velvet Bliss Waffle",
    price: 149,
    group: "Classic",
    description:
      "Rich red velvet waffle layered with smooth white chocolate cream and finished with colourful sprinkles.",
    image: PlaceHolderImages[6],
    note: "Site only. Please check availability on the app before ordering.",
  },
  {
    id: 8,
    name: "Triple Chocolate Overload Waffle",
    price: 129,
    group: "Chocolate",
    description:
      "Rich chocolate waffle layered with silky dark, milk and white chocolate fillings for the ultimate triple chocolate indulgence.",
    image: PlaceHolderImages[7],
    bestseller: true,
  },
  {
    id: 9,
    name: "White Chocolate Bliss Waffle",
    price: 139,
    group: "Classic",
    description:
      "Golden waffle sandwich filled with creamy white chocolate and topped with colourful sprinkles.",
    image: PlaceHolderImages[8],
    bestseller: true,
  },
];

const FILTERS = ["All", "Bestsellers", "Chocolate", "Fruity", "Classic"];

export default function Menu() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [combo, setCombo] = useState<Record<number, number>>({});

  const filtered = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesFilter =
        filter === "All" ||
        (filter === "Bestsellers" ? item.bestseller : item.group === filter);
      const matchesQuery =
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase());
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  const comboItems = MENU_ITEMS.filter((item) => (combo[item.id] || 0) > 0);
  const comboTotal = comboItems.reduce(
    (sum, item) => sum + item.price * (combo[item.id] || 0),
    0
  );
  const comboCount = comboItems.reduce(
    (sum, item) => sum + (combo[item.id] || 0),
    0
  );

  const changeQty = (id: number, delta: number) => {
    setCombo((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[#1c100a] px-5 py-24 text-[#f8e9d4] md:px-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_0%,rgba(245,166,35,0.16),transparent_40%),radial-gradient(circle_at_0%_80%,rgba(212,77,37,0.16),transparent_42%)]" />
      <div className="watermark absolute left-6 top-4 text-[22vw] text-white/[0.03]">
        MENU
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="reveal-on-scroll font-headline text-6xl tracking-tight md:text-9xl">
              THE LINEUP
            </h2>
            <p className="reveal-on-scroll mt-3 max-w-xl font-body text-lg text-[#f8e9d4]/80 md:text-xl">
              Loaded waffle sandwiches from ₹119. Pick your craving, build a
              combo, then order in one tap.
            </p>
          </div>

          <label className="reveal-on-scroll flex w-full max-w-sm items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 backdrop-blur-xl focus-within:border-[#f5a623]">
            <Search className="h-5 w-5 shrink-0 text-[#f5a623]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search waffles"
              className="w-full bg-transparent font-body font-bold text-[#f8e9d4] outline-none placeholder:text-[#f8e9d4]/50"
            />
          </label>
        </div>

        <div className="reveal-on-scroll mb-10 flex gap-2 overflow-x-auto pb-2">
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setFilter(name)}
              className={cn(
                "whitespace-nowrap rounded-full border px-6 py-2.5 font-headline text-lg tracking-wide transition active:scale-95",
                filter === name
                  ? "border-[#f5a623] bg-[#f5a623] text-[#2a1408] shadow-[0_0_26px_rgba(245,166,35,0.45)]"
                  : "border-white/20 bg-white/[0.05] text-[#f8e9d4] hover:border-[#f5a623] hover:text-[#f5a623]"
              )}
            >
              {name}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-[2rem] border border-white/12 bg-white/[0.05] px-6 py-12 text-center font-body text-lg text-[#f8e9d4]/80">
            No waffle matches that search yet. Try chocolate, mango or honey.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, index) => (
              <article
                key={item.id}
                className="reveal-on-scroll group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.055] shadow-[0_25px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#f5a623]/70 hover:shadow-[0_35px_80px_rgba(245,166,35,0.22)]"
                style={{ transitionDelay: `${(index % 3) * 0.06}s` }}
              >
                <div className="relative h-60 overflow-hidden md:h-64">
                  <Image
                    src={item.image.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#160b06]/70 via-transparent to-transparent" />
                  {item.bestseller && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#f5a623] px-3.5 py-1.5 font-body text-xs font-black uppercase tracking-widest text-[#2a1408] shadow-lg">
                      <Sparkles className="h-3.5 w-3.5" />
                      Bestseller
                    </span>
                  )}
                  <span className="absolute bottom-4 right-4 rounded-full bg-[#160b06]/85 px-4 py-1.5 font-headline text-2xl text-[#f5a623] backdrop-blur">
                    ₹{item.price}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-headline text-3xl leading-[0.95] tracking-wide">
                    {item.name}
                  </h3>
                  <p className="mt-3 flex-1 font-body leading-relaxed text-[#f8e9d4]/75">
                    {item.description}
                  </p>
                  {item.note && (
                    <p className="mt-3 rounded-2xl border border-[#f5a623]/35 bg-[#f5a623]/10 px-4 py-2.5 font-body text-sm font-bold text-[#f5c86b]">
                      {item.note}
                    </p>
                  )}

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/25 p-1.5">
                      <button
                        type="button"
                        aria-label={`Remove ${item.name} from combo`}
                        onClick={() => changeQty(item.id, -1)}
                        className="rounded-full bg-white/10 p-2 transition hover:bg-white/20 active:scale-90"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-6 text-center font-body font-black">
                        {combo[item.id] || 0}
                      </span>
                      <button
                        type="button"
                        aria-label={`Add ${item.name} to combo`}
                        onClick={() => changeQty(item.id, 1)}
                        className="rounded-full bg-[#f5a623] p-2 text-[#2a1408] transition hover:scale-105 active:scale-90"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="font-body text-xs font-extrabold uppercase tracking-widest text-[#f8e9d4]/60">
                      Add to combo
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="reveal-on-scroll mt-12 rounded-[2rem] border border-[#f5a623]/35 bg-gradient-to-br from-white/[0.09] to-white/[0.03] p-6 shadow-[0_30px_70px_rgba(0,0,0,0.4)] backdrop-blur-xl md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-headline text-4xl tracking-wide md:text-5xl">
                YOUR COMBO
              </h3>
              {comboCount === 0 ? (
                <p className="mt-2 font-body text-[#f8e9d4]/75">
                  Tap plus on any waffle and your total will appear here.
                </p>
              ) : (
                <ul className="mt-3 space-y-1.5 font-body font-bold text-[#f8e9d4]/90">
                  {comboItems.map((item) => (
                    <li key={item.id}>
                      {combo[item.id]} × {item.name} · ₹
                      {item.price * (combo[item.id] || 0)}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <div className="text-center sm:text-right">
                <p className="font-body text-xs font-extrabold uppercase tracking-widest text-[#f8e9d4]/60">
                  Combo total
                </p>
                <p className="font-headline text-6xl leading-none text-[#f5a623]">
                  ₹{comboTotal}
                </p>
              </div>
              <a
                href={ZOMATO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e23744] px-8 py-4 font-headline text-2xl tracking-wide text-white shadow-[0_0_30px_rgba(226,55,68,0.45)] transition hover:scale-105 active:scale-95"
              >
                Order combo
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
          <p className="mt-5 font-body text-sm text-[#f8e9d4]/60">
            Prices shown here are our menu prices. Prices and offers can differ
            on Zomato and Swiggy.
          </p>
        </div>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={ZOMATO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#e23744] px-10 py-4 text-center font-headline text-2xl tracking-wide text-[#ff8a94] transition hover:bg-[#e23744] hover:text-white active:scale-95"
          >
            Full menu on Zomato
          </a>
          <a
            href={SWIGGY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#fc8019] px-10 py-4 text-center font-headline text-2xl tracking-wide text-[#ffb27a] transition hover:bg-[#fc8019] hover:text-white active:scale-95"
          >
            Full menu on Swiggy
          </a>
        </div>
      </div>
    </section>
  );
}
