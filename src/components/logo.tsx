export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <path
        d="M32 8 51 15.5V32c0 11.5-8 20.5-19 24-11-3.5-19-12.5-19-24V15.5z"
        className="fill-forest stroke-gold"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M19 33C19 21.5 24.5 16 32 16s13 5.5 13 17z" className="fill-background" />
      <path d="M32 33v8" className="stroke-background" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M25 46.5h14" className="stroke-background" strokeWidth="4.4" strokeLinecap="round" />
    </svg>
  );
}
