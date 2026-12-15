import { PageIntro } from "./page-intro";

export function LegalPage({ eyebrow, title, intro, sections }: { eyebrow: string; title: string; intro: string; sections: { h: string; p: string }[] }) {
  return (
    <>
      <PageIntro eyebrow={eyebrow} title={title} text={intro} />
      <section className="bg-background">
        <div className="mx-auto max-w-3xl space-y-8 px-5 pt-12 pb-20">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-lg font-semibold">{s.h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
