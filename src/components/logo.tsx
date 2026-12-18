export function BrandLogo({ variant = "light", className = "" }: { variant?: "light" | "dark"; className?: string }) {
  const ink = variant === "dark" ? "#F8FAF8" : "#163E29";
  return (
    <svg viewBox="0 0 224 40" width="224" height="40" role="img" aria-label="LAND RAKSHA" className={`block font-serif font-extrabold tracking-wide ${className}`}>
      <path fill={ink} d="M2 20 14 8 26 20 22 24 14 16 6 24Z" />
      <path fill="#D4A331" d="m4 23 8 8 18-18-4-4-14 14-4-4Z" />
      <text x="37" y="30" fontSize="28" fill={ink} textLength="69" lengthAdjust="spacingAndGlyphs">LAND</text>
      <text x="114" y="30" fontSize="28" fill="#D4A331" textLength="108" lengthAdjust="spacingAndGlyphs">RAKSHA</text>
    </svg>
  );
}
