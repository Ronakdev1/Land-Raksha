import heroImg from "../../assets/hero-plots.jpg";
import { hero, stats } from "../../lib/content";
import { CtaLink } from "../cta";
import { Eyebrow } from "../eyebrow";

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-deep text-deep-foreground">
      <img
        src={heroImg}
        alt="Aerial view of a plotted land layout near Hyderabad at golden hour"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/92 to-deep/45" />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-14 md:pt-28 md:pb-20">
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <h1 className="mt-7 max-w-3xl font-serif text-5xl leading-[1.04] md:text-7xl">
          {hero.titleLead}
          <br />
          {hero.titleTurn}
        </h1>
        <p className="mt-7 max-w-xl text-base leading-relaxed text-deep-foreground/75 md:text-lg">{hero.text}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <CtaLink to="/contact" variant="solid">
            {hero.primaryCta}
          </CtaLink>
          <CtaLink to="/plans" variant="outlineLight">
            {hero.secondaryCta}
          </CtaLink>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-y-8 border-t border-deep-foreground/15 pt-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-serif text-3xl md:text-4xl">{s.value}</p>
              <p className="mt-2 max-w-[14ch] text-xs leading-snug text-deep-foreground/55 md:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
