import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { contact } from "../lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Land Raksha" },
      { name: "description", content: "Call, WhatsApp or email Land Raksha to book a free property check." },
      { property: "og:title", content: "Contact — Land Raksha" },
      { property: "og:description", content: "Call, WhatsApp or email Land Raksha to book a free property check." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const ways = [
    { label: "Call us", value: contact.phone, href: contact.phoneHref },
    { label: "WhatsApp", value: "Send us a message", href: contact.whatsappHref },
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  ];
  return (
    <>
      <PageIntro eyebrow="Contact" title="Book your free property check." text="Tell us where your property is and we'll arrange a visit within the week." />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-3">
        {ways.map((w) => (
          <a key={w.label} href={w.href} target={w.label === "WhatsApp" ? "_blank" : undefined} rel="noreferrer" className="rounded-lg border border-border bg-card p-7 transition-colors hover:border-primary">
            <p className="text-sm uppercase tracking-widest text-accent">{w.label}</p>
            <p className="mt-3 text-lg font-semibold break-words">{w.value}</p>
          </a>
        ))}
        <div className="rounded-lg bg-secondary p-7 md:col-span-3">
          <p className="font-semibold">Office</p>
          <p className="mt-1 text-muted-foreground">{contact.office} · Mon–Sat, 9:30 am – 6:30 pm</p>
        </div>
      </section>
    </>
  );
}
