import { Flame, Leaf, MapPin, Star } from "lucide-react";
import Logo from "@/components/Logo";
import OpenStatus from "@/components/OpenStatus";
import rating from "@/lib/rating.json";
import { SWIGGY_URL, ZOMATO_URL } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#160b06] px-5 pb-20 pt-32 text-[#f8e9d4] md:px-10 md:pt-40"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(245,166,35,0.28),transparent_42%),radial-gradient(circle_at_85%_25%,rgba(212,77,37,0.34),transparent_45%),radial-gradient(circle_at_50%_110%,rgba(245,166,35,0.18),transparent_55%)]" />
      <div className="bg-grid-white pointer-events-none absolute inset-0 opacity-20" />
      <div className="watermark absolute left-1/2 top-24 -translate-x-1/2 text-[34vw] text-white/[0.035]">
        CRAVISTON
      </div>

      {/* Floating waffles */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/KitKat Crunch Loaded Waffle.png"
        alt=""
        aria-hidden="true"
        className="float-slow pointer-events-none absolute -right-16 top-28 hidden w-72 rotate-12 rounded-[2.5rem] border border-white/15 object-cover shadow-[0_35px_80px_rgba(0,0,0,0.55)] md:block lg:right-16 lg:w-80"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/Triple Chocolate Overload Waffle New.png"
        alt=""
        aria-hidden="true"
        className="float-slower pointer-events-none absolute -left-20 bottom-10 hidden w-64 -rotate-12 rounded-[2.5rem] border border-white/15 object-cover shadow-[0_35px_80px_rgba(0,0,0,0.55)] lg:block"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <Logo className="reveal-on-scroll mx-auto mb-8 w-64 md:w-96" />

        <div className="reveal-on-scroll mb-6 flex flex-wrap items-center justify-center gap-3">
          <OpenStatus />
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-bold backdrop-blur">
            <MapPin className="h-4 w-4 text-[#f5a623]" />
            Palava City · Nilje · Dombivli East
          </span>
        </div>

        <h1 className="font-headline text-7xl leading-[0.82] tracking-tight md:text-[10rem]">
          <span className="reveal-on-scroll block">CRAVE.</span>
          <span
            className="reveal-on-scroll block bg-gradient-to-r from-[#f5a623] via-[#ff7a2f] to-[#d44d25] bg-clip-text text-transparent"
            style={{ transitionDelay: "0.1s" }}
          >
            SATISFY.
          </span>
          <span
            className="reveal-on-scroll block"
            style={{ transitionDelay: "0.2s" }}
          >
            REPEAT.
          </span>
        </h1>

        <p
          className="reveal-on-scroll mx-auto mt-8 max-w-2xl font-body text-lg leading-relaxed text-[#f8e9d4]/85 md:text-2xl"
          style={{ transitionDelay: "0.3s" }}
        >
          Loaded waffle sandwiches from ₹119, made fresh in Palava City.
          Your neighbourhood dessert run, open 10am to 12am.
        </p>

        <div
          className="reveal-on-scroll mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ transitionDelay: "0.4s" }}
        >
          <a
            href={ZOMATO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full bg-[#e23744] px-10 py-4 text-center font-headline text-2xl tracking-wide text-white shadow-[0_0_36px_rgba(226,55,68,0.5)] transition hover:scale-105 active:scale-95 sm:w-auto"
          >
            Order on Zomato
          </a>
          <a
            href={SWIGGY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full bg-[#fc8019] px-10 py-4 text-center font-headline text-2xl tracking-wide text-white shadow-[0_0_36px_rgba(252,128,25,0.5)] transition hover:scale-105 active:scale-95 sm:w-auto"
          >
            Order on Swiggy
          </a>
          <a
            href="#menu"
            className="w-full rounded-full border border-[#f8e9d4]/40 bg-white/5 px-10 py-4 text-center font-headline text-2xl tracking-wide text-[#f8e9d4] backdrop-blur transition hover:border-[#f5a623] hover:text-[#f5a623] active:scale-95 sm:w-auto"
          >
            View menu
          </a>
        </div>

        <div
          className="reveal-on-scroll mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-4 rounded-[2rem] border border-white/12 bg-white/[0.06] px-6 py-5 shadow-[0_25px_60px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          style={{ transitionDelay: "0.5s" }}
        >
          <a
            href={ZOMATO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-body text-sm font-extrabold uppercase tracking-widest transition hover:text-[#f5a623]"
          >
            <Star className="h-5 w-5 fill-[#f5a623] text-[#f5a623]" />
            {rating.rating.toFixed(1)} · {rating.count} delivery ratings on
            Zomato
          </a>
          <span className="flex items-center gap-2 font-body text-sm font-extrabold uppercase tracking-widest">
            <Flame className="h-5 w-5 text-[#ff7a2f]" />
            Made to order
          </span>
          <span className="flex items-center gap-2 font-body text-sm font-extrabold uppercase tracking-widest">
            <Leaf className="h-5 w-5 text-emerald-400" />
            Pure veg
          </span>
        </div>
      </div>
    </section>
  );
}
