import type { ScheduleEntry, ShipSchedulePort } from "./types";
import {
  filterEntriesByMonth,
  filterEntriesByYear,
  getMonthsWithEntries,
  type ScheduleYear,
} from "@/lib/schedule-utils";
import rijekaSchedule from "./imported-schedules/rijeka.json";

const SCHEDULE_FAQS = [
  {
    question: "How accurate are Rijeka cruise ship schedules?",
    answer:
      "The tables below summarise published research schedules for Rijeka port calls. Ship names, dates, arrival and departure times, and berthing arrangements can all change. Always confirm your own call directly with your cruise line before booking excursions or planning your day.",
  },
  {
    question: "Where do cruise ships land in Rijeka?",
    answer:
      "Rijeka has historically supported more than one docking area, and some calls may tender. Exact landing points and any shuttle arrangements vary by call — check your ship's daily programme on the day.",
  },
  {
    question: "Is a Rijeka call long enough for Slovenia or Istria?",
    answer:
      "Longer usable hours ashore are generally needed for Postojna, Škocjan, Pula–Rovinj or a full Krk loop. Shorter calls are better suited to Rijeka centre, Korzo, Trsat or Opatija. Confirm your own port times before booking a long regional day.",
  },
];

const SCHEDULE_TIPS = [
  "Confirm all-aboard time rather than relying only on the published departure",
  "Check whether your call berths or tenders before estimating walking time to Korzo",
  "Build extra margin for border crossings on any Slovenia itinerary",
  "Match excursion distance to usable hours — Krk, Istria and Slovenia are not near-port walks",
];

export const schedulePorts: ShipSchedulePort[] = [
  {
    slug: "rijeka",
    name: "Rijeka",
    country: "Croatia",
    seoTitle: "Rijeka Cruise Ship Schedule 2026–2027 | Port Calls",
    metaDescription:
      "Rijeka cruise ship schedule for 2026 and 2027 with arrival and departure times. Match your port hours to Krk, Istria or Slovenia excursions — and confirm with your cruise line.",
    intro:
      "Rijeka is a northern Adriatic gateway to Kvarner Bay, Krk Island, Istria and cross-border days into Slovenia. Use published call windows to judge whether a long regional tour fits — then confirm times with your cruise line.",
    description:
      "Gateway to Kvarner, Krk, Istria and Slovenia — plan your shore day around real port hours, not assumptions.",
    scheduleOverview:
      "Published research schedules currently cover mid-to-late 2026 and selected 2027 calls. Earlier-season 2026 dates may still appear on other aggregators and should be treated as provisional until confirmed by your cruise line. Berth and tender arrangements are not implied by these times alone.",
    planningTips: SCHEDULE_TIPS,
    faqs: SCHEDULE_FAQS,
  },
];

const scheduleData: Record<string, ScheduleEntry[]> = {
  rijeka: rijekaSchedule as ScheduleEntry[],
};

export function getSchedulePortBySlug(slug: string): ShipSchedulePort | undefined {
  return schedulePorts.find((port) => port.slug === slug);
}

export function getAllSchedulePortSlugs(): string[] {
  return schedulePorts.map((port) => port.slug);
}

export function getScheduleEntries(slug: string): ScheduleEntry[] {
  return scheduleData[slug] ?? [];
}

export function getScheduleEntryCount(slug: string): number {
  return getScheduleEntries(slug).length;
}

export function getScheduleEntriesForYear(slug: string, year: ScheduleYear): ScheduleEntry[] {
  return filterEntriesByYear(getScheduleEntries(slug), year);
}

export function getScheduleEntriesForMonth(slug: string, monthKey: string): ScheduleEntry[] {
  return filterEntriesByMonth(getScheduleEntries(slug), monthKey);
}

export function getVerifiedMonthKeys(slug: string): string[] {
  return getMonthsWithEntries(getScheduleEntries(slug));
}

export function searchSchedulesByShip(query: string): { portSlug: string; entries: ScheduleEntry[] }[] {
  const normalised = query.toLowerCase().trim();
  if (!normalised) return [];

  return schedulePorts
    .map((port) => ({
      portSlug: port.slug,
      entries: getScheduleEntries(port.slug).filter(
        (entry) =>
          entry.ship.toLowerCase().includes(normalised) ||
          entry.cruiseLine.toLowerCase().includes(normalised),
      ),
    }))
    .filter((result) => result.entries.length > 0);
}

export function getTodayTomorrowEntries(slug: string): {
  today: ScheduleEntry[];
  tomorrow: ScheduleEntry[];
} {
  const entries = getScheduleEntries(slug);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateKey = (date: Date) => date.toISOString().slice(0, 10);

  return {
    today: entries.filter((entry) => entry.date === dateKey(today)),
    tomorrow: entries.filter((entry) => entry.date === dateKey(tomorrow)),
  };
}
