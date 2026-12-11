export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="12" className="fill-deep" />
      <path d="M32 12 50 19v13c0 11-8 18-18 21-10-3-18-10-18-21V19z" fill="none" className="stroke-deep-foreground" strokeWidth="4" strokeLinejoin="round" />
      <path d="M22 38c6-8 14-8 20-14" className="stroke-accent" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
