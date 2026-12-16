import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ctaClasses } from "./cta";
import { LogoMark } from "./logo";
import { ReachUs } from "./reach-us";

const sectionNav = [
  { hash: "solution", label: "Our Solution" },
  { hash: "plans", label: "Protection Plans" },
  { hash: "sample-report", label: "Sample Report" },
  { hash: "coverage", label: "Coverage Areas" },
  { hash: "faq", label: "FAQ" },
] as const;

function NavItems({ onNavigate, mobile = false }: { onNavigate?: () => void; mobile?: boolean }) {
  const linkClass = mobile
    ? "rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
    : "rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground";

  return (
    <nav aria-label="Main navigation" className={mobile ? "grid gap-1" : "flex items-center gap-1"}>
      <Link to="/" onClick={onNavigate} className={linkClass}>
        Home
      </Link>
      {sectionNav.map((item) => (
        <Link key={item.hash} to="/" hash={item.hash} onClick={onNavigate} className={linkClass}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const open = openPath === pathname;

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

        <div className="hidden items-center gap-2 lg:flex">
          <NavItems />
          <Link to="/contact" className={ctaClasses("gold", "ml-2 px-5 py-2.5")}>
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          aria-label="Open navigation"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpenPath(open ? null : pathname)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-gold hover:bg-secondary lg:hidden"
        >
          {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>

        {open ? (
          <div
            id="site-navigation"
            className="absolute top-[calc(100%+0.5rem)] right-5 left-5 max-h-[70vh] overflow-y-auto rounded-2xl border border-border bg-background p-3 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150 lg:hidden"
          >
            <NavItems mobile onNavigate={() => setOpenPath(null)} />
            <Link
              to="/contact"
              onClick={() => setOpenPath(null)}
              className={ctaClasses("gold", "mt-3 w-full")}
            >
              Contact Us
            </Link>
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
