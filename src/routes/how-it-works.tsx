import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — Land Raksha" },
      { name: "description", content: "Four simple steps from your first call to monthly reports on your property." },
      { property: "og:title", content: "How it works — Land Raksha" },
      { property: "og:description", content: "Four simple steps from your first call to monthly reports on your property." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorks,
});

const steps = [
  { title: "Tell us about your property", body: "Share the location, size and documents over a call or WhatsApp." },
  { title: "Free site visit", body: "Our field officer visits, photographs the boundaries and checks for any issues." },
  { title: "Choose your plan", body: "We suggest the services your property needs, with a clear yearly fee." },
  { title: "Relax with regular reports", body: "Get photo reports, rent statements and alerts — and one person to call anytime." },
];

function HowItWorks() {
  return (
    <>
      <PageIntro eyebrow="How it works" title="From first call to peace of mind." text="No running to the site, no chasing caretakers. Here's what working with us looks like." />
      <section className="mx-auto max-w-3xl px-5 py-16">
        <ol className="space-y-10 border-l-2 border-border pl-8">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="absolute -left-[3.05rem] flex h-9 w-9 items-center justify-center rounded-full bg-accent font-serif text-accent-foreground">{i + 1}</span>
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
        <Link to="/contact" className="mt-12 inline-block rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90">Start with step one</Link>
      </section>
    </>
  );
}
