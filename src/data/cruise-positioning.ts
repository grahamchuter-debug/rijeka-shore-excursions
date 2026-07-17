/**
 * Central cruise-positioning copy for homepage A/B readiness.
 */
export const cruisePositioning = {
  enabled: true,
  eyebrow: "Designed for Cruise Passengers",
  message:
    "Cruise-focused planning · Independent excursions · Secure booking · Regional expertise",
  variantBMessage: "Everything here is built around your time in port.",
  activeVariant: "A" as "A" | "B",
  showDayAshoreSection: true,
} as const;

export const cruisePassengerSnapshot = [
  { label: "Cruise destination", value: "Rijeka, Kvarner Bay" },
  { label: "Best known for", value: "Gateway to Krk, Istria and Slovenia" },
  { label: "Best for", value: "Scenic touring, history, caves and private excursions" },
  {
    label: "Independent option",
    value: "Rijeka centre and Korzo (exact berth or tender landing can vary)",
  },
  { label: "Flagship regional trips", value: "Krk, Pula and Rovinj, Postojna and Predjama" },
  {
    label: "Planning priority",
    value: "Match excursion distance to your ship’s port time",
  },
  { label: "Border note", value: "Slovenia is another country — carry required ID" },
  { label: "Currency", value: "Euro" },
] as const;

export function getCruiseTrustMessage(): string {
  if (cruisePositioning.activeVariant === "B") {
    return cruisePositioning.variantBMessage;
  }
  return cruisePositioning.message;
}

export interface DayAshoreItem {
  id: string;
  title: string;
  body: string;
  icon: "clock" | "route" | "walk" | "sunrise" | "viewpoint" | "food";
}

export const dayAshoreIntro =
  "The essential things cruise passengers should know before exploring from Rijeka.";

export const dayAshoreItems: DayAshoreItem[] = [
  {
    id: "time-in-port",
    title: "Typical time in port",
    body: "Usable hours ashore vary by sailing. Always check your own ship schedule and confirm all-aboard time before booking a long regional day.",
    icon: "clock",
  },
  {
    id: "excursion-length",
    title: "Ideal excursion length",
    body: "Krk, Istria and Slovenia cave days usually need a medium-to-long call. Rijeka centre and Opatija suit shorter windows.",
    icon: "route",
  },
  {
    id: "walking-level",
    title: "Walking level",
    body: "Korzo is broadly manageable on foot when your landing point allows. Trsat adds elevation; caves and historic centres have their own uneven surfaces.",
    icon: "walk",
  },
  {
    id: "best-early-stop",
    title: "Best early decision",
    body: "Decide city versus region before you leave the terminal — do not invent a Postojna stop after a full Korzo morning.",
    icon: "sunrise",
  },
  {
    id: "do-not-miss",
    title: "Do not miss",
    body: "Pick one headline: island Krk, Istrian towns, or a Slovenia cave day — then protect the return buffer.",
    icon: "viewpoint",
  },
  {
    id: "local-flavour",
    title: "Local flavour",
    body: "Near port, make time for a café on Korzo or a simple market lunch. On Istria days, food and olive-oil stops are part of the story when included.",
    icon: "food",
  },
];

export interface TravellerRecommendation {
  id: string;
  travellerType: string;
  recommendation: string;
  reason: string;
  href: string;
}

export const travellerRecommendations: TravellerRecommendation[] = [
  {
    id: "first-time",
    travellerType: "First-time regional visitor",
    recommendation: "Krk or Pula and Rovinj",
    reason: "Clear regional highlights with strong scenery or Roman–Venetian atmosphere.",
    href: "/best-rijeka-shore-excursions/",
  },
  {
    id: "caves",
    travellerType: "Cave and nature enthusiast",
    recommendation: "Postojna or Škocjan",
    reason: "Extraordinary karst landscapes across the border in Slovenia.",
    href: "/postojna-cave-from-rijeka-cruise-port/",
  },
  {
    id: "castle",
    travellerType: "Castle enthusiast",
    recommendation: "Predjama Castle",
    reason: "Usually paired with Postojna on a dramatic Slovenia day.",
    href: "/predjama-castle-from-rijeka/",
  },
  {
    id: "island",
    travellerType: "Island traveller",
    recommendation: "Krk Island",
    reason: "Coastal scenery, historic towns and a classic Croatian island day.",
    href: "/krk-from-rijeka-cruise-port/",
  },
  {
    id: "roman",
    travellerType: "Roman-history traveller",
    recommendation: "Pula",
    reason: "The Arena and Roman streetscape on an Istrian coast day.",
    href: "/pula-and-rovinj-from-rijeka/",
  },
  {
    id: "food",
    travellerType: "Food and wine traveller",
    recommendation: "Istrian towns or olive-oil experience",
    reason: "Hill towns and peninsula flavours beyond a simple city stroll.",
    href: "/istria-from-rijeka-cruise-port/",
  },
  {
    id: "private",
    travellerType: "Private-tour customer",
    recommendation: "Private Krk or private Istria",
    reason: "Flexible pacing for families and mixed-mobility parties.",
    href: "/private-rijeka-shore-excursions/",
  },
  {
    id: "short-call",
    travellerType: "Short port call",
    recommendation: "Rijeka or Opatija",
    reason: "Stay nearer the ship when hours cannot support a long regional loop.",
    href: "/one-day-in-rijeka/",
  },
  {
    id: "unusual",
    travellerType: "Passenger wanting something unusual",
    recommendation: "Slovenia caves and Lipica",
    reason: "Cross-border karst caves, Predjama and Lipizzaner heritage.",
    href: "/croatia-or-slovenia-shore-excursion-from-rijeka/",
  },
];
