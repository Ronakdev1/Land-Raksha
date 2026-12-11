import { reasons } from "../../lib/content";
import { SectionHeading } from "../section-heading";

export function Reasons() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <SectionHeading
          eyebrow="Why Land Raksha"
          title="A monitoring service that behaves like a professional firm."
          text="Property oversight is a trust business. We keep it that way with documented visits, written terms and a team you can reach by name."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <div key={r.title} className="bg-card p-8">
              <span aria-hidden="true" className="block h-px w-8 bg-gold/70" />
              <h3 className="mt-4 text-lg font-semibold">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
