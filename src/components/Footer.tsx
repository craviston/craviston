import { Clock, Facebook, Instagram, MapPin } from "lucide-react";
import Logo from "@/components/Logo";
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SWIGGY_URL,
  ZOMATO_URL,
} from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#120804] px-5 pb-8 pt-16 text-[#f8e9d4] md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div className="text-center md:text-left">
          <Logo className="mx-auto w-48 md:mx-0" />
          <p className="mx-auto mt-5 max-w-xs font-body leading-relaxed text-[#f8e9d4]/75 md:mx-0">
            Loaded waffle sandwiches from ₹119. Crave. Satisfy. Repeat.
          </p>
          <p className="mt-5 flex items-center justify-center gap-2 font-body font-bold text-[#f8e9d4]/85 md:justify-start">
            <MapPin className="h-5 w-5 text-[#f5a623]" />
            Palava City · Nilje · Dombivli East
          </p>
          <p className="mt-2 flex items-center justify-center gap-2 font-body font-bold text-[#f8e9d4]/85 md:justify-start">
            <Clock className="h-5 w-5 text-[#f5a623]" />
            Open 10am to 12am
          </p>
        </div>

        <div className="text-center md:text-left">
          <h4 className="font-headline text-2xl tracking-wider">QUICK LINKS</h4>
          <ul className="mt-5 space-y-3 font-body font-bold">
            <li>
              <a href="#menu" className="transition hover:text-[#f5a623]">
                Menu
              </a>
            </li>
            <li>
              <a href="#about" className="transition hover:text-[#f5a623]">
                Our story
              </a>
            </li>
            <li>
              <a href="#why-us" className="transition hover:text-[#f5a623]">
                Why Craviston
              </a>
            </li>
            <li>
              <a href="#reviews" className="transition hover:text-[#f5a623]">
                Reviews
              </a>
            </li>
            <li>
              <a
                href={ZOMATO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ff8a94] transition hover:opacity-80"
              >
                Order on Zomato
              </a>
            </li>
            <li>
              <a
                href={SWIGGY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ffb27a] transition hover:opacity-80"
              >
                Order on Swiggy
              </a>
            </li>
          </ul>
        </div>

        <div className="text-center md:text-left">
          <h4 className="font-headline text-2xl tracking-wider">FIND US ON</h4>
          <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href={ZOMATO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/[0.07] px-5 py-3 font-headline text-xl tracking-wide transition hover:bg-[#e23744]"
            >
              Zomato
            </a>
            <a
              href={SWIGGY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/[0.07] px-5 py-3 font-headline text-xl tracking-wide transition hover:bg-[#fc8019]"
            >
              Swiggy
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Craviston on Instagram"
              className="rounded-full bg-white/[0.07] p-3.5 transition hover:bg-[#f5a623] hover:text-[#2a1408]"
            >
              <Instagram className="h-6 w-6" />
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Craviston on Facebook"
              className="rounded-full bg-white/[0.07] p-3.5 transition hover:bg-[#f5a623] hover:text-[#2a1408]"
            >
              <Facebook className="h-6 w-6" />
            </a>
          </div>
          <p className="mt-5 font-body font-bold text-[#f8e9d4]/75">
            Instagram @craviston
          </p>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 font-body text-sm font-bold text-[#f8e9d4]/60 md:flex-row">
        <p>© 2026 Craviston. All rights reserved.</p>
        <p>Made with hunger in Palava City</p>
      </div>
    </footer>
  );
}
