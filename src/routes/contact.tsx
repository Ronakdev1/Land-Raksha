import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageIntro } from "../components/page-intro";
import { PropertyEnquiryForm } from "../components/property-enquiry-form";
import { contact } from "../lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Land Raksha" },
      {
        name: "description",
        content:
          "Call, message on WhatsApp or email Land Raksha to arrange an inspection of your land or property in Hyderabad or Telangana.",
      },
      { property: "og:title", content: "Contact Us — Land Raksha" },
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
  { label: "Call us", value: contact.phone, href: contact.phoneHref, icon: Phone },
  { label: "WhatsApp", value: "Send us a message", href: contact.whatsappHref, icon: MessageCircle },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: Mail },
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
            {ways.map((way) => (
              <a
                key={way.label}
                href={way.href}
                target={way.label === "WhatsApp" ? "_blank" : undefined}
                rel="noreferrer"
                className="rounded-2xl border border-border bg-card p-7 transition-colors hover:border-gold"
              >
                <way.icon aria-hidden="true" className="h-5 w-5 text-gold" />
                <p className="mt-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">{way.label}</p>
                <p className="mt-3 break-words text-lg font-semibold">{way.value}</p>
              </a>
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
            <PropertyEnquiryForm />
            <div className="grid gap-5">
              <div className="rounded-2xl border border-border bg-secondary p-7">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Reach us</p>
                <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    {contact.name}
                    <br />
                    {contact.address.line1}
                    <br />
                    {contact.address.line2}
                    <br />
                    {contact.address.city}
                    <br />
                    {contact.address.country}
                  </span>
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-secondary p-7">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Opening hours</p>
                <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                  <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  {contact.hours}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-secondary p-7">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Have this ready when you write</p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
