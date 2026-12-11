import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

// Fades content up when it scrolls into view and back out when it leaves,
// in both scroll directions. Content stays visible without JavaScript.
export function ScrollReveal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(document.querySelectorAll<HTMLElement>("main section > div > *"));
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
    for (const [i, el] of items.entries()) {
      el.style.setProperty("--reveal-delay", `${(i % 4) * 70}ms`);
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
