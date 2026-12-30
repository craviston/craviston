"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Menu from "@/components/Menu";
import About from "@/components/About";
import WhyUs from "@/components/WhyUs";
import Reviews from "@/components/Reviews";
import OrderCTA from "@/components/OrderCTA";
import Footer from "@/components/Footer";
import { useReveal } from "@/hooks/use-reveal";

export default function Home() {
  useReveal();

  return (
    <main className="min-h-screen bg-[#160b06]">
      <Navigation />
      <Hero />
      <Ticker />
      <Menu />
      <About />
      <WhyUs />
      <Reviews />
      <OrderCTA />
      <Footer />
    </main>
  );
}
