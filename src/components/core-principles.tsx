import { BadgeCheck, FileCheck2, Scale } from "lucide-react";
import { corePrinciples } from "../lib/content";
import { SectionHeading } from "./section-heading";

const icons = [Scale, BadgeCheck, FileCheck2];

export function CorePrinciples() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <SectionHeading title="Our Core Principles" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {corePrinciples.map((principle, index) => {
            const Icon = icons[index] ?? FileCheck2;
            return (
              <div key={principle.title} className="rounded-2xl border border-border bg-card p-7">
                <Icon aria-hidden="true" className="mb-4 h-6 w-6 text-gold" />
                <h3 className="font-serif text-xl">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{principle.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}