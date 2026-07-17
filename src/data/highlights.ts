import type { AttractionPage } from "./types";

export const highlights: AttractionPage[] = [
  {
    slug: "korzo-rijeka",
    title: "Korzo, Rijeka",
    seoTitle: "Korzo Rijeka — Pedestrian Promenade from the Cruise Port",
    metaDescription:
      "Plan a visit to Korzo in Rijeka from the cruise port: walking access, cafés, Habsburg-era façades and return-to-ship timing.",
    attractionName: "Korzo",
    tagline: "Rijeka’s main pedestrian spine — cafés, façades and a first sense of the city.",
    overview:
      "Korzo is the natural independent start for many cruise passengers: a lively promenade of shops and coffee stops within realistic reach of many cruise landing points, when berth or tender arrangements allow.",
    body: [
      "Use Korzo for orientation rather than as a full-day substitute for Krk or Istria. A slow loop with coffee and people-watching can fill a short call well.",
      "Combine with the nearby market and harbourfront if time allows, then decide whether Trsat still fits before your return buffer.",
      "Exact walking time from the ship depends on your berth or tender landing — confirm the route on arrival.",
    ],
    distanceFromPort: "Often a short walk from many landing points; varies by berth and tender operations",
    travelTime: "Often roughly 5–15 minutes on foot when the landing point cooperates",
    timeNeeded: "Allow 1–2 hours for a relaxed Korzo and harbour loop",
    gettingThere: [
      {
        method: "Walk from the port",
        detail: "Usually the default when your berth makes the centre reachable on foot.",
        time: "Varies by berth",
        cost: "Free",
      },
      {
        method: "Taxi",
        detail: "Useful in heat, for limited mobility, or when landing farther from the centre.",
        time: "A few minutes in normal traffic",
        cost: "Metered fare",
      },
    ],
    highlights: [
      "Pedestrian promenade atmosphere",
      "Cafés and people-watching",
      "Easy pairing with the market and waterfront",
    ],
    tips: [
      "Photograph your terminal exit before you wander",
      "Keep a hard turnaround time even on a short city loop",
    ],
    faqs: [
      {
        question: "Is Korzo enough for a cruise day?",
        answer:
          "For a short call or independent-minded travellers, yes. For island, Istria or Slovenia priorities, book a dedicated excursion instead.",
      },
    ],
    relatedAttractionSlugs: ["trsat-castle", "opatija-riviera"],
  },
  {
    slug: "trsat-castle",
    title: "Trsat Castle, Rijeka",
    seoTitle: "Trsat Castle from Rijeka Cruise Port — Viewpoint Guide",
    metaDescription:
      "Visit Trsat Castle above Rijeka on a cruise day: elevation, views over Kvarner Bay and timing advice from the port.",
    attractionName: "Trsat Castle",
    tagline: "A hilltop viewpoint above the city — rewarding, but not a flat waterfront stroll.",
    overview:
      "Trsat Castle sits above Rijeka with views over Kvarner Bay. It suits passengers who want a near-city historic climb without boarding a full regional coach day.",
    body: [
      "Plan stairs or a short transport hop up — do not treat Trsat as a five-minute add-on after a rushed Korzo morning on a tight call.",
      "Wear shoes with grip; historic surfaces and elevation matter more than on Korzo alone.",
      "Pair with a shorter centre loop rather than attempting Istria afterwards.",
    ],
    distanceFromPort: "Near-city, but elevated above the centre",
    travelTime: "Allow extra time for the ascent beyond a simple Korzo walk",
    timeNeeded: "Allow 1.5–2.5 hours including ascent, visit and descent",
    gettingThere: [
      {
        method: "Walk and stairs",
        detail: "Possible for fit walkers with enough time; confirm the route locally.",
        time: "Longer than Korzo alone",
        cost: "Free",
      },
      {
        method: "Taxi or local transport",
        detail: "Saves energy for the castle grounds and views.",
        time: "Short hop from the centre",
        cost: "Local fare",
      },
    ],
    highlights: [
      "Views over Kvarner Bay",
      "Near-city historic stop",
      "Good independent alternative to long coach days",
    ],
    tips: [
      "Leave margin for the descent before all-aboard",
      "Bring water in summer heat",
    ],
    faqs: [
      {
        question: "Can I combine Trsat with Krk?",
        answer:
          "Not well on most calls. Choose a primary plan — city viewpoint or island day.",
      },
    ],
    relatedAttractionSlugs: ["korzo-rijeka", "opatija-riviera"],
  },
  {
    slug: "opatija-riviera",
    title: "Opatija Riviera",
    seoTitle: "Opatija from Rijeka Cruise Port — Riviera Day Guide",
    metaDescription:
      "Plan Opatija from Rijeka cruise port: transfer reality, promenade walking and when the Riviera beats a long regional tour.",
    attractionName: "Opatija",
    tagline: "Elegant Kvarner Riviera atmosphere — a short regional hop, not a walk from the pier.",
    overview:
      "Opatija offers villa architecture and a coastal promenade west of Rijeka. It suits moderate port hours when you want scenery without a full Krk, Istria or Slovenia commitment.",
    body: [
      "Reach Opatija by taxi, private driver or local bus — not on foot from the cruise terminal.",
      "Keep the visit compact: promenade walking and coffee beat trying to see every villa museum.",
      "Agree a return time before you start walking the lungomare.",
    ],
    distanceFromPort: "Short regional transfer west of Rijeka",
    travelTime: "Typically a short taxi or bus journey each way — confirm on the day",
    timeNeeded: "Allow 3–5 hours including transfers for a relaxed promenade visit",
    gettingThere: [
      {
        method: "Taxi or private driver",
        detail: "Most predictable for cruise clocks.",
        time: "Short regional hop",
        cost: "Agreed or metered fare",
      },
      {
        method: "Local bus",
        detail: "Possible but carries more timing risk against all-aboard.",
        time: "Varies with timetable",
        cost: "Local fare",
      },
    ],
    highlights: [
      "Riviera promenade",
      "Villa architecture",
      "Calmer alternative to long peninsula days",
    ],
    tips: [
      "Do not stack Opatija after a full Istria coach day",
      "Screenshot all-aboard before leaving Rijeka",
    ],
    faqs: [
      {
        question: "Is Opatija in Istria?",
        answer:
          "Plan it as a Kvarner Riviera stop west of Rijeka, separate from Pula or Rovinj days.",
      },
    ],
    relatedAttractionSlugs: ["korzo-rijeka", "trsat-castle"],
  },
];

export function getHighlightBySlug(slug: string): AttractionPage | undefined {
  return highlights.find((h) => h.slug === slug);
}

export function getAllHighlightSlugs(): string[] {
  return highlights.map((h) => h.slug);
}
