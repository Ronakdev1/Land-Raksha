import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { CtaBand } from "../components/home/cta-band";
import { contact } from "../lib/site";
import { areas } from "../lib/content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact us — Land Raksha" },
      {
        name: "description",
        content:
          "Call, message on WhatsApp or email Land Raksha to arrange an inspection of your land or property in Hyderabad or Telangana.",
      },
      { property: "og:title", content: "Contact us — Land Raksha" },
      {
        property: "og:description",
        content: "Tell us your survey number and village, and we will tell you honestly whether we can serve it now.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const ways = [
  { label: "Call us", value: contact.phone, href: contact.phoneHref },
  { label: "WhatsApp", value: "Send us a message", href: contact.whatsappHref },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
];

const details = [
  "Property type: open plot, farmland, house or villa",
  "Location: village, mandal and district, plus survey number if you have it",
  "How often you want the property inspected",
  "Anything you already suspect needs attention",
];

function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="Contact us"
        title="Talk to our team first."
        text="Tell us where your property is and what you are worried about. We will tell you honestly whether we can serve it now."
      />
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-20">
          <div className="grid gap-5 md:grid-cols-3">
            {ways.map((w) => (
              <a
                key={w.label}
                href={w.href}
                target={w.label === "WhatsApp" ? "_blank" : undefined}
                rel="noreferrer"
                className="rounded-2xl border border-border bg-card p-7 transition-colors hover:border-gold"
              >
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">{w.label}</p>
                <p className="mt-3 text-lg font-semibold break-words">{w.value}</p>
              </a>
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-secondary p-7">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Office</p>
              <p className="mt-3 font-semibold">{contact.office}</p>
              <p className="mt-1 text-sm text-muted-foreground">{contact.hours}</p>
              <p className="mt-4 text-sm text-muted-foreground">
                Serving {areas.map((a) => a.name).join(", ")}.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-secondary p-7">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">
                Have this ready when you write
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {details.map((d) => (
                  <li key={d} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Your land is valuable. Make sure it is looked after." />
    </>
  );
}
