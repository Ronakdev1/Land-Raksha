import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { AreasGrid } from "../components/home/areas-grid";
import { CtaBand } from "../components/home/cta-band";
import { areas } from "../lib/content";

export const Route = createFileRoute("/coverage")({
  head: () => ({
    meta: [
      { title: "Areas We Serve — Land Raksha" },
      {
        name: "description",
        content:
          "Land and property monitoring across Hyderabad, Patancheru, Shamshabad, Medchal, Shadnagar and Sangareddy in Telangana.",
      },
      { property: "og:title", content: "Areas We Serve — Land Raksha" },
      {
        property: "og:description",
        content: "Six locations live across Telangana, and coverage expands as our field teams grow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Coverage,
});

function Coverage() {
  return (
    <>
      <PageIntro
        eyebrow="Service areas"
        title="Where we are on the ground today."
        text={`We only advertise locations our field team can genuinely reach on schedule. ${areas.length} locations are live across Telangana right now.`}
      />
      <AreasGrid heading={false} />
      <CtaBand title="Tell us your village and survey number." />
    </>
  );
}
