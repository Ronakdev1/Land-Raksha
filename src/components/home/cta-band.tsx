import { tagline } from "../../lib/site";
import { CtaLink } from "../cta";
import { Eyebrow } from "../eyebrow";

export function CtaBand({
  title = "Your land is valuable. Make sure it is looked after.",
  cta = true,
}: {
  title?: string;
  cta?: boolean;
}) {
  return (
    <section className="contour-bg bg-deep text-deep-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 text-center md:py-24">
        <div className="flex justify-center">
          <Eyebrow>{tagline}</Eyebrow>
        </div>
        <h2 className="mx-auto mt-6 max-w-2xl font-serif text-3xl leading-tight md:text-5xl">{title}</h2>
        {cta ? (
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <CtaLink to="/plans" variant="solid">
              Protect my property
            </CtaLink>
            <CtaLink to="/contact" variant="outlineLight">
              Talk to our team first
            </CtaLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}
