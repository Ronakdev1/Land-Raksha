import fenceImg from "../../assets/boundary-fence.jpg";
import { problems } from "../../lib/content";
import { SectionHeading } from "../section-heading";

export function Problem() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] md:items-center">
          <SectionHeading
            eyebrow="The problem"
            title="Distance should never mean neglect."
            text="Owning land in Telangana while living elsewhere is a quiet source of worry. The risks are rarely dramatic. They are small, cumulative and invisible until they are expensive."
          />
          <img
            src={fenceImg}
            alt="Agricultural land in Telangana with a boundary fence and stone markers at dusk"
            className="aspect-[4/3] w-full rounded-3xl border border-border object-cover"
          />
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => (
            <div key={p.title} className="rounded-2xl border border-border bg-card p-7">
              <span className="font-serif text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
