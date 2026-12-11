import type { ReactNode } from "react";

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold ${className}`}>
      <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
      {children}
    </p>
  );
}
