import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "../components/legal-page";
import { contact } from "../lib/site";

export const Route = createFileRoute("/cancellation-refund")({
  head: () => ({
    meta: [
      { title: "Cancellation & Refund Policy — Land Raksha" },
      {
        name: "description",
        content: "How to cancel a Land Raksha annual plan or additional service, and when a refund may be considered.",
      },
      { property: "og:title", content: "Cancellation & Refund Policy — Land Raksha" },
      {
        property: "og:description",
        content: "Cancellation and refund rules for Land Raksha annual plans and separately approved property work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CancellationRefund,
});

function CancellationRefund() {
  return (
    <LegalPage
      eyebrow="Cancellation & Refund"
      title="A fair, written process."
      intro="This policy applies to Land Raksha annual protection plans and separately approved property services. Nothing here removes a right or remedy you have under applicable law."
      sections={[
        {
          h: "How to request cancellation",
          p: (
            <>
              Email <a href={`mailto:${contact.email}`} className="text-forest underline underline-offset-4">{contact.email}</a>{" "}
              or WhatsApp <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="text-forest underline underline-offset-4">{contact.phone}</a>{" "}
              with your name, property location, plan name and reason for cancellation. We will confirm receipt and tell you whether any inspection or additional work is already scheduled or underway.
            </>
          ),
        },
        {
          h: "7-day cancellation window",
          p: "You may request a full refund of the annual plan fee within 7 calendar days of payment, provided no inspection, document review or other chargeable work has started and no non-recoverable cost has been incurred with your approval. We will confirm eligibility and the refund amount in writing, including any applicable statutory tax treatment.",
        },
        {
          h: "After 7 days or after work begins",
          p: "After the 7-day window, or once an inspection, document review, property assistance or other chargeable work has begun, there is no automatic refund for cancelling the remaining plan. You may still ask us to stop future visits. We will review any request for a full or partial refund case by case, considering work completed, visits scheduled, costs incurred and the reason for cancellation.",
        },
        {
          h: "Additional services and vendor work",
          p: "Approved maintenance, repairs, materials, vendor charges, government fees and other third-party costs are separate from the annual plan. They are not refundable once incurred, committed or paid to a third party, except where the vendor or applicable law provides a refund. Cancellation may not cancel work already ordered or completed.",
        },
        {
          h: "Rescheduling instead of cancellation",
          p: "If access, weather, safety or another genuine issue prevents a visit, contact us as early as possible. We will normally offer a replacement date rather than treat a postponed visit as a cancellation. Repeated access failures may require the schedule to be re-agreed.",
        },
        {
          h: "Cancellation by Land Raksha",
          p: "We may stop or cancel a service where a property is outside our service capability, access is unsafe, information supplied is materially false, unlawful activity is requested, or payment remains due. Where we cancel for our own convenience and not because of a breach, we will provide a fair refund for the unused portion after accounting for work completed and approved non-recoverable costs.",
        },
        {
          h: "Approved refunds",
          p: "We will confirm the approved amount and how it will be returned. Refunds are normally sent through the original payment method or another method agreed with the payer. Bank and payment-provider processing times can vary; we are not responsible for delays after the refund has been initiated.",
        },
        {
          h: "Plan changes and non-transferability",
          p: "An annual plan is registered to one property and cannot automatically be transferred to another property or owner. Contact us before a sale or property change so we can review whether the remaining service can be adjusted. Plan upgrades or changes take effect only after written confirmation and any applicable payment.",
        },
        {
          h: "Questions and concerns",
          p: (
            <>
              If you believe a charge or refund decision is wrong, contact us with the supporting details so we can review it. This policy should be read with our{" "}
              <Link to="/terms" className="text-forest underline underline-offset-4">Terms & Conditions</Link>{" "}
              and <Link to="/disclaimer" className="text-forest underline underline-offset-4">Disclaimer</Link>.
            </>
          ),
        },
      ]}
    />
  );
}
