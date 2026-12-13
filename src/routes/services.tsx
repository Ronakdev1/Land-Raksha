import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { services, visitChecklist } from "../lib/content";
import { CtaBand } from "../components/home/cta-band";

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
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-20">
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((s, i) => (
              <div key={s.id} className="rounded-3xl border border-border bg-card p-8 md:p-10">
                <div className="flex items-start justify-between gap-6">
                  <h2 className="font-serif text-2xl">{s.title}</h2>
                  <span className="font-serif text-2xl text-gold/70">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                <ul className="mt-6 space-y-2 border-t border-border pt-5 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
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
              {visitChecklist.map((c) => (
                <li key={c} className="rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed">
                  {c}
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
