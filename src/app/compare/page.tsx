import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { comparisons, getComparisonDisplayTitle } from "@/data/comparisons";
import { getComparisonImage } from "@/lib/images";

const path = "/compare";
const description =
  "Honest comparisons for Rijeka cruise passengers — Krk or Istria, Croatia or Slovenia, and whether you can walk from the port.";

export const metadata = buildMetadata({
  title: "Compare Rijeka Cruise Options",
  description,
  path,
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Compare", path },
];

export default function CompareHubPage() {
  const image = getComparisonImage("krk-or-istria-from-rijeka");
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({ title: "Compare Rijeka Cruise Options", description, path }),
        ]}
      />
      <PageHero
        title="Compare Rijeka Cruise Options"
        subtitle="Editorial comparisons to help you choose between Krk, Istria, Slovenia and independent city exploring."
        image={image}
        compact
      />
      <section className="section-padding">
        <div className="container-wide">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid gap-4 sm:grid-cols-2">
            {comparisons.map((c) => (
              <Link key={c.slug} href={`/compare/${c.slug}`} className="nav-card group">
                <h2 className="font-display text-lg font-bold text-gray-900 group-hover:text-coastal-800">
                  {getComparisonDisplayTitle(c)}
                </h2>
                <p className="mt-2 text-sm text-gray-600">{c.summary}</p>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-gray-600">
            Prefer root-level guides? See also{" "}
            <Link href="/best-rijeka-shore-excursions/" className="font-semibold text-coastal-700 hover:underline">
              best Rijeka shore excursions
            </Link>{" "}
            and{" "}
            <Link href="/rijeka-or-krk-from-the-cruise-port/" className="font-semibold text-coastal-700 hover:underline">
              Rijeka or Krk
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
