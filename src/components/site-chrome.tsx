import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "./logo";
import { ReachUs } from "./reach-us";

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
      <div ref={menuRef} className="relative mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-5">
        <Link to="/" aria-label="Land Raksha home" className="shrink-0" onClick={() => setOpenPath(null)}>
          <BrandLogo variant="light" className="h-8 sm:h-9 w-auto shrink-0" />
        </Link>
        <button
          type="button"
          aria-label="Open page list"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpenPath(open ? null : pathname)}
          className="flex h-11 min-w-0 items-center justify-center gap-2 rounded-full border border-border bg-card px-3 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:bg-secondary sm:px-4"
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
            className="absolute right-0 top-[calc(100%+0.5rem)] max-h-[70vh] w-72 max-w-[calc(100vw-2.5rem)] overflow-y-auto rounded-2xl border border-border bg-background p-3 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150"
          >
            <div className="border-b border-border px-6 py-4 md:hidden">
              <BrandLogo variant="light" className="h-8 w-auto" />
            </div>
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
          <BrandLogo variant="dark" className="h-9 w-auto" />
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <div className="text-sm">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Pages</p>
            <ul className="mt-4 space-y-2 text-deep-foreground/75">
              <li><Link to="/" className="hover:text-deep-foreground hover:underline">Home</Link></li>
              <li><Link to="/about" className="hover:text-deep-foreground hover:underline">About Us</Link></li>
              <li><Link to="/services" className="hover:text-deep-foreground hover:underline">Our Services</Link></li>
              <li><Link to="/plans" className="hover:text-deep-foreground hover:underline">Protection Plans</Link></li>
              <li><Link to="/how-it-works" className="hover:text-deep-foreground hover:underline">How It Works</Link></li>
              <li><Link to="/contact" className="hover:text-deep-foreground hover:underline">Contact Us</Link></li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Reach us</p>
            <ReachUs className="mt-4 text-sm text-deep-foreground/75" />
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
