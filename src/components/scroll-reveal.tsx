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
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target;
          if (!(el instanceof HTMLElement)) continue;
          el.dataset["reveal"] = entry.isIntersecting ? "in" : entry.boundingClientRect.top > 0 ? "below" : "above";
        }
      },
      { threshold: 0.12 },
    );
    const scan = () => {
      const items = document.querySelectorAll<HTMLElement>(SELECTOR);
      for (const [i, el] of items.entries()) {
        if (seen.has(el)) continue;
        seen.add(el);
        el.style.setProperty("--reveal-delay", `${(i % 4) * 70}ms`);
        observer.observe(el);
      }
    };
    scan();
    const main = document.querySelector("main");
    const mutations = new MutationObserver(scan);
    if (main) mutations.observe(main, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
