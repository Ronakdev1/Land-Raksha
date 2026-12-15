import { Link } from "@tanstack/react-router";
import { services } from "../../lib/content";
import { whatsappMessageHref } from "../../lib/site";
import { CtaLink } from "../cta";
import { SectionHeading } from "../section-heading";

type Service = (typeof services)[number];

export function ServicesGrid({
  heading = true,
  requestLinks = false,
  items = services,
  offset = 0,
}: {
  heading?: boolean;
  requestLinks?: boolean;
  items?: readonly Service[];
  offset?: number;
}) {
  return (
    <section className="bg-background">
      <div className={`mx-auto max-w-7xl px-5 ${heading ? "py-20 md:py-24" : "pt-12 pb-12"}`}>
        {heading ? (
          <SectionHeading
            eyebrow="Our services"
            title="Five services, one accountable team."
            text="Each service is delivered by our own verified field executives and documented in your inspection report, so nothing depends on a verbal update."
            align="center"
          />
        ) : null}
        <div className={`grid gap-5 md:grid-cols-2 ${heading ? "mt-14" : ""}`}>
          {items.map((service, index) => (
            <article key={service.id} className="flex flex-col rounded-3xl border border-border bg-card p-8 md:p-10">
              <div className="flex items-start justify-between gap-6">
                <h2 className="font-serif text-2xl">{service.title}</h2>
                <span className="font-serif text-2xl text-gold/70">{String(offset + index + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{service.body}</p>
              <p className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold">Clear deliverables</p>
              <ul className="mt-3 flex-1 space-y-2 border-t border-border pt-5 text-sm">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {point}
                  </li>
                ))}
              </ul>
              {requestLinks ? (
                <CtaLink
                  href={whatsappMessageHref(`Hello Land Raksha, I would like to request ${service.title}. Please guide me with the next steps.`)}
                  variant="outlineDark"
                  className="mt-7 w-full"
                  onClick={() => window.__lovableEvents?.track?.("project.cta_clicked", { cta: "enquire" })}
                >
                  Request this service
                </CtaLink>
              ) : null}
            </article>
          ))}
        </div>
        {heading ? (
          <div className="mt-10">
            <Link
              to="/services"
              className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-foreground underline-offset-8 hover:underline"
            >
              See what every visit covers →
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
