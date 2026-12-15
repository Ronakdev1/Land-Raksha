import { Link } from "@tanstack/react-router";
import { plans } from "../../lib/content";
import { ctaClasses } from "../cta";
import { SectionHeading } from "../section-heading";

export function PlanCards({ heading = true }: { heading?: boolean }) {
  return (
    <section className="bg-background">
      <div className={`mx-auto max-w-7xl px-5 ${heading ? "py-20 md:py-24" : "pt-10 pb-20"}`}>
        {heading ? (
          <SectionHeading
            eyebrow="Protection plans"
            title="Annual plans, clearly priced."
            text="One annual subscription per property. Every plan includes a fixed number of physical inspections, reports and evidence you can rely on."
            align="center"
          />
        ) : null}
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-3xl border p-8 ${
                p.recommended
                  ? "border-gold/50 bg-deep text-deep-foreground"
                  : "border-border bg-card text-card-foreground"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-serif text-2xl">{p.name}</h3>
                {p.recommended ? (
                  <span className="rounded-full border border-gold/50 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-gold">
                    Recommended
                  </span>
                ) : null}
              </div>
              <p className={`mt-3 text-sm leading-relaxed ${p.recommended ? "text-deep-foreground/65" : "text-muted-foreground"}`}>
                {p.summary}
              </p>
              <p className="mt-7 flex items-baseline gap-1">
                <span className="font-serif text-4xl">₹{p.price}</span>
                <span className={`text-sm ${p.recommended ? "text-deep-foreground/60" : "text-muted-foreground"}`}>
                  / {p.cadence}
                </span>
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-gold">{p.note}</p>
              <ul
                className={`mt-7 flex-1 space-y-3 border-t pt-6 text-sm ${
                  p.recommended ? "border-deep-foreground/15" : "border-border"
                }`}
              >
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {f}
                  </li>
                ))}
              </ul>
              <p className={`mt-6 text-xs ${p.recommended ? "text-deep-foreground/55" : "text-muted-foreground"}`}>
                {p.frequency}
              </p>
              <Link
                to="/contact"
                search={{ plan: p.name }}
                className={ctaClasses(p.recommended ? "solid" : "outlineDark", "mt-5 w-full")}
                onClick={() =>
                  window.__lovableEvents?.track?.("project.cta_clicked", { cta: "plan", plan: p.name })
                }
              >
                Choose {p.name}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
