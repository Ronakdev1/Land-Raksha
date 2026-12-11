import { Eyebrow } from "./eyebrow";

export function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="contour-bg bg-deep text-deep-foreground">
      <div className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.06] md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-deep-foreground/70 md:text-lg">{text}</p>
      </div>
    </section>
  );
}
