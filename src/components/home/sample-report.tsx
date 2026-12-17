import { SectionHeading } from "../section-heading";
import { whatsappMessageHref } from "../../lib/site";

const checks = [
  "Boundary stones and markers",
  "Fencing, gates and walls",
  "Encroachment or dumping",
  "Vegetation and access route",
  "Standing water and drainage",
  "GPS and timestamp recorded",
];

export function SampleReport() {
  return (
    <section id="sample-report" className="scroll-mt-24 bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-20 pb-14 md:grid-cols-2 md:items-center md:pt-24 md:pb-16">
        <div>
          <SectionHeading
            eyebrow="Sample inspection report"
            title="See exactly what you receive after every visit."
            text="Each inspection ends with a branded Land Raksha report: GPS coordinates with their accuracy, the date and time of the visit, and every checklist item marked with what our field executive found."
          />
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            The sample uses illustrative details. Coordinates are recorded by the field device and reflect its accuracy at the time of capture.
          </p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-lg md:p-8">
          <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
            <div>
              <p className="font-serif text-lg font-bold">
                Land <span className="text-gold">Raksha</span>
              </p>
              <p className="text-xs text-muted-foreground">Property Inspection Report · Sample</p>
            </div>
            <span className="rounded-full bg-forest px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-forest-foreground">
              PDF
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">GPS location</p>
              <p className="mt-1 font-mono text-sm">17.4126° N, 78.4071° E</p>
              <p className="text-xs text-muted-foreground">Accuracy ±4 m</p>
            </div>
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Timestamp</p>
              <p className="mt-1 font-mono text-sm">12 Dec 2026 · 10:42 IST</p>
              <p className="text-xs text-muted-foreground">Visit 4 of 12</p>
            </div>
          </div>
          <ul className="mt-5 space-y-2.5">
            {checks.map((c) => (
              <li key={c} className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-3">
                  <span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-[0.7rem] text-forest-foreground">
                    ✓
                  </span>
                  {c}
                </span>
                <span className="text-xs text-muted-foreground">No concerns</span>
              </li>
            ))}
          </ul>
          <a
            href={whatsappMessageHref("Hi Land Raksha, I would like to request the full Sample Inspection Report PDF.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => window.__lovableEvents?.track?.("project.cta_clicked", { cta: "sample_pdf" })}
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-deep px-6 py-3 text-sm font-semibold text-deep-foreground transition-colors hover:bg-deep/90"
          >
            Request Sample PDF on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
