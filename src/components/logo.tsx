import logoSymbol from "@/assets/logo-symbol.png";

export function BrandLogo({ variant = "light", className = "" }: { variant?: "light" | "dark"; className?: string }) {
  return (
    <span role="img" aria-label="LAND RAKSHA" className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <img src={logoSymbol} alt="" aria-hidden="true" width="470" height="373" className="h-8 w-auto shrink-0 object-contain" />
      <span aria-hidden="true" className={`whitespace-nowrap font-serif font-bold tracking-tight text-xl sm:text-2xl uppercase leading-none ${variant === "dark" ? "text-deep-foreground" : "text-foreground"}`}>
        LAND <span className="text-gold">RAKSHA</span>
      </span>
    </span>
  );
}
