import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/home/hero";
import { Problem } from "../components/home/problem";
import { Solution } from "../components/home/solution";
import { Audiences } from "../components/home/audiences";
import { ServicesGrid } from "../components/home/services-grid";
import { Process } from "../components/home/process";
import { SampleReport } from "../components/home/sample-report";
import { Modes } from "../components/home/modes";
import { PlanCards } from "../components/home/plan-cards";
import { Reasons } from "../components/home/reasons";
import { CtaBand } from "../components/home/cta-band";
import { FounderNote } from "../components/home/founder-note";
import { Testimonials } from "../components/home/testimonials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Land Raksha — Land & Property Monitoring in Hyderabad & Telangana" },
      {
        name: "description",
        content:
          "Scheduled physical inspections, GPS-tagged photographs and honest reports for land and property owners who live away from their property.",
      },
      { property: "og:title", content: "Land Raksha — Land & Property Monitoring in Hyderabad & Telangana" },
      {
        property: "og:description",
        content:
          "Your trusted local eyes on the ground: scheduled inspections, GPS-tagged evidence and documented reports across Hyderabad and Telangana.",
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
      <ServicesGrid />
      <Process />
      <SampleReport />
      <Modes />
      <PlanCards />
      <Reasons />
      <CtaBand />
      <Testimonials />
      <FounderNote />
    </>
  );
}
