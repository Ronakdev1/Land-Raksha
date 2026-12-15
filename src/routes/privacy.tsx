import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "../components/legal-page";
import { contact } from "../lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Land Raksha" },
      {
        name: "description",
        content: "How Land Raksha collects, uses, stores and protects enquiry, property and inspection information.",
      },
      { property: "og:title", content: "Privacy Policy — Land Raksha" },
      {
        property: "og:description",
        content: "How Land Raksha handles your contact details, property information, inspection reports and website analytics.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <LegalPage
      eyebrow="Privacy Policy"
      title="Your details stay private."
      intro="This policy explains what Land Raksha collects when you contact us or subscribe to a service, why we use it, and the choices you have."
      sections={[
        {
          h: "Information we collect",
          p: "We collect information you choose to provide and limited technical information about website visits. You do not need an account or customer portal to contact us.",
          points: [
            "Your name, telephone or WhatsApp number, email address if you provide it, and city or country.",
            "Property location or mandal, property type, survey number, documents, photographs and messages you share.",
            "Your plan, inspection schedule, field observations, GPS-tagged photographs, reports and service correspondence.",
            "Payment and subscription records needed to confirm your plan. We do not collect card payments through this website.",
          ],
        },
        {
          h: "How we use your information",
          points: [
            "To answer enquiries, confirm whether we can serve a property and prepare a suitable plan.",
            "To register a property, schedule inspections, coordinate approved work and deliver photographs and reports.",
            "To maintain service records, handle support or cancellation requests, meet accounting obligations and protect our legitimate business interests.",
            "To understand which website pages and calls to action visitors use, and to keep the website reliable and secure.",
          ],
        },
        {
          h: "When we share information",
          p: "We do not sell or rent your personal information. We share only what is needed with authorised Land Raksha personnel, assigned field staff, service providers that operate our website and communications, and vendors you approve for property work. We may also disclose information when required by law or to protect the rights and safety of you, us or others.",
        },
        {
          h: "WhatsApp, telephone and email",
          p: "If you contact us through WhatsApp, telephone or email, that provider processes your communications under its own terms and privacy policy. Choosing WhatsApp may open WhatsApp with a pre-filled message; nothing is sent until you choose to send it. Please avoid sharing original documents or sensitive identity information unless our team specifically needs it for an agreed service.",
        },
        {
          h: "Photographs, documents and reports",
          p: "Inspection photographs and reports are used to provide your service and maintain the property’s condition history. We share them with you and anyone you authorise. GPS coordinates, accuracy and timestamps describe device records and are not represented as tamper-proof legal evidence.",
        },
        {
          h: "Lovable visitor analytics",
          p: (
            <>
              <p>
                Lovable’s analytics uses no cookies, stores nothing on your device, does not keep IP addresses and does not identify you. Lovable collects this data for us.{" "}
                <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer" className="text-forest underline underline-offset-4">
                  Lovable’s privacy policy
                </a>{" "}
                explains how it handles it.
              </p>
              <p className="mt-3">
                On this site it records pages visited, where visitors came from, country, browser, operating system and device type, time on page, page speed, errors, clicks, and our own button events such as enquiry, plan and sample-PDF clicks. Detailed data is kept for 90 days and daily summaries for a year.
              </p>
              <p className="mt-3">
                We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and does not identify you.
              </p>
            </>
          ),
        },
        {
          h: "Hosting cookie",
          p: "Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.",
        },
        {
          h: "Storage and retention",
          p: "Enquiry and service information is stored with our website and communication providers. We keep it only as long as reasonably needed for enquiries, active services, support, dispute handling and legal or accounting obligations. When information is no longer required, we delete or anonymise it where reasonably possible.",
        },
        {
          h: "Security",
          p: "We use reasonable organisational and technical safeguards and limit access to people who need the information for their work. No online storage or transmission method is completely secure, so we cannot promise absolute security.",
        },
        {
          h: "Your choices and rights",
          p: (
            <>
              You may ask to access, correct or delete personal information we hold, or ask us to stop non-essential communications. Some records may need to be retained for an active plan or a legal obligation. Contact us at{" "}
              <a href={`mailto:${contact.email}`} className="text-forest underline underline-offset-4">
                {contact.email}
              </a>{" "}
              or call{" "}
              <a href={contact.phoneHref} className="text-forest underline underline-offset-4">
                {contact.phone}
              </a>
              .
            </>
          ),
        },
        {
          h: "Updates and related policies",
          p: (
            <>
              We may update this policy when our services or service providers change. The latest version will appear on this page. Also read our{" "}
              <Link to="/terms" className="text-forest underline underline-offset-4">Terms & Conditions</Link>,{" "}
              <Link to="/disclaimer" className="text-forest underline underline-offset-4">Disclaimer</Link> and{" "}
              <Link to="/cancellation-refund" className="text-forest underline underline-offset-4">Cancellation & Refund policy</Link>.
            </>
          ),
        },
      ]}
    />
  );
}
