export interface PlannerInput {
  arrivalTime?: string;
  departureTime?: string;
  adults: number;
  children: number;
  interests: string[];
  mobility: "full" | "some" | "limited";
  budget: "budget" | "mid" | "premium";
  travelStyle: "diy" | "guided";
}

export interface PlannerLink {
  label: string;
  href: string;
  why: string;
}

export interface PlannerResult {
  headline: string;
  summary: string;
  excursions: PlannerLink[];
  transfers: PlannerLink[];
  stay: PlannerLink[];
  logistics: PlannerLink[];
  dayPlan: { time: string; text: string }[];
}

export const PLANNER_VISITOR_TYPES = [
  {
    id: "independent",
    label: "Independent Rijeka explorer",
    description: "A Korzo-focused day using near-port walkability and your own return buffer.",
  },
  {
    id: "krk",
    label: "First-time Krk visitor",
    description: "An island day for passengers with enough port time for the bridge crossing and towns.",
  },
  {
    id: "istria",
    label: "Istria traveller",
    description: "Pula, Rovinj or hill towns when usable hours support a peninsula road day.",
  },
  {
    id: "slovenia",
    label: "Slovenia caves and heritage",
    description: "Postojna, Predjama, Škocjan or Lipica on a cross-border day with documentation ready.",
  },
] as const;

export const INTEREST_OPTIONS = [
  { id: "city", label: "Rijeka centre & Korzo" },
  { id: "krk", label: "Krk Island" },
  { id: "istria", label: "Istria (Pula, Rovinj, hill towns)" },
  { id: "slovenia", label: "Slovenia caves & Lipica" },
  { id: "food", label: "Food & olive oil" },
  { id: "photography", label: "Photography & scenery" },
  { id: "independent", label: "Independent travel" },
  { id: "private", label: "Private touring" },
];

type PlanKey = "independent" | "krk" | "istria" | "slovenia";

export const RIJEKA_DAY_PLANS: Record<
  PlanKey,
  { headline: string; summary: string; minimumHours: number; links: PlannerLink[]; dayPlan: PlannerResult["dayPlan"] }
> = {
  independent: {
    headline: "Independent Rijeka & Korzo",
    summary:
      "The most flexible choice: walk toward Korzo, the market and harbour when your berth or tender landing allows, with an optional Trsat climb.",
    minimumHours: 3,
    links: [
      {
        label: "Can you walk from Rijeka cruise port?",
        href: "/can-you-walk-from-rijeka-cruise-port/",
        why: "Honest walkability guidance for the city centre.",
      },
      {
        label: "One day in Rijeka",
        href: "/one-day-in-rijeka/",
        why: "Sample sequencing with a conservative return buffer.",
      },
    ],
    dayPlan: [
      { time: "On arrival", text: "Confirm berth or tender landing, photograph the exit, and set a personal all-aboard alarm." },
      { time: "Morning", text: "Korzo and the central streets for coffee and orientation; add the market if you want local colour." },
      { time: "Midday", text: "Simple lunch in the centre — keep it shorter if Trsat is still on the list." },
      { time: "Afternoon", text: "Optional Trsat Castle viewpoint, then a paced return to the terminal." },
    ],
  },
  krk: {
    headline: "Krk Island Day",
    summary:
      "The island favourite when your call is long enough for the mainland-to-island road journey and town stops.",
    minimumHours: 6,
    links: [
      {
        label: "Krk Island Highlights",
        href: "/shore-excursions/krk-island-highlights/",
        why: "Cruise-timed island touring from Rijeka.",
      },
      {
        label: "Krk from Rijeka cruise port",
        href: "/krk-from-rijeka-cruise-port/",
        why: "Planning notes for scenery, towns and return timing.",
      },
    ],
    dayPlan: [
      { time: "On arrival", text: "Meet the organised excursion promptly at the confirmed pier or tender point." },
      { time: "Morning", text: "Cross toward Krk via the bridge corridor and begin island stops." },
      { time: "Midday", text: "Historic towns, viewpoints and free time per the live itinerary." },
      { time: "Afternoon", text: "Return drive to Rijeka with a conservative buffer before all-aboard." },
    ],
  },
  istria: {
    headline: "Istria Peninsula Day",
    summary:
      "Roman Pula, Rovinj harbour colour or inland hill towns — a dedicated peninsula day from Rijeka.",
    minimumHours: 7,
    links: [
      {
        label: "Pula, Rovinj and the Istrian Coast",
        href: "/shore-excursions/pula-rovinj-and-istrian-coast/",
        why: "Classic coastal Istria pairing from the cruise port.",
      },
      {
        label: "Istria from Rijeka",
        href: "/istria-from-rijeka-cruise-port/",
        why: "Hill towns versus coast — choose one theme.",
      },
    ],
    dayPlan: [
      { time: "On arrival", text: "Meet your coach or private vehicle and leave Rijeka promptly." },
      { time: "Morning", text: "First Istrian stop — often Pula or a hill town depending on the product." },
      { time: "Midday", text: "Second town, lunch window and photo stops per itinerary." },
      { time: "Afternoon", text: "Return to Rijeka with traffic contingency built in." },
    ],
  },
  slovenia: {
    headline: "Slovenia Caves & Heritage Day",
    summary:
      "Cross-border Postojna and Predjama, or Škocjan and Lipica — distinctive days that need documentation and longer hours.",
    minimumHours: 7,
    links: [
      {
        label: "Postojna Cave and Predjama Castle",
        href: "/shore-excursions/postojna-cave-and-predjama-castle/",
        why: "The most unusual cross-border pairing from Rijeka.",
      },
      {
        label: "Croatia or Slovenia?",
        href: "/croatia-or-slovenia-shore-excursion-from-rijeka/",
        why: "Border basics and how to choose the right country for your day.",
      },
    ],
    dayPlan: [
      { time: "On arrival", text: "Meet the excursion with passport or required ID ready." },
      { time: "Morning", text: "Cross into Slovenia and begin the cave or Lipica programme." },
      { time: "Midday", text: "Second heritage stop (often Predjama or Škocjan pairing)." },
      { time: "Afternoon", text: "Return across the border to Rijeka with extra delay contingency." },
    ],
  },
};

function usableHours(input: PlannerInput): number {
  if (!input.arrivalTime || !input.departureTime) return 7.5;
  const [arrivalHour, arrivalMinute] = input.arrivalTime.split(":").map(Number);
  const [departureHour, departureMinute] = input.departureTime.split(":").map(Number);
  const elapsed = departureHour * 60 + departureMinute - arrivalHour * 60 - arrivalMinute;
  return Math.max(0, elapsed / 60 - 1.5);
}

function selectPlan(input: PlannerInput, hours: number): PlanKey {
  const interests = input.interests;
  if (
    input.travelStyle === "diy" ||
    interests.includes("independent") ||
    interests.includes("city") ||
    hours < 5
  ) {
    return "independent";
  }
  if (interests.includes("slovenia") && hours >= 7 && input.mobility !== "limited") return "slovenia";
  if ((interests.includes("istria") || interests.includes("food")) && hours >= 7) return "istria";
  if (interests.includes("krk") || interests.includes("photography")) return hours >= 6 ? "krk" : "independent";
  return hours >= 7 ? "istria" : hours >= 6 ? "krk" : "independent";
}

export function generateRijekaPlan(input: PlannerInput): PlannerResult {
  const hours = usableHours(input);
  const key = selectPlan(input, hours);
  const plan = RIJEKA_DAY_PLANS[key];
  const partySize = input.adults + input.children;
  const excursions = [...plan.links];

  if (input.budget === "premium" || interestsIncludePrivate(input)) {
    excursions.push({
      label: "Private Rijeka shore excursions",
      href: "/private-rijeka-shore-excursions/",
      why: "Flexible pacing for families and mixed-mobility parties.",
    });
  }

  return {
    headline: plan.headline,
    summary: `${plan.summary} Your call provides about ${hours.toFixed(1)} usable hours for ${partySize} guest${partySize === 1 ? "" : "s"}. ${hours < plan.minimumHours ? `This is shorter than the ${plan.minimumHours}-hour minimum we recommend for this direction, so consider Rijeka centre or Opatija instead.` : ""}`.trim(),
    excursions,
    transfers: [
      {
        label: "Rijeka Cruise Port Guide",
        href: "/rijeka-cruise-port-guide/",
        why: "Berths, walking times, taxis and city access.",
      },
    ],
    stay: [],
    logistics: [
      {
        label: "Rijeka Ship Schedule",
        href: "/rijeka-cruise-schedule/",
        why: "Recheck published arrival and departure for your call.",
      },
      {
        label: "Krk or Istria?",
        href: "/krk-or-istria-from-rijeka/",
        why: "Review honest trade-offs before booking a long regional day.",
      },
    ],
    dayPlan: [
      ...plan.dayPlan,
      {
        time: "Return buffer",
        text: "Reach the Rijeka terminal 60–90 minutes before all-aboard for a city day; regional and Slovenia days need additional road and border contingency.",
      },
    ],
  };
}

function interestsIncludePrivate(input: PlannerInput): boolean {
  return input.interests.includes("private");
}

