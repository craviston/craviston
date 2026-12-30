"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { SWIGGY_URL, ZOMATO_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const LINKS = [
  { name: "Menu", href: "#menu" },
  { name: "Our story", href: "#about" },
  { name: "Why us", href: "#why-us" },
  { name: "Reviews", href: "#reviews" },
  { name: "Order", href: "#order" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-white/10 bg-[#1c100a]/90 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-10">
        <a href="#top" aria-label="Craviston home" className="shrink-0">
          <Logo className="w-36 md:w-44" />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm font-extrabold uppercase tracking-widest text-[#f8e9d4]/85 transition hover:text-[#f5a623]"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={ZOMATO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#e23744] px-5 py-2.5 font-headline text-lg tracking-wide text-white shadow-[0_0_24px_rgba(226,55,68,0.45)] transition hover:scale-105 active:scale-95"
          >
            Zomato
          </a>
          <a
            href={SWIGGY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#fc8019] px-5 py-2.5 font-headline text-lg tracking-wide text-white shadow-[0_0_24px_rgba(252,128,25,0.45)] transition hover:scale-105 active:scale-95"
          >
            Swiggy
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="rounded-full border border-white/15 bg-white/5 p-2.5 text-[#f8e9d4] lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#1c100a]/97 px-6 py-6 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-4">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-headline text-3xl tracking-wide text-[#f8e9d4]"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-3">
              <a
                href={ZOMATO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#e23744] py-3 text-center font-headline text-xl text-white"
              >
                Zomato
              </a>
              <a
                href={SWIGGY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#fc8019] py-3 text-center font-headline text-xl text-white"
              >
                Swiggy
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
