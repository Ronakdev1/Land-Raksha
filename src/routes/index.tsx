import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/home/hero";
import { Problem } from "../components/home/problem";
import { Solution } from "../components/home/solution";
import { SampleReport } from "../components/home/sample-report";
import { Audiences } from "../components/home/audiences";
import { PlanCards } from "../components/home/plan-cards";
import { CoverageAreas } from "../components/home/coverage-areas";
import { Faq } from "../components/home/faq";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Land Raksha — Land & Property Monitoring in Hyderabad & Telangana" },
      {
        name: "description",
        content:
          "Scheduled physical inspections, GPS-tagged photos, 60-second 360° boundary videos and Bhu Bharati & IGRS record checks across Hyderabad and Telangana.",
      },
      { property: "og:title", content: "Land Raksha — Land & Property Monitoring in Hyderabad & Telangana" },
      {
        property: "og:description",
        content:
          "Your trusted local eyes on the ground: scheduled inspections, GPS and 360° video evidence, record checks and documented reports across Hyderabad and Telangana.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <Audiences />
      <PlanCards />
      <SampleReport />
      <CoverageAreas />
      <Faq />
    </>
  );
}
