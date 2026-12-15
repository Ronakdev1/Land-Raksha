import { steps } from "../../lib/content";
import { SectionHeading } from "../section-heading";

export function Process({ heading = true }: { heading?: boolean }) {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        {heading ? (
          <SectionHeading
            eyebrow="How it works"
            title="From your first call to your first report."
            text="A short onboarding, then a predictable rhythm of visits and reports for the rest of the year."
          />
        ) : null}
        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-border bg-card p-7">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-deep font-serif text-sm text-deep-foreground">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
