import logoSymbol from "@/assets/logo-symbol.png";

export function LogoMark({ size = "h-10", textClass = "text-xl" }: { size?: string; textClass?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <img src={logoSymbol} alt="" aria-hidden="true" className={`${size} w-auto object-contain`} />
      <span className={`font-serif font-bold leading-none tracking-tight ${textClass}`}>
        LAND <span className="text-gold">RAKSHA</span>
      </span>
    </span>
  );
}
