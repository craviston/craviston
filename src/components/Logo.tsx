import { LOGO_DARK } from "@/lib/brand-assets";
import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO_DARK}
      alt="Craviston"
      className={cn("h-auto object-contain", className)}
    />
  );
}
