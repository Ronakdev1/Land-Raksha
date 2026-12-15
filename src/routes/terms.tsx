import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "../components/legal-page";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Land Raksha" },
      { name: "description", content: "The terms under which Land Raksha provides land and property monitoring services." },
      { property: "og:title", content: "Terms of Service — Land Raksha" },
      { property: "og:description", content: "Plain-language terms for Land Raksha protection plans." },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage
      eyebrow="Terms of Service"
      title="Simple, written terms."
      intro="These terms apply to Land Raksha protection plans and services."
      sections={[
        { h: "Plans", p: "Each plan covers one property for twelve months from onboarding, with the number of physical inspections stated for that plan. Prices are exclusive of GST." },
        { h: "What we do", p: "We visit the property on schedule, observe and photograph its visible condition, and report to you. We aim to inform you of a visible issue observed on a visit within 24 hours of that visit." },
        { h: "What we do not do", p: "We are not a security agency or broker. We do not provide legal advice or title verification, and we cannot guarantee that a property will not be encroached upon or occupied." },
        { h: "Photographs", p: "GPS-tagged photographs record device location and time. They are a record of our visit, not tamper-proof legal evidence." },
        { h: "Additional work and costs", p: "Maintenance, repairs, materials, vendor charges, government fees and additional services are charged separately and start only after your written approval." },
        { h: "Access and weather", p: "Visits may be rescheduled when access, weather or safety conditions prevent them. We will tell you and arrange a new date." },
      ]}
    />
  );
}
