import { faqs } from "../../lib/content";
import { SectionHeading } from "../section-heading";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 bg-background">
      <div className="mx-auto max-w-4xl px-5 py-20 md:py-24">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" text="Straight answers before you get in touch." />
        <div className="mt-10 divide-y divide-border rounded-3xl border border-border bg-card">
          {faqs.map((item) => (
            <details key={item.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {item.q}
                <span aria-hidden="true" className="text-xl text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
