import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "../components/legal-page";
import { contact } from "../lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Land Raksha" },
      {
        name: "description",
        content: "Terms for Land Raksha property inspections, monthly and yearly protection plans, reports and additional services.",
      },
      { property: "og:title", content: "Terms & Conditions — Land Raksha" },
      {
        property: "og:description",
        content: "Plain-language terms for Land Raksha property monitoring, protection plans and owner responsibilities.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage
      eyebrow="Terms & Conditions"
      title="Simple, written terms."
      intro="These terms apply when you use the Land Raksha website, enquire about a service, or subscribe to a protection plan. Please read them before confirming a plan."
      sections={[
        {
          h: "Our service",
          p: "Land Raksha provides scheduled physical inspections, visible-condition observations, GPS-tagged photographs, reports and local coordination for land and property. We are a monitoring and coordination service, not a security agency, property broker, law firm or title-verification service.",
        },
        {
          h: "Enquiries and plan confirmation",
          p: "An enquiry, WhatsApp message or sample report does not create a subscription. A plan begins only after we confirm service availability, the property, selected plan, billing option, payment and onboarding schedule with you. Each plan covers one property; annual plans run for twelve months from the confirmed onboarding date unless we agree otherwise in writing.",
        },
        {
          h: "Plans, prices and payment",
          points: [
            "Basic Raksha: ₹8,999 a year, or ₹999 a month billed quarterly at ₹2,997, for 6 physical inspections a year.",
            "Active Raksha: ₹14,999 a year, or ₹1,599 a month, for 12 physical inspections a year.",
            "Premium Raksha: ₹23,999 a year, or ₹2,499 a month, for 24 physical inspections a year.",
            "One-Time Trial Inspection: ₹1,999 for one physical visit; the full fee is credited when you upgrade to an annual plan within 14 days.",
            "Prices are exclusive of GST and any separately approved third-party or government charges.",
            "Payment is arranged directly after plan confirmation; this website does not process card payments.",
          ],
        },
        {
          h: "Your responsibilities",
          points: [
            "Provide accurate contact, ownership or authority, property, survey and access details.",
            "Tell us about known disputes, occupants, hazards, restricted access or special instructions before a visit.",
            "Arrange any permission, key, gate access or representative needed for an agreed inspection.",
            "Review reports promptly and obtain legal, surveying, engineering or other professional advice when needed.",
          ],
        },
        {
          h: "Inspections and reporting",
          p: "Visits follow the agreed schedule and cover visible conditions reasonably observable at the time. We may reschedule because of weather, safety, access, illness, travel disruption or other circumstances outside our reasonable control, and will arrange a replacement visit. We aim to inform you of an issue observed during a visit within 24 hours of that visit; this is a service target, not round-the-clock monitoring.",
        },
        {
          h: "Photographs and sample reports",
          p: "GPS coordinates, accuracy and timestamps are device-generated records. Photographs and reports document what our field executive observed; they are not tamper-proof legal evidence or a guarantee about conditions between visits. Sample reports and sample property details on this website are illustrative only.",
        },
        {
          h: "Document and EC monitoring",
          p: "Where included, Encumbrance Certificate checks use available records for the agreed period and are shared for your review. An EC or our observations do not prove clear title, establish ownership, reveal every transaction or replace advice from a qualified property lawyer.",
        },
        {
          h: "Additional work and third parties",
          p: "Maintenance, repairs, cleaning, materials, vendor charges, surveyor fees, government fees and additional visits are not included unless expressly listed in your written plan. We share applicable charges and begin chargeable additional work only after your approval. Third-party vendors are responsible for their work, permissions, workmanship and compliance; please review their quotation before approval.",
        },
        {
          h: "No encroachment or loss guarantee",
          p: "We cannot guarantee that encroachment, trespass, occupation, theft, damage or another incident will not occur, or that every issue will be visible during a visit. Our role is to look, record and report so that you can decide what action to take.",
        },
        {
          h: "Cancellation and refunds",
          p: (
            <>
              Cancellation requests and any applicable refunds are governed by our{" "}
              <Link to="/cancellation-refund" className="text-forest underline underline-offset-4">Cancellation & Refund policy</Link>.
              {" "}Nothing in these terms limits a right or remedy that applicable law does not allow us to exclude.
            </>
          ),
        },
        {
          h: "Website use and intellectual property",
          p: "Do not misuse the website, submit false or unlawful information, interfere with its operation, or attempt unauthorised access. Land Raksha’s branding, website content and original reports may not be copied for commercial use without permission, although you may use your own property reports for your property matters.",
        },
        {
          h: "Responsibility and consumer rights",
          p: "We will use reasonable care and skill. To the extent permitted by law, we are not responsible for indirect losses, conditions not reasonably visible during an inspection, events between visits, inaccurate information supplied to us, or unauthorised third-party acts. Nothing in these terms excludes liability that cannot lawfully be excluded or limits your statutory consumer rights.",
        },
        {
          h: "Changes, governing law and contact",
          p: (
            <>
              We may update these terms for future subscriptions and will publish the current version here. Changes do not reduce an active plan’s agreed inspection count without your consent. These terms are governed by the laws of India and, subject to applicable consumer law, the courts at Hyderabad, Telangana have jurisdiction. Questions can be sent to{" "}
              <a href={`mailto:${contact.email}`} className="text-forest underline underline-offset-4">{contact.email}</a>{" "}
              or discussed by calling <a href={contact.phoneHref} className="text-forest underline underline-offset-4">{contact.phone}</a>. See also our{" "}
              <Link to="/privacy" className="text-forest underline underline-offset-4">Privacy Policy</Link> and{" "}
              <Link to="/disclaimer" className="text-forest underline underline-offset-4">Disclaimer</Link>.
            </>
          ),
        },
      ]}
    />
  );
}
