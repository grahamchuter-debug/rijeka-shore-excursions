import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const path = "/enquire";

export const metadata = buildMetadata({
  title: "Enquire / Contact",
  description:
    "Get in touch about Rijeka cruise planning — Krk, Istria, Slovenia cave days and port-day questions.",
  path,
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Enquire", path },
];

export default function EnquirePage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(breadcrumbs), webPageSchema({ title: "Enquire / Contact", description: "Get in touch about Rijeka cruise planning.", path })]} />
      <PageHero title="Enquire / Contact" subtitle="Questions about your Rijeka port day, shore excursions or our cruise planner? Email us and we will point you in the right direction." compact />
      <section className="section-padding">
        <div className="container-wide max-w-xl">
          <Breadcrumbs items={breadcrumbs} />
          <p className="mt-8 text-base text-gray-600">
            Prefer email? Write to{" "}
            <a href="mailto:hello@rijekashoreexcursions.com" className="font-medium text-coastal-800 underline">
              hello@rijekashoreexcursions.com
            </a>
            .
          </p>
          <form
            className="mt-8 space-y-4"
            action="mailto:hello@rijekashoreexcursions.com"
            method="post"
            encType="text/plain"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input id="name" name="name" type="text" required className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input id="email" name="email" type="email" required className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
              <textarea id="message" name="message" rows={5} className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm" placeholder="Tell us about your Rijeka port day — ship, hours ashore, interests and how we can help..." />
            </div>
            <button type="submit" className="btn-primary">Send enquiry</button>
          </form>
        </div>
      </section>
    </>
  );
}
