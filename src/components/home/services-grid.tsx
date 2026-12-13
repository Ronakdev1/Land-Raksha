import { Link } from "@tanstack/react-router";
import { services } from "../../lib/content";
import { SectionHeading } from "../section-heading";

export function ServicesGrid() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <SectionHeading
          eyebrow="Our services"
          title="Five services, one accountable team."
          text="Each service is delivered by our own verified field executives and documented in your inspection report, so nothing depends on a verbal update."
          align="center"
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <div key={s.id} className="rounded-3xl border border-border bg-card p-8 md:p-10">
              <div className="flex items-start justify-between gap-6">
                <h3 className="font-serif text-2xl">{s.title}</h3>
                <span className="font-serif text-2xl text-gold/70">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              <ul className="mt-6 space-y-2 border-t border-border pt-5 text-sm">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/services"
            className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-foreground underline-offset-8 hover:underline"
          >
            See what every visit covers →
          </Link>
        </div>
      </div>
    </section>
  );
}
