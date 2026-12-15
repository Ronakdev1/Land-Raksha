import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./logo";
import { contact } from "../lib/site";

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

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const open = openPath === pathname;
  const current = nav.find((item) => item.to === pathname);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setOpenPath(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div ref={menuRef} className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" aria-label="Land Raksha home" onClick={() => setOpenPath(null)}>
          <LogoMark size="h-8" textClass="text-2xl" />
        </Link>
        <button
          type="button"
          aria-label="Open page list"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpenPath(open ? null : pathname)}
          className="flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:bg-secondary"
        >
          {current ? current.label : "Pages"}
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open ? (
          <div
            id="site-navigation"
            className="absolute right-0 top-[calc(100%+0.5rem)] max-h-[70vh] w-64 max-w-[calc(100vw-2.5rem)] overflow-y-auto rounded-2xl border border-border bg-background p-3 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150"
          >
            <NavItems onNavigate={() => setOpenPath(null)} />
          </div>
        ) : null}
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-deep text-deep-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-wrap items-center gap-3">
          <LogoMark size="h-8" textClass="text-3xl" />
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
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
              <li>{contact.hours}</li>
              <li className="pt-2 leading-relaxed">
                {contact.name}
                <br />
                {contact.address.line1}
                <br />
                {contact.address.line2}
                <br />
                {contact.address.city}
                <br />
                {contact.address.country}
              </li>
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
      <div className="border-t border-deep-foreground/12 px-5 py-5 text-center text-xs text-deep-foreground/50">
        <p>© Land Raksha. All rights reserved.</p>
        <nav aria-label="Legal" className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
          <Link to="/disclaimer" className="hover:underline">Disclaimer</Link>
          <Link to="/terms" className="hover:underline">Terms & Conditions</Link>
          <Link to="/cancellation-refund" className="hover:underline">Cancellation & Refund</Link>
        </nav>
      </div>
    </footer>
  );
}
