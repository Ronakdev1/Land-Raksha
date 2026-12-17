import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { plans } from "../../lib/content";
import { whatsappMessageHref } from "../../lib/site";
import { ctaClasses } from "../cta";
import { SectionHeading } from "../section-heading";

type Billing = "monthly" | "yearly";

const trialHref = whatsappMessageHref(
  "Hi Land Raksha, I would like to book a One-Time Trial Inspection for ₹1,999. My property location is:",
);

export function PlanCards({ heading = true }: { heading?: boolean }) {
  const [billing, setBilling] = useState<Billing>("yearly");

  return (
    <section id="plans" className="scroll-mt-24 bg-background">
      <div className={`mx-auto max-w-7xl px-5 ${heading ? "py-20 md:py-24" : "pt-10 pb-20"}`}>
        {heading ? (
          <SectionHeading
            eyebrow="Protection plans"
            title="Choose the attention your land needs."
            text="Switch between monthly and yearly billing. Every plan includes scheduled physical visits and clear inspection evidence."
            align="center"
          />
        ) : null}

        <div className="mt-10 flex justify-center" role="group" aria-label="Billing frequency">
          <div className="inline-flex rounded-full border border-border bg-secondary p-1">
            <button
              type="button"
              aria-pressed={billing === "monthly"}
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                billing === "monthly" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              aria-pressed={billing === "yearly"}
              onClick={() => setBilling("yearly")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                billing === "yearly" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Yearly Billing <span className="text-xs">(Save ~20%)</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map((p) => {
            const yearly = billing === "yearly";
            return (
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
                      Most Popular
                    </span>
                  ) : null}
                </div>
                <p className={`mt-3 text-sm leading-relaxed ${p.recommended ? "text-deep-foreground/65" : "text-muted-foreground"}`}>
                  {p.summary}
                </p>
                <p className="mt-7 flex items-baseline gap-1">
                  <span className="font-serif text-4xl">₹{yearly ? p.yearlyPrice : p.monthlyPrice}</span>
                  <span className={`text-sm ${p.recommended ? "text-deep-foreground/60" : "text-muted-foreground"}`}>
                    / {yearly ? "year" : "month"}
                  </span>
                </p>
                <p className="mt-2 min-h-8 text-xs uppercase leading-relaxed tracking-[0.12em] text-gold">
                  {yearly ? p.yearlyNote : p.monthlyNote}
                </p>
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
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-6 rounded-3xl border border-trial-line bg-trial-surface p-7 md:flex-row md:items-center md:justify-between md:p-9">
          <div className="max-w-3xl">
            <h3 className="font-serif text-2xl">Not ready for a subscription? Start with a One-Time Trial Inspection — ₹1,999</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Get 1 complete physical visit, GPS photos, a 60-second 360° boundary video, and a PDF report. Upgrade to any annual plan within 14 days and we credit 100% of your ₹1,999 trial fee.
            </p>
          </div>
          <a
            href={trialHref}
            target="_blank"
            rel="noreferrer"
            className={ctaClasses("trial", "shrink-0")}
            onClick={() =>
              window.__lovableEvents?.track?.("project.cta_clicked", { cta: "plan", plan: "One-Time Trial Inspection" })
            }
          >
            Book Trial Inspection
          </a>
        </div>
      </div>
    </section>
  );
}
