import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { ServicesGrid } from "../components/home/services-grid";
import { services, visitChecklist } from "../lib/content";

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
          "Scheduled land and property monitoring, with additional maintenance, assistance and document services where feasible.",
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
        title="Land and property monitoring, done properly."
        text="Our primary services are scheduled land and property monitoring. Additional services are available where they help, subject to location and feasibility."
      />
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 pt-12">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">Primary services</p>
        </div>
      </section>
      <ServicesGrid heading={false} requestLinks items={services.slice(0, 2)} />
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">Additional services</p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Available subject to location and feasibility, with separate charges where applicable. We do not provide
            legal advice or title verification, and no service can guarantee that encroachment will be prevented.
          </p>
        </div>
      </section>
      <ServicesGrid heading={false} requestLinks items={services.slice(2)} offset={2} />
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
    </>
  );
}
