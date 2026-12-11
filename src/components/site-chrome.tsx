import { Link } from "@tanstack/react-router";
import { LogoMark } from "./logo";
import { contact } from "../lib/site";

const nav = [
  { to: "/services", label: "Services" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="font-serif text-xl font-semibold tracking-tight">Land Raksha</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a href={contact.phoneHref} className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          Call us
        </a>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-border px-5 py-2 text-sm md:hidden">
        {nav.map((n) => (
          <Link key={n.to} to={n.to} className="shrink-0 text-muted-foreground" activeProps={{ className: "text-foreground font-medium" }}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-deep text-deep-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="font-serif text-xl font-semibold">Land Raksha</span>
          </div>
          <p className="mt-4 max-w-xs text-sm opacity-80">Your land, watched over. Property protection and management for owners near and far.</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Pages</p>
          <ul className="mt-3 space-y-2 opacity-80">
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="hover:underline">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Reach us</p>
          <ul className="mt-3 space-y-2 opacity-80">
            <li><a href={contact.phoneHref} className="hover:underline">{contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a></li>
            <li>{contact.office}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-deep-foreground/15 py-5 text-center text-xs opacity-60">© Land Raksha. All rights reserved.</p>
    </footer>
  );
}
