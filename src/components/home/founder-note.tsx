import { founderNote } from "../../lib/content";
import { BusinessCredentials } from "../business-credentials";
import { Eyebrow } from "../eyebrow";

export function FounderNote() {
  return (
    <section className="bg-background" aria-labelledby="founder-note-title">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <div className="mx-auto max-w-4xl rounded-3xl border border-gold/25 bg-card p-8 md:p-12">
          <Eyebrow>A personal commitment</Eyebrow>
          <h2 id="founder-note-title" className="mt-5 font-serif text-3xl md:text-4xl">{founderNote.title}</h2>
          <blockquote className="mt-8 border-l-2 border-gold/50 pl-6">
            <p className="font-serif text-xl leading-relaxed md:text-2xl">“{founderNote.quote}”</p>
            <footer className="mt-6 text-sm font-semibold text-foreground">{founderNote.attribution}</footer>
          </blockquote>
          <p className="mt-4 text-xs text-muted-foreground">{founderNote.note}</p>
          <div className="mt-10 border-t border-border pt-7 text-muted-foreground">
            <BusinessCredentials />
          </div>
        </div>
      </div>
    </section>
  );
}