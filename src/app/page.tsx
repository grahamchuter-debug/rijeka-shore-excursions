import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { ChooseYourRijeka } from "@/components/ChooseYourRijeka";
import { SpiritOfKvarner } from "@/components/SpiritOfKvarner";
import { HonestAdvice } from "@/components/HonestAdvice";
import { ExperienceSelector } from "@/components/ExperienceSelector";
import { CruisePassengerSnapshot } from "@/components/CruisePassengerSnapshot";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, travelGuideSchema } from "@/lib/schema";
import { getHomepageFaqs, homepageTagline, homepageTrustLine, finalCta } from "@/data/homepage";
import { getFeaturedExcursions } from "@/data/excursions";
import { siteImages, getExcursionImage } from "@/lib/images";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { PreloadImage } from "@/components/PreloadImage";
import { RijekaLinks } from "@/components/RijekaLinks";
import { CruiseHeroTrust } from "@/components/CruiseHeroTrust";
import { TravellerRecommendations } from "@/components/TravellerRecommendations";
import { AFFILIATE_DISCLOSURE_SHORT, SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Rijeka Shore Excursions | Krk, Istria and Slovenia Tours",
  description: SITE.description,
  path: "/",
  keywords: [
    "Rijeka shore excursions",
    "Rijeka cruise port",
    "Krk from Rijeka",
    "Istria shore excursion",
    "Postojna Cave from Rijeka",
    "best Rijeka shore excursions",
  ],
});

const SITE_DESCRIPTION =
  "Independent Rijeka shore excursions and cruise-port guidance for Krk, Istria and Slovenia — planned around your time ashore.";

export default function HomePage() {
  const faqs = getHomepageFaqs();
  const featured = getFeaturedExcursions().slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Home", path: "/" }]),
          faqSchema(faqs),
          travelGuideSchema({
            title: "Rijeka Shore Excursions",
            description: SITE_DESCRIPTION,
            path: "/",
          }),
        ]}
      />

      <PreloadImage base={siteImages.hero.base} role="hero" />

      <section className="home-hero">
        <ResponsiveImage
          image={siteImages.hero}
          role="hero"
          priority
          className="absolute inset-0 block h-full w-full"
          imgClassName="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="container-wide relative z-10 px-4 sm:px-6 lg:px-8">
          <p className="section-eyebrow mb-2 text-coastal-100 animate-fade-up">Rijeka Shore Excursions</p>
          <h1 className="home-hero-heading animate-fade-up-delay">{homepageTagline}</h1>
          <CruiseHeroTrust />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg animate-fade-up-delay">
            Explore Croatian islands, Istrian hill towns, Roman cities and remarkable caves across the
            northern Adriatic.
          </p>
          <p className="mt-3 text-sm font-medium text-white/80 animate-fade-up-delay">{homepageTrustLine}</p>
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up-delay-2">
            <Link href="/shore-excursions/" className="btn-accent">
              Explore Rijeka Excursions
            </Link>
            <Link
              href="/rijeka-cruise-schedule/"
              className="btn-secondary bg-white/10 text-white border-white/30 hover:bg-white/20"
            >
              View Your Ship Schedule
            </Link>
          </div>
          <p className="mt-6 animate-fade-up-delay-2">
            <Link
              href="/things-to-do-near-rijeka-cruise-port/"
              className="text-sm font-medium text-white/85 underline-offset-4 hover:underline"
            >
              What can I see from Rijeka cruise port?
            </Link>
          </p>
        </div>
      </section>

      <ChooseYourRijeka />

      <section className="section-padding bg-white">
        <div className="container-wide">
          <p className="section-eyebrow">Featured excursions</p>
          <h2 className="section-title mt-2">Rijeka shore excursions worth considering</h2>
          <p className="section-subtitle">
            Independently written guides to live partner excursions — check availability and current
            pricing on the booking page.
          </p>
          <p className="mt-3 max-w-3xl text-sm text-gray-500">{AFFILIATE_DISCLOSURE_SHORT}</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((ex) => {
              const image = getExcursionImage(ex.slug);
              return (
                <Link
                  key={ex.slug}
                  href={`/shore-excursions/${ex.slug}/`}
                  className="card-editorial group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <ResponsiveImage
                      image={image}
                      role="card"
                      imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    {ex.badge ? (
                      <span className="text-xs font-semibold uppercase tracking-wide text-maple-600">
                        {ex.badge.replace(/-/g, " ")}
                      </span>
                    ) : null}
                    <h3 className="mt-1 font-display text-xl font-semibold text-gray-900 group-hover:text-coastal-800">
                      {ex.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{ex.tagline}</p>
                    <p className="mt-4 text-xs font-medium text-gray-500">
                      {ex.duration} · {ex.activityLevel ?? ex.pace}
                      {ex.groupType ? ` · ${ex.groupType}` : ""}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-8">
            <Link href="/shore-excursions/" className="btn-primary">
              View all Rijeka excursions
            </Link>
          </div>
        </div>
      </section>

      <TravellerRecommendations />
      <CruisePassengerSnapshot />
      <HonestAdvice />
      <SpiritOfKvarner />

      <section className="section-padding bg-coastal-50/40">
        <div className="container-wide max-w-3xl">
          <p className="section-eyebrow">Cruise port overview</p>
          <h2 className="section-title mt-2">
            Rijeka itself can be independent — the region&apos;s headlines need a plan
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700">
            Korzo and the city centre can often be explored on foot when your berth or tender landing
            allows, but Krk, Istria and Slovenia require organised transport and cruise-aware timing.
            Slovenia is another country — carry required documentation on any cross-border day.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/rijeka-cruise-port-guide/" className="btn-primary">
              Rijeka cruise port guide
            </Link>
            <Link href="/krk-from-rijeka-cruise-port/" className="btn-secondary">
              Krk from the cruise port
            </Link>
            <Link href="/postojna-cave-from-rijeka-cruise-port/" className="btn-secondary">
              Postojna from Rijeka
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <p className="section-eyebrow">Compare your options</p>
          <h2 className="section-title mt-2">Krk versus Istria versus Slovenia</h2>
          <p className="section-subtitle">
            Three very different days from the same port — choose by curiosity and usable hours ashore.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Link href="/krk-from-rijeka-cruise-port/" className="card-feature">
              <h3 className="font-display text-lg font-bold text-gray-900">Krk</h3>
              <p className="mt-2 text-sm text-gray-600">Island scenery, historic towns, relaxed Croatian day.</p>
            </Link>
            <Link href="/istria-from-rijeka-cruise-port/" className="card-feature">
              <h3 className="font-display text-lg font-bold text-gray-900">Istria</h3>
              <p className="mt-2 text-sm text-gray-600">Pula, Rovinj, hill towns and peninsula flavours.</p>
            </Link>
            <Link href="/croatia-or-slovenia-shore-excursion-from-rijeka/" className="card-feature">
              <h3 className="font-display text-lg font-bold text-gray-900">Slovenia</h3>
              <p className="mt-2 text-sm text-gray-600">Caves, Predjama, Škocjan and Lipica across the border.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-coastal-900 text-white">
        <div className="container-wide max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Check your Rijeka cruise schedule</h2>
          <p className="mt-4 text-white/85">
            Use your published call window to judge whether Krk, Istria or Slovenia fits — then confirm
            times with your cruise line. Schedule research on this site is still being populated.
          </p>
          <Link href="/rijeka-cruise-schedule/" className="btn-accent mt-8 inline-flex">
            View Rijeka cruise schedule
          </Link>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide max-w-3xl">
          <p className="section-eyebrow">Independent exploration</p>
          <h2 className="section-title mt-2">A Korzo morning can be enough</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-700">
            If you mainly want cafés, the market and maritime atmosphere, you may not need a coach.
            Read the walkability guide, then decide whether Trsat or Opatija still fits your clock.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/can-you-walk-from-rijeka-cruise-port/" className="btn-primary">
              Can you walk from port?
            </Link>
            <Link href="/one-day-in-rijeka/" className="btn-secondary">
              One day in Rijeka
            </Link>
          </div>
        </div>
      </section>

      <ExperienceSelector />
      <RijekaLinks />
      <FAQSection faqs={faqs} title="Rijeka cruise FAQs" />

      <section className="section-padding bg-coastal-900 text-white">
        <div className="container-wide text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">{finalCta.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/80">{finalCta.body}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={finalCta.primary.href} className="btn-accent">
              {finalCta.primary.label}
            </Link>
            <Link
              href={finalCta.secondary.href}
              className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              {finalCta.secondary.label}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
