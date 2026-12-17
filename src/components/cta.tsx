import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const siteRoutes = [
  "/",
  "/about",
  "/services",
  "/plans",
  "/how-it-works",
  "/contact",
] as const;

export type SiteRoute = (typeof siteRoutes)[number];

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition-colors";

const variants = {
  solid: "bg-deep-foreground text-deep font-semibold hover:bg-deep-foreground/90",
  gold: "bg-gold text-gold-foreground font-semibold hover:bg-gold/90",
  outlineLight:
    "border border-deep-foreground/35 text-deep-foreground font-semibold hover:bg-deep-foreground/10",
  outlineDark: "border border-foreground/25 text-foreground font-semibold hover:bg-foreground/5",
  deep: "bg-deep text-deep-foreground font-semibold hover:bg-deep/90",
  trial:
    "border border-forest-deep bg-forest-deep-foreground font-medium text-forest-deep hover:bg-forest-deep hover:text-forest-deep-foreground",
} as const;

type Common = {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  onClick?: () => void;
};

export function ctaClasses(variant: keyof typeof variants = "solid", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export function CtaLink({
  children,
  variant = "solid",
  className = "",
  to,
  href,
  onClick,
}: Common & { to?: SiteRoute; href?: string }) {
  const classes = ctaClasses(variant, className);
  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer" onClick={onClick}>
      {children}
    </a>
  );
}
