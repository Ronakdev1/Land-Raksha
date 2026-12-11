export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <path
        d="M32 6 54 14v18c0 15-9 24-22 28C19 56 10 47 10 32V14z"
        className="stroke-gold"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="23" r="4.5" className="stroke-gold" strokeWidth="2.5" />
      <path d="M32 27.5V43" className="stroke-gold" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M23 38c6 4.5 12 4.5 18 0" className="stroke-gold" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
