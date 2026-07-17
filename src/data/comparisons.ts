import type { Comparison } from "./types";

export const comparisons: Comparison[] = [
  {
    slug: "krk-or-istria-from-rijeka",
    title: "Krk or Istria from Rijeka?",
    seoTitle: "Krk or Istria from Rijeka — Which Shore Excursion?",
    metaDescription:
      "Compare a Krk island day with an Istrian peninsula day from Rijeka cruise port, including scenery, history, food and timing.",
    kind: "versus",
    optionA: "Krk Island",
    optionB: "Istria",
    summary:
      "Krk offers island landscapes and historic towns across the bridge from Rijeka. Istria offers Roman Pula, Rovinj harbour colour and inland hill towns — a different Croatia story on a longer peninsula road day.",
    verdict:
      "Choose Krk for island character and a clearer single-island narrative. Choose Istria for amphitheatre history, Venetian-tinged harbours or Motovun-style hill towns. Do not attempt both on one call.",
    overview: [
      "Both directions leave Rijeka by road and need medium-to-long usable hours ashore.",
      "Krk emphasises island scenery and towns; Istria emphasises peninsula history and flavours.",
      "Slovenia cave days are a third category — not a tie-breaker between these two.",
    ],
    comparisonTable: [
      { category: "Headline feel", optionA: "Croatian island day", optionB: "Peninsula towns and history" },
      { category: "Typical focus", optionA: "Coastal towns and island landscapes", optionB: "Pula–Rovinj or inland hill towns" },
      { category: "Food angle", optionA: "Local island cuisine on stops", optionB: "Strong olive oil, wine and hill-town flavours" },
      { category: "Best for", optionA: "Island travellers and scenery seekers", optionB: "Roman history and Istrian atmosphere" },
    ],
    faqs: [
      {
        question: "Which is better for first timers?",
        answer:
          "Krk if you want island scenery; Pula and Rovinj if you want Roman and harbour-town highlights. Match the choice to your hours ashore.",
      },
    ],
    relatedSlugs: ["rijeka-or-krk-from-the-cruise-port", "croatia-or-slovenia-shore-excursion-from-rijeka"],
    imageKey: "compare",
  },
  {
    slug: "croatia-or-slovenia-shore-excursion-from-rijeka",
    title: "Croatia or Slovenia from Rijeka?",
    seoTitle: "Croatia or Slovenia Shore Excursion from Rijeka",
    metaDescription:
      "Decide between Croatian days (Krk, Istria, Opatija) and Slovenian cave heritage days from Rijeka, including border-crossing basics.",
    kind: "versus",
    optionA: "Stay in Croatia",
    optionB: "Cross into Slovenia",
    summary:
      "From Rijeka you can stay in Croatia for Krk, Istria or Opatija, or cross an international border into Slovenia for Postojna, Predjama, Škocjan and Lipica.",
    verdict:
      "Stay in Croatia when you want Adriatic towns and island or peninsula scenery. Cross to Slovenia when caves, Predjama or Lipizzaner heritage are the priority — and carry required documentation.",
    overview: [
      "Slovenia is another country — not a district of Rijeka.",
      "Border delays can occur; organised tours reduce logistical complexity.",
      "Short calls usually favour Croatian near-port options.",
    ],
    comparisonTable: [
      { category: "Country", optionA: "Croatia", optionB: "Slovenia" },
      { category: "Typical highlights", optionA: "Krk, Istria, Opatija, Rijeka", optionB: "Postojna, Predjama, Škocjan, Lipica" },
      { category: "Border", optionA: "No international crossing", optionB: "Yes — carry required ID" },
      { category: "Best for", optionA: "Adriatic towns and island days", optionB: "Unusual caves and heritage" },
    ],
    faqs: [
      {
        question: "Do I need a passport for Slovenia?",
        answer:
          "Requirements depend on your nationality and current rules. Carry what the operator and authorities require — confirm before you travel. This site does not provide immigration advice.",
      },
    ],
    relatedSlugs: ["postojna-cave-from-rijeka-cruise-port", "krk-or-istria-from-rijeka"],
    imageKey: "compare",
  },
  {
    slug: "can-you-walk-from-rijeka-cruise-port",
    title: "Can You Walk from Rijeka Cruise Port?",
    seoTitle: "Can You Walk from Rijeka Cruise Port to the City?",
    metaDescription:
      "Honest guidance on walking from Rijeka cruise port to Korzo, and when you need a taxi or excursion instead.",
    kind: "guide",
    summary:
      "Often yes for Korzo and the central harbour when your berth or tender landing allows. Never for Krk, Istria or Slovenia.",
    verdict:
      "Walk independently for the city centre when conditions allow. Book organised or private transport for regional highlights and any Slovenia day.",
    overview: [
      "Exact walking time varies with berth assignment and tender operations.",
      "Trsat adds elevation and should not be treated as a flat waterfront stroll.",
      "Regional destinations require wheels and cruise-aware timing.",
    ],
    guideItems: [
      {
        name: "Rijeka Cruise Port Guide",
        slug: "rijeka-cruise-port-guide",
        href: "/rijeka-cruise-port-guide/",
        reason: "Berths, walking and city-access decisions.",
        topExcursion: "N/A — port planning",
        returnConfidence: "High",
        walkingDifficulty: "Easy to moderate depending on berth",
      },
      {
        name: "One day in Rijeka",
        slug: "one-day-in-rijeka",
        href: "/one-day-in-rijeka/",
        reason: "Sample independent city sequencing.",
        topExcursion: "Self-guided Korzo day",
        returnConfidence: "High with a sensible buffer",
        walkingDifficulty: "Easy to moderate; Trsat adds climb",
      },
      {
        name: "Getting around",
        slug: "getting-around-rijeka-from-the-cruise-port",
        href: "/getting-around-rijeka-from-the-cruise-port/",
        reason: "Taxis, buses and tours when walking is not enough.",
        topExcursion: "N/A — transport planning",
        returnConfidence: "High",
        walkingDifficulty: "Easy",
      },
    ],
    faqs: [
      {
        question: "Can I walk to Krk?",
        answer: "No. Krk is reached by road across the bridge corridor.",
      },
      {
        question: "Can I walk to Postojna?",
        answer: "No — and Postojna is in Slovenia, another country.",
      },
    ],
    relatedSlugs: ["rijeka-cruise-port-guide", "one-day-in-rijeka"],
    imageKey: "walking",
  },
];

export function getComparisonBySlug(slug: string): Comparison | undefined {
  return comparisons.find((c) => c.slug === slug);
}

export function getAllComparisonSlugs(): string[] {
  return comparisons.map((c) => c.slug);
}

export function getComparisonDisplayTitle(c: Comparison): string {
  if (c.kind === "versus" && c.optionA && c.optionB) {
    return `${c.optionA} or ${c.optionB}?`;
  }
  return c.title;
}
