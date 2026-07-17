import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { RijekaCruisePlanner } from "@/components/RijekaCruisePlanner";

const path = "/cruise-planner";
const description =
  "Build a personalised Rijeka cruise plan. Enter your port times, party size, interests, mobility, budget and travel style for tailored recommendations.";

export const metadata = buildMetadata({
  title: "Rijeka Cruise Planner — Port Day Itinerary",
  description,
  path,
  keywords: [
    "Rijeka cruise planner",
    "Rijeka cruise day plan",
    "Rijeka port day itinerary",
    "Krk planner",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Rijeka Cruise Planner", path },
];

export default function CruisePlannerPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({ title: "Rijeka Cruise Planner", description, path }),
        ]}
      />
      <PageHero
        title="Rijeka Cruise Planner"
        subtitle="Tell us your ship's hours ashore, who is travelling and what you enjoy — get editorial recommendations for Rijeka, Krk, Istria and Slovenia."
        compact
      />
      <section className="section-padding">
        <div className="container-wide max-w-3xl">
          <Breadcrumbs items={breadcrumbs} />
          <RijekaCruisePlanner />
        </div>
      </section>
    </>
  );
}
