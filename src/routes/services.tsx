import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { ServicesGrid } from "../components/home/services-grid";
import { CtaBand } from "../components/home/cta-band";
import { visitChecklist } from "../lib/content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — Land Raksha" },
      {
        name: "description",
        content:
          "Land and property monitoring, maintenance coordination, property assistance, and document and encumbrance monitoring in Hyderabad and Telangana.",
      },
      { property: "og:title", content: "Our Services — Land Raksha" },
      {
        property: "og:description",
        content:
          "Five services, one accountable team: scheduled inspections, documented reports, encumbrance checks and verified local coordination.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageIntro
        eyebrow="Our services"
        title="Five services, one accountable team."
        text="Each service is delivered by our own verified field executives and documented in your inspection report, so nothing depends on a verbal update."
      />
      <ServicesGrid heading={false} requestLinks />
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-20">
          <div className="grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-start">
            <div>
              <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
                <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
                Every visit
              </p>
              <h2 className="mt-5 font-serif text-3xl leading-tight">What every visit covers.</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                The same checklist on every visit, so reports from one month can be compared with the next.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {visitChecklist.map((item) => (
                <li key={item} className="rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand title="Not sure which service your property needs?" />
    </>
  );
}
