import { createFileRoute, Link } from "@tanstack/react-router";
import { services } from "../lib/services";
import { contact } from "../lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Land Raksha — Your land, watched over" },
      { name: "description", content: "Property protection and management for landowners: inspections, encroachment protection, tenants, rent and paperwork." },
      { property: "og:title", content: "Land Raksha — Your land, watched over" },
      { property: "og:description", content: "Property protection and management for landowners near and far." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "Monthly", label: "photo reports" },
  { value: "24 hrs", label: "response to trespass" },
  { value: "1 contact", label: "for everything" },
];

function Index() {
  return (
    <>
      <section className="contour-bg relative overflow-hidden bg-deep text-deep-foreground">
        <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Property management</p>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.05] md:text-7xl">Your land, watched over while you're away.</h1>
          <p className="mt-6 max-w-xl text-lg opacity-85">Land Raksha inspects, protects and manages your plots, homes and farmland — so you never worry about encroachment, tenants or paperwork again.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact" className="rounded-md bg-accent px-6 py-3 font-medium text-accent-foreground hover:bg-accent/90">Get a free property check</Link>
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="rounded-md border border-deep-foreground/30 px-6 py-3 font-medium hover:bg-deep-foreground/10">Chat on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-border px-5">
          {stats.map((s) => (
            <div key={s.label} className="py-8 text-center">
              <p className="font-serif text-2xl md:text-3xl">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground md:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-lg font-serif text-4xl">Everything your property needs, handled by one team.</h2>
          <Link to="/services" className="font-medium text-primary underline-offset-4 hover:underline">All services →</Link>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {services.map((s, i) => (
            <div key={s.title} className="bg-card p-7">
              <span className="font-serif text-sm text-accent">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center">
          <blockquote className="font-serif text-2xl leading-snug md:text-3xl">
            “I live abroad and my plot in Shamshabad was always on my mind. Now I get photos every month and I sleep easy.”
            <footer className="mt-5 font-sans text-sm text-muted-foreground">— A landowner in Dubai (sample review)</footer>
          </blockquote>
          <div className="rounded-lg bg-card p-8 shadow-sm">
            <h3 className="font-serif text-2xl">Start with a free check</h3>
            <p className="mt-2 text-muted-foreground">We visit your property, photograph the boundaries and tell you exactly what it needs — no charge, no obligation.</p>
            <Link to="/contact" className="mt-6 inline-block rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-primary/90">Book a visit</Link>
          </div>
        </div>
      </section>
    </>
  );
}
