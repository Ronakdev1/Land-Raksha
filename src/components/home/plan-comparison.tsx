import { plans } from "../../lib/content";
import { SectionHeading } from "../section-heading";

const rows = [
  { label: "Physical inspections each year", values: plans.map((plan) => plan.inspections) },
  { label: "Visit frequency", values: ["Every two months", "Every month", "Two visits per month"] },
  { label: "Encumbrance Certificate checks", values: ["Not included", "Bi-annual", "Bi-annual"] },
  { label: "Condition reporting", values: ["Report after each visit", "Report after each visit + monthly update", "Report after each visit + detailed monthly summary"] },
  { label: "Customer support", values: ["WhatsApp and email", "Dedicated support contact", "Priority support and quarterly review"] },
  { label: "Incident escalation", values: ["Standard notifications", "Priority issue notifications", "Priority incident escalation"] },
];

export function PlanComparison() {
  return (
    <section className="bg-background" aria-labelledby="plan-comparison-title">
      <div className="mx-auto max-w-7xl px-5 pb-20">
        <SectionHeading
          eyebrow="Compare plans"
          title="Choose the level of attention your property needs."
          text="The inspection count, document checks and support level at a glance."
        />
        <span id="plan-comparison-title" className="sr-only">Plan comparison</span>
        <div className="mt-10 overflow-x-auto rounded-3xl border border-border bg-card">
          <table className="w-full min-w-[650px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/60">
                <th scope="col" className="px-6 py-5 font-semibold">What is included</th>
                {plans.map((plan) => (
                  <th key={plan.name} scope="col" className="px-6 py-5 font-semibold">
                    {plan.name}
                    {plan.recommended ? <span className="mt-1 block text-xs font-medium text-gold">Recommended</span> : null}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-border last:border-0">
                  <th scope="row" className="px-6 py-5 font-medium text-muted-foreground">{row.label}</th>
                  {row.values.map((value, index) => (
                    <td key={`${row.label}-${plans[index]?.name ?? index}`} className="px-6 py-5">{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
