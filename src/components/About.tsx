import { Clock, Flame, Leaf, MapPin } from "lucide-react";

const CARDS = [
  {
    icon: <Flame className="h-9 w-9" />,
    title: "Made when you order",
    text: "Every waffle goes on the iron after your order comes in, so it reaches you warm and loaded.",
  },
  {
    icon: <Leaf className="h-9 w-9" />,
    title: "Pure veg kitchen",
    text: "A pure veg cloud kitchen built around one thing done well. Waffle sandwiches.",
  },
  {
    icon: <MapPin className="h-9 w-9" />,
    title: "Your neighbourhood run",
    text: "Made fresh in Palava City and Nilje for homes across Dombivli East.",
  },
  {
    icon: <Clock className="h-9 w-9" />,
    title: "Open till midnight",
    text: "Open 10am to 12am for evening treats, weekend plans and late cravings.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#160b06] px-5 py-24 text-[#f8e9d4] md:px-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(245,166,35,0.15),transparent_42%)]" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <h2 className="reveal-on-scroll font-headline text-6xl leading-[0.9] tracking-tight md:text-8xl">
            BORN TO FEED
            <span className="block text-[#f5a623]">YOUR CRAVINGS</span>
          </h2>
          <div className="reveal-on-scroll mt-7 space-y-5 font-body text-lg leading-relaxed text-[#f8e9d4]/82 md:text-xl">
            <p>
              Craviston is a cloud kitchen obsessed with loaded waffle
              sandwiches that hit different.
            </p>
            <p>
              No dine in and no frills. Just food cooked to order, packed with
              care, and sent out hot and fresh.
            </p>
            <p>
              Bold flavours, generous fillings and honest prices from ₹119.
              If it is not crave worthy, it is not on our menu.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/White Chocolate Bliss Waffle.png"
            alt="White Chocolate Bliss Waffle"
            className="float-slow reveal-on-scroll mt-10 hidden w-full max-w-md rotate-[-2deg] rounded-[2rem] border border-white/15 object-cover shadow-[0_35px_80px_rgba(0,0,0,0.5)] lg:block"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {CARDS.map((card, index) => (
            <div
              key={card.title}
              className="reveal-on-scroll rounded-[2rem] border border-white/12 bg-white/[0.055] p-7 shadow-[0_25px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#f5a623]/70"
              style={{ transitionDelay: `${index * 0.07}s` }}
            >
              <div className="mb-5 inline-flex rounded-2xl bg-[#f5a623]/15 p-3.5 text-[#f5a623] shadow-[0_0_28px_rgba(245,166,35,0.25)]">
                {card.icon}
              </div>
              <h3 className="font-headline text-3xl tracking-wide">
                {card.title}
              </h3>
              <p className="mt-3 font-body leading-relaxed text-[#f8e9d4]/75">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
