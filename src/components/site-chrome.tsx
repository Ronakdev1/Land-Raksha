import { Link } from "@tanstack/react-router";
import { LogoMark } from "./logo";
import { contact, tagline } from "../lib/site";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About us" },
  { to: "/services", label: "Our services" },
  { to: "/plans", label: "Protection plans" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/coverage", label: "Areas we serve" },
  { to: "/contact", label: "Contact us" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/92 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <LogoMark className="h-8 w-8" />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-[0.14em] uppercase">Land Raksha</span>
            <span className="mt-1 hidden text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:block">
              Property Protection
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-[0.7rem] font-semibold uppercase tracking-[0.14em] xl:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-muted-foreground underline-offset-8 transition-colors hover:text-foreground hover:underline"
              activeProps={{ className: "text-foreground underline decoration-gold decoration-2 underline-offset-8" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/plans"
          className="shrink-0 rounded-full bg-deep px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-deep-foreground transition-colors hover:bg-forest"
        >
          <span className="sm:hidden">Protect</span>
          <span className="hidden sm:inline">Protect your property</span>
        </Link>
      </div>
      <div className="relative xl:hidden">
        <nav className="flex gap-5 overflow-x-auto border-t border-border px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em]">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="shrink-0 text-muted-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent"
        />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-deep text-deep-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-wrap items-center gap-3">
          <LogoMark className="h-8 w-8" />
          <p className="font-serif text-lg tracking-[0.12em] uppercase">Land Raksha</p>
        </div>
        <p className="mt-4 max-w-md text-sm uppercase tracking-[0.18em] text-deep-foreground/55">{tagline}</p>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div className="text-sm">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Pages</p>
            <ul className="mt-4 space-y-2 text-deep-foreground/75">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="hover:text-deep-foreground hover:underline">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-sm">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Reach us</p>
            <ul className="mt-4 space-y-2 text-deep-foreground/75">
              <li>
                <a href={contact.phoneHref} className="hover:text-deep-foreground hover:underline">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="hover:text-deep-foreground hover:underline">
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-deep-foreground hover:underline">
                  {contact.email}
                </a>
              </li>
              <li>{contact.office}</li>
              <li>{contact.hours}</li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">What we do</p>
            <p className="mt-4 max-w-xs text-deep-foreground/75">
              Scheduled physical inspections, GPS-tagged photographs and honest reports for land and property across
              Hyderabad and Telangana.
            </p>
          </div>
        </div>
      </div>
      <p className="border-t border-deep-foreground/12 py-5 text-center text-xs text-deep-foreground/50">
        © Land Raksha. All rights reserved.
      </p>
    </footer>
  );
}
