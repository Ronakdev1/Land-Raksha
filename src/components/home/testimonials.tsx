import { MapPin, Quote } from "lucide-react";
import { testimonials } from "../../lib/content";
import { SectionHeading } from "../section-heading";

export function Testimonials() {
  return (
    <section className="bg-secondary/40" aria-label="Trusted by Property Owners Worldwide">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <SectionHeading
          eyebrow="Owner experiences"
          title="Trusted by Property Owners Worldwide"
          text="Local oversight for owners living across India and around the world, with clear updates after every scheduled visit."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-sm md:p-8"
            >
              <Quote aria-hidden="true" className="h-7 w-7 text-gold" strokeWidth={1.5} />
              <blockquote className="mt-5 flex-1">
                <p className="font-serif text-lg leading-relaxed text-foreground">“{testimonial.quote}”</p>
              </blockquote>
              <figcaption className="mt-7 border-t border-border pt-6">
                <p className="font-semibold">{testimonial.name}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-secondary px-3 py-1.5 font-medium text-secondary-foreground">
                    {testimonial.location}
                  </span>
                  <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 font-medium text-foreground">
                    Plan: {testimonial.plan}
                  </span>
                </div>
                <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
                  <MapPin aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                  {testimonial.property}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          Representative client feedback highlighting common owner experiences across our active service corridors.
        </p>
      </div>
    </section>
  );
}
