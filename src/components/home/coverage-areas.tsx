import { coverageCorridors } from "../../lib/content";
import { whatsappMessageHref } from "../../lib/site";
import { SectionHeading } from "../section-heading";

const coverageHref = whatsappMessageHref(
  "Hi Land Raksha, I would like to confirm coverage for my village/mandal in Telangana.",
);

export function CoverageAreas() {
  return (
    <section id="coverage" className="scroll-mt-24 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <SectionHeading
          eyebrow="Coverage areas"
          title="Areas We Cover Across Telangana"
          text="Local field coverage across Hyderabad's main property corridors, with other districts confirmed before you subscribe."
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {coverageCorridors.map((corridor, index) => (
            <div key={corridor.title} className="rounded-3xl border border-border bg-card p-7">
              <span className="font-serif text-sm text-gold">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-serif text-xl">{corridor.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {corridor.locations.map((location) => (
                  <li key={location} className="rounded-full border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground">
                    {location}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
          Own agricultural land or plots in other Telangana districts?{" "}
          <a href={coverageHref} target="_blank" rel="noreferrer" className="font-semibold text-foreground underline underline-offset-4">
            Message us your village/mandal
          </a>{" "}
          for instant coverage confirmation.
        </p>
      </div>
    </section>
  );
}
