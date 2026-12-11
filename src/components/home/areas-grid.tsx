import { areas, areasNote } from "../../lib/content";
import { SectionHeading } from "../section-heading";

export function AreasGrid({ heading = true }: { heading?: boolean }) {
  return (
    <section className="bg-background">
      <div className={`mx-auto max-w-7xl px-5 ${heading ? "py-20 md:py-24" : "pt-10 pb-20"}`}>
        {heading ? (
          <SectionHeading
            eyebrow="Service areas"
            title="Where we are on the ground today."
            text="We only advertise locations our field team can genuinely reach on schedule. Coverage expands as our teams grow across Telangana."
          />
        ) : null}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <div key={a.name} className="rounded-2xl border border-border bg-card p-7">
              <h3 className="font-serif text-xl">{a.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 w-full rounded-2xl border border-border bg-secondary p-6 text-sm leading-relaxed text-muted-foreground">
          {areasNote}
        </p>
      </div>
    </section>
  );
}
