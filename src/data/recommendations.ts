export interface TravellerRecommendation {
  id: string;
  travellerType: string;
  recommendation: string;
  reason: string;
  href: string;
}

/**
 * Traveller type → recommended experience mapping, used to power quick-decision
 * copy on the homepage and cruise planner. Keep aligned with `experiencePaths`
 * in `experiences.ts` and live excursion slugs in `excursions.ts`.
 */
export const travellerRecommendations: TravellerRecommendation[] = [
  {
    id: "first-time",
    travellerType: "First time from Rijeka",
    recommendation: "Krk Island Highlights",
    reason:
      "An island day in Kvarner Bay that feels distinct from the mainland without the longest road hours.",
    href: "/shore-excursions/krk-island-highlights/",
  },
  {
    id: "history",
    travellerType: "History and architecture focus",
    recommendation: "Pula, Rovinj and the Istrian Coast",
    reason:
      "Roman Pula’s Arena paired with Rovinj’s old town — Istria’s classic coastal culture day.",
    href: "/shore-excursions/pula-rovinj-and-istrian-coast/",
  },
  {
    id: "unusual",
    travellerType: "Wants something unusual",
    recommendation: "Postojna Cave and Predjama Castle",
    reason:
      "A Slovenia karst day that feels unlike a typical Adriatic coastal shore excursion.",
    href: "/shore-excursions/postojna-cave-and-predjama-castle/",
  },
  {
    id: "short-call",
    travellerType: "Shorter call or late arrival",
    recommendation: "Rijeka centre toward Korzo",
    reason:
      "When berthing cooperates, the city centre is often the lowest-risk independent option — confirm your berth first.",
    href: "/rijeka-cruise-port-guide/",
  },
  {
    id: "food-culture",
    travellerType: "Food and culture lover",
    recommendation: "Istrian hill towns or Pula olive-oil tasting",
    reason:
      "Wine and snack tastings inland, or a private Pula day with olive oil and local snacks.",
    href: "/shore-excursions/istrian-hill-towns-hum-motovun-labin/",
  },
  {
    id: "private",
    travellerType: "Prefers a private day",
    recommendation: "Private Krk or private Pula and Rovinj",
    reason:
      "Dedicated pacing for families and small groups without a standard coach departure.",
    href: "/shore-excursions/private-krk-island-discovery/",
  },
  {
    id: "planner",
    travellerType: "Wants help deciding",
    recommendation: "Use the cruise planner",
    reason:
      "Tell us your port hours, party and interests for a tailored Rijeka plan.",
    href: "/cruise-planner",
  },
];
