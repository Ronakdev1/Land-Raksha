import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LogoMark } from "./logo";
import { BusinessCredentials } from "./business-credentials";
import { CtaLink } from "./cta";
import { contact, tagline } from "../lib/site";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/plans", label: "Protection Plans" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/contact", label: "Contact Us" },
] as const;

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <nav aria-label="Main navigation" className="grid gap-1.5">
      {nav.map((item) => {
        const active = pathname === item.to;
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            activeOptions={{ exact: true }}
            className={`relative flex items-center rounded-xl px-4 py-3 text-sm transition-colors ${
              active ? "bg-secondary font-semibold text-foreground" : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
            }`}
          >
            {active ? <span aria-hidden="true" className="absolute left-0 h-6 w-0.5 rounded-full bg-gold" /> : null}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function NavigationActions({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <CtaLink to="/contact" variant="deep" className="flex-1 px-4" onClick={() => onNavigate?.()}>
        Protect My Property
      </CtaLink>
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Land Raksha on WhatsApp"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-gold hover:bg-secondary"
      >
        <MessageCircle aria-hidden="true" className="h-5 w-5" />
      </a>
    </div>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <aside className="fixed right-0 top-0 z-40 hidden h-screen w-[220px] flex-col border-l border-border bg-background/95 px-4 py-6 shadow-sm backdrop-blur lg:flex">
        <Link to="/" className="mb-9 block px-2" aria-label="Land Raksha home">
          <LogoMark size="h-8" textClass="text-xl" />
        </Link>
        <NavItems />
        <div className="mt-auto pt-8">
          <p className="mb-4 px-2 text-xs leading-relaxed text-muted-foreground">Your trusted local eyes on the ground.</p>
          <NavigationActions />
        </div>
      </aside>

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-3">
          <Link to="/" aria-label="Land Raksha home">
            <LogoMark size="h-8" textClass="text-2xl" />
          </Link>
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpenPath(pathname)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpenPath(null)}
            className="absolute inset-0 bg-foreground/25 backdrop-blur-sm"
          />
          <aside
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="relative ml-auto flex h-full w-[min(86vw,320px)] flex-col border-l border-border bg-background p-5 shadow-xl animate-in slide-in-from-right duration-200"
          >
            <div className="mb-8 flex items-center justify-between gap-3">
              <LogoMark size="h-8" textClass="text-2xl" />
              <button
                type="button"
                autoFocus
                aria-label="Close navigation menu"
                onClick={() => setOpenPath(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
            <NavItems onNavigate={() => setOpenPath(null)} />
            <div className="mt-auto pt-8">
              <NavigationActions onNavigate={() => setOpenPath(null)} />
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-deep text-deep-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-wrap items-center gap-3">
          <LogoMark size="h-8" textClass="text-3xl" />
        </div>
        <p className="mt-4 max-w-md text-sm uppercase tracking-[0.18em] text-deep-foreground/55">{tagline}</p>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div className="text-sm">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Pages</p>
            <ul className="mt-4 space-y-2 text-deep-foreground/75">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-deep-foreground hover:underline">
                    {item.label}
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
        <div className="mt-10 border-t border-deep-foreground/12 pt-8 text-deep-foreground/75">
          <p className="mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Business details</p>
          <BusinessCredentials />
        </div>
      </div>
      <p className="border-t border-deep-foreground/12 py-5 text-center text-xs text-deep-foreground/50">
        © Land Raksha. All rights reserved.
      </p>
    </footer>
  );
}
