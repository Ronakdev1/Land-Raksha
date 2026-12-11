import { solution } from "../../lib/content";
import { Eyebrow } from "../eyebrow";

export function Solution() {
  return (
    <section className="bg-deep text-deep-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <div className="grid gap-14 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <Eyebrow>{solution.eyebrow}</Eyebrow>
            <h2 className="mt-6 font-serif text-3xl leading-[1.12] md:text-[2.75rem]">{solution.title}</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-deep-foreground/70">{solution.text}</p>
            <div className="mt-8 rounded-2xl border border-deep-foreground/12 bg-deep-foreground/[0.04] p-6">
              <p className="text-sm leading-relaxed text-deep-foreground/70">{solution.disclaimer}</p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {solution.features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-deep-foreground/12 bg-deep-foreground/[0.04] p-6">
                <span aria-hidden="true" className="block h-px w-8 bg-gold/70" />
                <h3 className="mt-4 font-serif text-lg">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-deep-foreground/60">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
