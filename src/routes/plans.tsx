import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { PlanCards } from "../components/home/plan-cards";
import { PlanComparison } from "../components/home/plan-comparison";
import { PlanDetails } from "../components/home/plan-details";
import { contact } from "../lib/site";

export const Route = createFileRoute("/plans")({
  head: () => ({
    meta: [
      { title: "Protection Plans — Land Raksha" },
      {
        name: "description",
        content:
          "Annual land and property protection plans from ₹6,999 a year: 6, 12 or 24 physical inspections with GPS-tagged evidence and reports.",
      },
      { property: "og:title", content: "Protection Plans — Land Raksha" },
      {
        property: "og:description",
        content: "One annual subscription per property. A fixed number of inspections, reports and evidence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Plans,
});

const terms = [
  {
    title: "One property, one subscription",
    body: "Each plan covers a single property for twelve months from the date onboarding is complete. Multiple properties are quoted separately. Standard pricing covers properties within Hyderabad and HMDA limits; properties in outer Telangana districts are quoted separately.",
  },
  {
    title: "Prices exclude GST",
    body: "The plan price is exclusive of GST. Third-party work such as materials, vendor charges or government fees is quoted to you before it begins.",
  },
  {
    title: "No surprise charges",
    body: "Inspection visits are included in the plan. Anything outside the plan is agreed in writing with you first — never added afterwards.",
  },
];

function Plans() {
  return (
    <>
      <PageIntro
        eyebrow="Protection plans"
        title="Annual plans, clearly priced."
        text="One annual subscription per property. Every plan includes a fixed number of physical inspections, reports and evidence you can rely on."
      />
      <PlanCards heading={false} />
      <PlanComparison />
      <PlanDetails />
      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-20">
          <div className="grid gap-5 md:grid-cols-3">
            {terms.map((term) => (
              <div key={term.title} className="rounded-2xl border border-border bg-card p-7">
                <span aria-hidden="true" className="block h-px w-8 bg-gold/70" />
                <h2 className="mt-4 text-lg font-semibold">{term.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{term.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            Need something different?{" "}
            <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="font-semibold text-foreground underline underline-offset-4">
              Message us on WhatsApp
            </a>{" "}
            with your survey number and we will tell you honestly which plan fits, or whether you need none of them.
          </p>
        </div>
      </section>
    </>
  );
}
