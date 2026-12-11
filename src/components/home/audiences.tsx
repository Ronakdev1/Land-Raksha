import { audiences } from "../../lib/content";
import { SectionHeading } from "../section-heading";

export function Audiences() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <SectionHeading
          eyebrow="Who we serve"
          title="Built for owners who are not on site."
          text="Most of our customers are thousands of kilometres away. The service is designed around that reality, not around a local walk-in."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.title} className="rounded-2xl border border-border bg-card p-7">
              <h3 className="font-serif text-xl">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
