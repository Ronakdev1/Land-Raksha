import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { Process } from "../components/home/process";
import { SampleReport } from "../components/home/sample-report";
import { Modes } from "../components/home/modes";
import { CtaBand } from "../components/home/cta-band";
import { solution } from "../lib/content";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — Land Raksha" },
      {
        name: "description",
        content:
          "Six steps from registering your property to receiving GPS-tagged inspection reports: register, choose a plan, onboard, visits, reports, oversight.",
      },
      { property: "og:title", content: "How it works — Land Raksha" },
      {
        property: "og:description",
        content: "A short onboarding, then a predictable rhythm of visits and reports for the rest of the year.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorks,
});

const promises = [
  {
    title: "We tell you what we cannot do",
    body: "We never describe a photograph as tamper-proof proof of presence, and we never promise that a property cannot be occupied.",
  },
  {
    title: "We tell you the truth on schedule",
    body: "Someone reliable will look, record and report on the date your plan says — including when there is nothing to report.",
  },
  {
    title: "You approve paid work first",
    body: "Maintenance is quoted in writing and only starts after you say yes. Nothing is commissioned on your behalf silently.",
  },
];

function HowItWorks() {
  return (
    <>
      <PageIntro
        eyebrow="How it works"
        title="From registration to your first report."
        text="A short onboarding, then a predictable rhythm of visits and reports for the rest of the year."
      />
      <Process heading={false} />
      <SampleReport />
      <Modes />
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-20">
          <div className="grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-start">
            <div>
              <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
                <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
                What we promise
              </p>
              <h2 className="mt-5 font-serif text-3xl leading-tight">Written terms, not verbal assurances.</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{solution.text}</p>
            </div>
            <div className="grid gap-5">
              {promises.map((p) => (
                <div key={p.title} className="rounded-2xl border border-border bg-card p-7">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Ready to put your property on a schedule?" />
    </>
  );
}
