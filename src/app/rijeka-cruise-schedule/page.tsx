import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ShipScheduleHubView } from "@/components/ShipScheduleHubView";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { getSchedulePortBySlug } from "@/data/schedules";
import { notFound } from "next/navigation";

const path = "/rijeka-cruise-schedule";

export const metadata = buildMetadata({
  title: "Rijeka Cruise Schedule — Ship Arrivals & Port Calls",
  description:
    "Rijeka cruise schedule planning for 2026 and 2027. Schedule research is in progress — confirm arrival, departure and all-aboard times with your cruise line before booking.",
  path,
  keywords: [
    "Rijeka cruise schedule",
    "Rijeka cruise ship schedule",
    "Rijeka port calls",
    "Rijeka cruise arrivals",
  ],
});

export default function RijekaCruiseSchedulePage() {
  const port = getSchedulePortBySlug("rijeka");
  if (!port) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Rijeka Cruise Schedule", path },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            title: port.seoTitle,
            description: port.intro,
            path,
          }),
          ...(port.faqs ? [faqSchema(port.faqs)] : []),
        ]}
      />
      <PageHero
        title="Rijeka Cruise Schedule"
        subtitle="Plan your day ashore around published call windows — then confirm arrival, departure and all-aboard times with your cruise line."
        compact
      />
      <section className="section-padding">
        <div className="container-wide max-w-5xl">
          <Breadcrumbs items={breadcrumbs} />
          <p className="mt-4 max-w-3xl text-sm text-gray-600">
            Schedule research is in progress. We do not invent ship calls. Use this page to move toward
            excursion recommendations and port guidance — not as a substitute for your cruise line&apos;s
            final programme. Berths and tender arrangements can vary by call.
          </p>
          <div className="mt-8">
            <ShipScheduleHubView port={port} />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/shore-excursions/" className="btn-primary">
              Explore Rijeka excursions
            </Link>
            <Link href="/krk-from-rijeka-cruise-port/" className="btn-secondary">
              Krk planning
            </Link>
            <Link href="/rijeka-cruise-port-guide/" className="btn-secondary">
              Port guide
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
