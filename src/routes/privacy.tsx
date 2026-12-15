import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "../components/legal-page";
import { contact } from "../lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Land Raksha" },
      { name: "description", content: "How Land Raksha collects, uses and protects the details you share with us." },
      { property: "og:title", content: "Privacy Policy — Land Raksha" },
      { property: "og:description", content: "How Land Raksha handles your personal and property information." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <LegalPage
      eyebrow="Privacy Policy"
      title="Your details stay private."
      intro="This policy explains what information Land Raksha collects and how we use it."
      sections={[
        { h: "What we collect", p: "Your name, phone or WhatsApp number, city or country, property location and type, and any message or documents you choose to share with us." },
        { h: "How we use it", p: "Only to reply to your enquiry, provide the services you subscribe to, schedule inspections and send you reports. We do not sell your information." },
        { h: "Who can see it", p: "Your enquiry and property information are stored securely and seen only by the Land Raksha team. Nothing you share is published on this website." },
        { h: "Photographs and reports", p: "Inspection photographs and reports are shared only with you and anyone you ask us to include." },
        { h: "Your choices", p: `You can ask us to correct or delete your information at any time by writing to ${contact.email}.` },
      ]}
    />
  );
}
