import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Land Raksha" },
      { name: "description", content: "Land Raksha means protecting land. We look after property for owners who can't be there themselves." },
      { property: "og:title", content: "About — Land Raksha" },
      { property: "og:description", content: "Land Raksha means protecting land. We look after property for owners who can't be there themselves." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  { title: "Honest", body: "Every visit is photographed and every rupee is accounted for." },
  { title: "Local", body: "Field officers who know the area, the offices and the people." },
  { title: "Responsive", body: "One named manager for you, reachable by call or WhatsApp." },
];

function About() {
  return (
    <>
      <PageIntro eyebrow="About us" title="Raksha means protection." text="We started Land Raksha for families who own land back home but live in another city or country — and worry about it every day." />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <p className="max-w-3xl font-serif text-2xl leading-relaxed">Land is often a family's biggest asset, and the easiest to lose to neglect, encroachment or a careless caretaker. We act as your trusted eyes and hands on the ground.</p>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="border-t-2 border-accent pt-5">
              <h2 className="text-lg font-semibold">{v.title}</h2>
              <p className="mt-2 text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
