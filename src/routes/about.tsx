import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { Audiences } from "../components/home/audiences";
import { Reasons } from "../components/home/reasons";
import { Testimonials } from "../components/home/testimonials";
import { FounderNote } from "../components/home/founder-note";
import { CtaBand } from "../components/home/cta-band";
import { solution } from "../lib/content";
import fieldImg from "../assets/field-visit.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Land Raksha" },
      {
        name: "description",
        content:
          "Land Raksha is a documented land and property monitoring service for owners who cannot be on site, across Hyderabad and Telangana.",
      },
      { property: "og:title", content: "About Us — Land Raksha" },
      {
        property: "og:description",
        content: "Not a security agency and not a broker: scheduled visits, fixed viewpoints, honest reports.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  {
    title: "Documented, never verbal",
    body: "Every visit produces a dated report with photographs. If it is not in the report, it did not happen.",
  },
  {
    title: "Honest about limits",
    body: "We state what GPS-tagged photographs can and cannot prove, so you are never misled by your own evidence.",
  },
  {
    title: "Local and reachable",
    body: "A named field executive for your property and a team you can call by phone or WhatsApp during working hours.",
  },
];

function About() {
  return (
    <>
      <PageIntro
        eyebrow="About us"
        title="Raksha means protection."
        text="We started Land Raksha for families who own land back home but live in another city or another country — and worry about it every day."
      />
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-20">
          <div className="grid gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center">
            <div>
              <p className="max-w-xl font-serif text-2xl leading-relaxed md:text-[1.75rem]">
                Land is often a family's biggest asset, and the easiest to lose to neglect, encroachment or a careless
                caretaker. We act as your documented eyes and hands on the ground.
              </p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">{solution.text}</p>
              <div className="mt-8 rounded-2xl border border-border bg-secondary p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">{solution.disclaimer}</p>
              </div>
            </div>
            <img
              src={fieldImg}
              alt="A Land Raksha field executive photographing a plot boundary with a smartphone"
              className="aspect-[4/3] w-full rounded-3xl border border-border object-cover"
            />
          </div>
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-border bg-card p-7">
                <span aria-hidden="true" className="block h-px w-8 bg-gold/70" />
                <h2 className="mt-4 text-lg font-semibold">{value.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Audiences />
      <Reasons />
      <Testimonials />
      <FounderNote />
      <CtaBand />
    </>
  );
}
