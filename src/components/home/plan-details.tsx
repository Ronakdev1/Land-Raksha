import { planDetails } from "../../lib/content";

const blocks = [
  { title: "What each inspection includes", items: planDetails.inspection },
  { title: "Reports you receive", items: planDetails.reports },
  { title: "Maintenance expenses not included", items: planDetails.excluded },
  { title: "Charged separately", items: planDetails.extra },
];

export function PlanDetails() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-5 pb-16">
        <div className="rounded-3xl border border-gold/40 bg-gold/10 p-7 md:p-9">
          <h2 className="font-serif text-2xl">Physical visits vs monthly updates</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed">{planDetails.visitsVsUpdates}</p>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {blocks.map((block) => (
            <div key={block.title} className="rounded-2xl border border-border bg-card p-7">
              <h2 className="text-lg font-semibold">{block.title}</h2>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
