import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlanningLinks } from "@/components/PlanningLinks";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { schedulePorts, getScheduleEntryCount } from "@/data/schedules";
import { SCHEDULE_YEARS, portYearPath, portHubPath } from "@/lib/schedule-utils";

const path = "/ship-schedules";

export const metadata = buildMetadata({
  title: "Rijeka Cruise Ship Schedules",
  description:
    "Rijeka cruise ship schedules by year and month. Schedule research is in progress — always confirm with your cruise line before booking.",
  path,
  keywords: ["Rijeka cruise ship schedule", "Rijeka cruise calendar", "Rijeka ship schedule"],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Ship Schedules", path },
];

export default function ShipSchedulesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            title: "Rijeka Cruise Ship Schedules",
            description: "Rijeka cruise ship schedules by year and month.",
            path,
          }),
        ]}
      />
      <PageHero
        title="Rijeka Cruise Ship Schedules"
        subtitle="See which ships are in port before you book Krk, Istria or Slovenia experiences. Times and berths are indicative — always confirm with your cruise line."
        compact
      />
      <section className="section-padding">
        <div className="container-wide max-w-5xl">
          <Breadcrumbs items={breadcrumbs} />
          <p className="mt-4 text-sm text-gray-600">
            Prefer the dedicated schedule hub?{" "}
            <Link href="/rijeka-cruise-schedule/" className="font-semibold text-coastal-700 hover:underline">
              Go to Rijeka cruise schedule
            </Link>
            .
          </p>
          {schedulePorts.map((port) => {
            const count = getScheduleEntryCount(port.slug);
            return (
              <div key={port.slug} className="card-editorial mt-8 p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-gray-900">{port.name}</h2>
                    <p className="mt-2 text-gray-600">{port.scheduleOverview}</p>
                  </div>
                  {count > 0 ? (
                    <span className="pill">{count} sample entries</span>
                  ) : (
                    <span className="pill">Research in progress</span>
                  )}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={portHubPath(port.slug)} className="btn-primary text-sm">
                    Full schedule hub
                  </Link>
                  <Link href="/rijeka-cruise-schedule/" className="btn-accent text-sm">
                    Rijeka schedule page
                  </Link>
                  {SCHEDULE_YEARS.map((y) => (
                    <Link key={y} href={portYearPath(port.slug, y)} className="btn-secondary text-sm">
                      {y}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
          <div className="mt-12">
            <PlanningLinks />
          </div>
        </div>
      </section>
    </>
  );
}
