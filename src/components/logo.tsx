export function BrandLogo({ variant = "light", className = "" }: { variant?: "light" | "dark"; className?: string }) {
  const ink = variant === "dark" ? "#F8FAF8" : "#163E29";
  return (
    <span role="img" aria-label="LAND RAKSHA" className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 64 64" aria-hidden="true" className="w-8 h-8 shrink-0">
        <path fill={ink} d="M12 31L32 11L52 31L45.5 37.5L32 24L18.5 37.5L12 31Z" />
        <path fill="#D4A331" d="M18.5 41.5L32 55L56 31L49.5 24.5L32 42L25 35L18.5 41.5Z" />
      </svg>
      <span aria-hidden="true" className="whitespace-nowrap font-serif font-extrabold tracking-wide text-xl sm:text-2xl uppercase leading-none">
        <span className={variant === "dark" ? "text-[#F8FAF8]" : "text-[#163E29]"}>LAND</span>{" "}
        <span className="text-[#D4A331]">RAKSHA</span>
      </span>
    </span>
  );
}
