"use client";

import { useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import OpenStatus from "@/components/OpenStatus";
import { SWIGGY_URL, WHATSAPP_NUMBER, ZOMATO_URL } from "@/lib/site";

export default function OrderCTA() {
  const [name, setName] = useState("");
  const [occasion, setOccasion] = useState("Birthday");
  const [people, setPeople] = useState("20");
  const [date, setDate] = useState("");

  const whatsappUrl = useMemo(() => {
    const lines = [
      "Hello Craviston, I want to enquire about a bulk order.",
      name ? `Name: ${name}` : "",
      `Occasion: ${occasion}`,
      people ? `People: ${people}` : "",
      date ? `Date: ${date}` : "",
      "Please share options and prices.",
    ].filter(Boolean);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [name, occasion, people, date]);

  const inputClass =
    "w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 font-body font-bold text-[#f8e9d4] outline-none transition placeholder:text-[#f8e9d4]/45 focus:border-[#f5a623]";

  return (
    <section
      id="order"
      className="relative overflow-hidden bg-[#1c100a] px-5 py-24 text-center text-[#f8e9d4] md:px-10"
    >
      <div className="watermark absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[38vw] text-white/[0.03]">
        EAT
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(245,166,35,0.2),transparent_50%)]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="reveal-on-scroll mb-7 flex justify-center">
          <OpenStatus />
        </div>
        <h2 className="reveal-on-scroll font-headline text-7xl leading-none tracking-tight md:text-[10rem]">
          ORDER <span className="text-[#f5a623]">NOW</span>
        </h2>
        <p className="reveal-on-scroll mx-auto mt-5 max-w-2xl font-body text-lg text-[#f8e9d4]/82 md:text-2xl">
          Available on Zomato and Swiggy in Palava City, Nilje and Dombivli
          East. Open 10am to 12am.
        </p>

        <div className="reveal-on-scroll mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={ZOMATO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#e23744] px-12 py-5 font-headline text-3xl tracking-wide text-white shadow-[0_0_38px_rgba(226,55,68,0.5)] transition hover:scale-105 active:scale-95"
          >
            Order on Zomato
          </a>
          <a
            href={SWIGGY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#fc8019] px-12 py-5 font-headline text-3xl tracking-wide text-white shadow-[0_0_38px_rgba(252,128,25,0.5)] transition hover:scale-105 active:scale-95"
          >
            Order on Swiggy
          </a>
        </div>

        <div className="reveal-on-scroll mx-auto mt-16 max-w-3xl rounded-[2.5rem] border border-white/12 bg-white/[0.06] p-6 text-left shadow-[0_35px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl md:p-10">
          <h3 className="text-center font-headline text-4xl tracking-wide md:text-5xl">
            BIRTHDAY OR BULK ORDER?
          </h3>
          <p className="mt-3 text-center font-body text-[#f8e9d4]/78">
            Tell us a little about your plan and send it on WhatsApp in one
            tap.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block font-body text-xs font-extrabold uppercase tracking-widest text-[#f8e9d4]/65">
                Your name
              </span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className="mb-2 block font-body text-xs font-extrabold uppercase tracking-widest text-[#f8e9d4]/65">
                Occasion
              </span>
              <select
                value={occasion}
                onChange={(event) => setOccasion(event.target.value)}
                className={inputClass}
              >
                <option>Birthday</option>
                <option>Society event</option>
                <option>Office order</option>
                <option>Party</option>
                <option>Other</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block font-body text-xs font-extrabold uppercase tracking-widest text-[#f8e9d4]/65">
                How many people
              </span>
              <input
                value={people}
                onChange={(event) => setPeople(event.target.value)}
                inputMode="numeric"
                placeholder="20"
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className="mb-2 block font-body text-xs font-extrabold uppercase tracking-widest text-[#f8e9d4]/65">
                Date
              </span>
              <input
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className={inputClass}
              />
            </label>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center justify-center gap-3 rounded-full bg-[#25d366] px-10 py-4 font-headline text-2xl tracking-wide text-[#0b2e1a] shadow-[0_0_34px_rgba(37,211,102,0.4)] transition hover:scale-[1.03] active:scale-95"
          >
            <MessageCircle className="h-6 w-6" />
            Send on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
