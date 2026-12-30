import { Flame, Heart, Package, Wallet } from "lucide-react";

const POINTS = [
  {
    icon: <Flame className="h-10 w-10" />,
    title: "Always fresh",
    text: "We cook when you order. No batch cooking and no waiting under a lamp.",
  },
  {
    icon: <Heart className="h-10 w-10" />,
    title: "Loaded with love",
    text: "Generous fillings in every bite, from triple chocolate to mango cream.",
  },
  {
    icon: <Package className="h-10 w-10" />,
    title: "Packed with care",
    text: "Packaging picked to protect the crisp bite through every minute of delivery.",
  },
  {
    icon: <Wallet className="h-10 w-10" />,
    title: "Honest prices",
    text: "Family treat at a student friendly price, with waffles starting at ₹119.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-[#1c100a] px-5 py-24 text-[#f8e9d4] md:px-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(212,77,37,0.2),transparent_42%)]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <h2 className="reveal-on-scroll text-center font-headline text-6xl tracking-tight md:text-9xl">
          WHY <span className="text-[#f5a623]">CRAVISTON</span>
        </h2>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((point, index) => (
            <div
              key={point.title}
              className="reveal-on-scroll group rounded-[2rem] border border-white/12 bg-white/[0.055] p-8 text-center shadow-[0_25px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-[#f5a623]/70"
              style={{ transitionDelay: `${index * 0.07}s` }}
            >
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#f5a623]/15 text-[#f5a623] shadow-[0_0_32px_rgba(245,166,35,0.25)] transition duration-500 group-hover:scale-110 group-hover:bg-[#f5a623] group-hover:text-[#2a1408]">
                {point.icon}
              </div>
              <h3 className="font-headline text-3xl tracking-wide">
                {point.title}
              </h3>
              <p className="mt-3 font-body leading-relaxed text-[#f8e9d4]/75">
                {point.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
