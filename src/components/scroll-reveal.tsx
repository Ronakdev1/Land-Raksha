import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

// Fades content up when it scrolls into view and back out when it leaves,
// in both scroll directions. Content stays visible without JavaScript.
const SELECTOR = "main section > div > *:not(.grid), main section .grid > *";

export function ScrollReveal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new WeakSet<Element>();
    const delays = new WeakMap<Element, number>();
    let observer: IntersectionObserver | undefined;
    let mutations: MutationObserver | undefined;

    const scan = () => {
      if (!observer) return;
      const items = document.querySelectorAll<HTMLElement>(SELECTOR);
      for (const [i, el] of items.entries()) {
        if (seen.has(el)) continue;
        seen.add(el);
        delays.set(el, (i % 4) * 70);
        observer.observe(el);
      }
    };

    const start = () => {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const el = entry.target;
            if (!(el instanceof HTMLElement)) continue;
            el.style.setProperty("--reveal-delay", `${delays.get(el) ?? 0}ms`);
            el.dataset["reveal"] = entry.isIntersecting ? "in" : entry.boundingClientRect.top > 0 ? "below" : "above";
          }
        },
        { threshold: 0.12 },
      );
      scan();
      const main = document.querySelector("main");
      mutations = new MutationObserver(scan);
      if (main) mutations.observe(main, { childList: true, subtree: true });
    };

    // Do not mutate streamed route markup while React is still hydrating it.
    const timeout = window.setTimeout(start, 0);
    return () => {
      window.clearTimeout(timeout);
      mutations?.disconnect();
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
