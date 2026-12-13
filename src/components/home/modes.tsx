import { modes } from "../../lib/content";
import { contact } from "../../lib/site";
import { CtaLink } from "../cta";
import { SectionHeading } from "../section-heading";

const actions = {
  enquire: { href: contact.whatsappEnquireHref },
  register: { href: contact.whatsappRegisterHref },
  subscribe: { to: "/plans" as const },
};

export function Modes({ heading = true }: { heading?: boolean }) {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        {heading ? (
          <SectionHeading
            eyebrow="How to start"
            title="Enquire, register, subscribe."
            text="There is no portal to sign up for. You tell us about your property on WhatsApp, phone or email, and our team handles the rest from there."
          />
        ) : null}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {modes.map((m) => {
            const action = actions[m.key];
            return (
              <div key={m.key} className="flex flex-col rounded-2xl border border-border bg-card p-7">
                <span className="font-serif text-2xl text-gold">{m.step}</span>
                <h3 className="mt-4 text-lg font-semibold">{m.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground/80">{m.note}</p>
                <div className="mt-6">
                  {"to" in action ? (
                    <CtaLink
                      to={action.to}
                      variant="deep"
                      className="w-full"
                      onClick={() => window.__lovableEvents?.track?.("project.cta_clicked", { cta: m.key })}
                    >
                      {m.cta}
                    </CtaLink>
                  ) : (
                    <CtaLink
                      href={action.href}
                      variant="deep"
                      className="w-full"
                      onClick={() => window.__lovableEvents?.track?.("project.cta_clicked", { cta: m.key })}
                    >
                      {m.cta}
                    </CtaLink>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Prefer to talk?{" "}
          <a href={contact.phoneHref} className="font-semibold text-foreground underline decoration-gold underline-offset-4">
            Call {contact.phone}
          </a>{" "}
          or write to{" "}
          <a href={`mailto:${contact.email}`} className="font-semibold text-foreground underline decoration-gold underline-offset-4">
            {contact.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
