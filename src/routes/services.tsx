import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { services } from "../lib/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Land Raksha" },
      { name: "description", content: "Inspections, encroachment protection, tenant management, rent collection, maintenance and paperwork." },
      { property: "og:title", content: "Services — Land Raksha" },
      { property: "og:description", content: "Inspections, encroachment protection, tenant management, rent collection, maintenance and paperwork." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageIntro eyebrow="Services" title="Care for every kind of property." text="Open plots, farmland, apartments and independent houses — pick what you need, or let us handle it all." />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <div key={s.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-lg border border-border bg-card p-7">
              <span className="font-serif text-3xl text-accent">0{i + 1}</span>
              <div className="min-w-0">
                <h2 className="text-xl font-semibold">{s.title}</h2>
                <p className="mt-2 text-muted-foreground">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/contact" className="inline-block rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90">Ask for a quote</Link>
        </div>
      </section>
    </>
  );
}
