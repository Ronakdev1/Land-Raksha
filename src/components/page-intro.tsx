export function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="contour-bg bg-deep text-deep-foreground">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg opacity-85">{text}</p>
      </div>
    </section>
  );
}
