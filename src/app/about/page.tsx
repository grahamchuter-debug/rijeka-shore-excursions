import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const path = "/about";

export const metadata = buildMetadata({
  title: "About Rijeka Shore Excursions",
  description:
    "About Rijeka Shore Excursions — an independent Rijeka cruise planning resource for passengers arriving at Rijeka cruise port.",
  path,
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "About", path },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            title: "About Rijeka Shore Excursions",
            description: "About Rijeka Shore Excursions.",
            path,
          }),
        ]}
      />
      <PageHero
        title="About Rijeka Shore Excursions"
        subtitle="An independent planning resource built for cruise passengers — your gateway to Krk, Istria and Slovenia from Rijeka cruise port."
        compact
      />
      <section className="section-padding">
        <div className="container-wide max-w-3xl prose prose-gray">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-8 space-y-4 text-gray-700 leading-relaxed">
            <p>
              {SITE.name} is an independent planning resource for cruise passengers calling at Rijeka.
              Whether you have one day ashore or want to understand Krk, Istria, Slovenia cave days and
              near-port options before you sail, our goal is to help you choose the best version of your
              day from Kvarner Bay — not just browse a catalogue of tours.
            </p>
            <p>
              We focus on the practical decisions that shape a good Rijeka cruise day: city or region,
              Krk or Istria, whether Slovenia fits your hours, and how to build a realistic
              return-to-ship buffer when borders or long road journeys are involved.
            </p>
            <p>
              Our guides are written for real cruise timings, not generic tourism. We highlight honest
              editorial comparisons and live partner excursions only — we do not invent tours, prices or
              ratings. Ship schedules and transfer times are indicative — always confirm all-aboard times
              with your cruise line.
            </p>
            <p>
              Slovenia is clearly another country. Cross-border days require whatever documentation the
              operator and authorities require; this site does not provide immigration advice.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
