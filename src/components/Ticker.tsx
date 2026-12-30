export default function Ticker() {
  const content =
    "FRESH WAFFLES · LOADED FILLINGS · FROM ₹119 · PALAVA CITY · ORDER ON ZOMATO AND SWIGGY · CRAVISTON · ";
  return (
    <div className="relative z-20 overflow-hidden border-y border-[#f5a623]/40 bg-gradient-to-r from-[#d44d25] via-[#ff7a2f] to-[#f5a623] py-3">
      <div className="ticker-wrap">
        <div className="ticker-content font-headline text-2xl tracking-widest text-[#2a1408] md:text-4xl">
          {Array(12).fill(content).join("")}
        </div>
      </div>
    </div>
  );
}
