import type { ReactNode } from "react";
import { PageIntro } from "./page-intro";

export type LegalSection = {
  h: string;
  p?: ReactNode;
  points?: string[];
};

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageIntro eyebrow={eyebrow} title={title} text={intro} />
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-5 pt-12 pb-20">
          <p className="mb-10 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Last updated: 15 December 2026
          </p>
          <div className="space-y-9">
            {sections.map((section) => (
              <section key={section.h} aria-labelledby={`legal-${section.h.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                <h2
                  id={`legal-${section.h.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="font-serif text-xl font-semibold text-foreground"
                >
                  {section.h}
                </h2>
                {section.p ? (
                  <div className="mt-3 text-sm leading-7 text-muted-foreground">{section.p}</div>
                ) : null}
                {section.points ? (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
