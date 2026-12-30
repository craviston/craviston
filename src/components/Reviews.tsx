import { Star } from "lucide-react";
import rating from "@/lib/rating.json";
import { SWIGGY_URL, ZOMATO_URL } from "@/lib/site";

export default function Reviews() {
  const fullStars = Math.round(rating.rating);

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[#160b06] px-5 py-24 text-[#f8e9d4] md:px-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,166,35,0.18),transparent_45%)]" />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h2 className="reveal-on-scroll font-headline text-6xl tracking-tight md:text-8xl">
          WHAT PEOPLE <span className="text-[#f5a623]">SAY</span>
        </h2>

        <div className="reveal-on-scroll mt-12 rounded-[2.5rem] border border-white/12 bg-white/[0.06] px-6 py-12 shadow-[0_35px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl md:px-12">
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={
                  star <= fullStars
                    ? "h-9 w-9 fill-[#f5a623] text-[#f5a623] drop-shadow-[0_0_12px_rgba(245,166,35,0.65)]"
                    : "h-9 w-9 text-[#f8e9d4]/35"
                }
              />
            ))}
          </div>
          <p className="mt-6 font-headline text-7xl leading-none md:text-8xl">
            {rating.rating.toFixed(1)}
            <span className="text-[#f5a623]">★</span>
          </p>
          <p className="mt-3 font-body text-lg font-bold text-[#f8e9d4]/85">
            {rating.count} delivery ratings on Zomato
          </p>
          <p className="mx-auto mt-6 max-w-xl font-body leading-relaxed text-[#f8e9d4]/75">
            Ordered from us recently? Your honest rating helps our small Palava
            kitchen grow. Something not right? Tell us on WhatsApp first and
            we will make it right.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={ZOMATO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#e23744] px-9 py-4 font-headline text-2xl tracking-wide text-white shadow-[0_0_32px_rgba(226,55,68,0.45)] transition hover:scale-105 active:scale-95"
            >
              Rate on Zomato
            </a>
            <a
              href={SWIGGY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#fc8019] px-9 py-4 font-headline text-2xl tracking-wide text-white shadow-[0_0_32px_rgba(252,128,25,0.45)] transition hover:scale-105 active:scale-95"
            >
              Order on Swiggy
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
