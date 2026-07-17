import type { EditorialCategory } from "./types";

export interface EditorialCategoryDef {
  id: EditorialCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export const EDITORIAL_CATEGORIES: EditorialCategoryDef[] = [
  { id: "editors-choice", label: "Editor's Choice", shortLabel: "Editor's Choice", description: "Our strongest overall choice for a well-timed Rijeka cruise day." },
  { id: "best-historic", label: "Best Historic Experience", shortLabel: "Historic", description: "Pula’s Arena, Istrian towns and layered Adriatic heritage." },
  { id: "best-independent", label: "Best Independent Experience", shortLabel: "Independent", description: "A realistic self-guided Korzo day when your berth allows." },
  { id: "best-coastal", label: "Best Coastal Experience", shortLabel: "Coastal", description: "Krk Island scenery and Kvarner coastal atmosphere." },
  { id: "best-view", label: "Best Views", shortLabel: "Views", description: "Trsat above Rijeka, Krk viewpoints and Istrian hill towns." },
  { id: "best-got", label: "Most Unusual", shortLabel: "Unusual", description: "Slovenia cave and castle days across the border." },
  { id: "best-families", label: "Best for Families", shortLabel: "Families", description: "Flexible Krk or near-port options with manageable pacing." },
  { id: "best-photography", label: "Best Photography", shortLabel: "Photography", description: "Krk coastline, Rovinj harbour colour and karst cave drama." },
  { id: "best-food", label: "Best Food & Wine", shortLabel: "Food & Wine", description: "Istrian hill towns, olive oil and peninsula flavours." },
  { id: "best-luxury", label: "Best Private Tour", shortLabel: "Private", description: "Dedicated transport and flexible pacing for your own party." },
  { id: "hidden-gem", label: "Hidden Gem", shortLabel: "Hidden Gem", description: "Opatija Riviera and quieter near-port stops beyond the coach circuit." },
  { id: "best-value", label: "Best Value", shortLabel: "Best Value", description: "A rewarding port day without unnecessary distance." },
  { id: "best-short-port", label: "Best Short Port Call", shortLabel: "Short Port", description: "Rijeka centre or Opatija when hours cannot support a long regional loop." },
];

export interface EditorsCollectionItem {
  id: string;
  emoji: string;
  label: string;
  description: string;
  href: string;
  cta: string;
  signature?: boolean;
  comingSoon?: boolean;
}

export const editorsCollectionItems: EditorsCollectionItem[] = [
  {
    id: "editors-choice",
    emoji: "⭐",
    label: "Editor's Choice",
    description: "Postojna Cave and Predjama Castle — the most unusual cross-border day from Rijeka when hours allow.",
    href: "/shore-excursions/postojna-cave-and-predjama-castle/",
    cta: "View our top pick",
  },
  {
    id: "first-time",
    emoji: "🏝️",
    label: "Best First-Time Tour",
    description: "Krk Island Highlights for first-time visitors wanting island scenery without leaving Croatia.",
    href: "/shore-excursions/krk-island-highlights/",
    cta: "Discover Krk",
  },
  {
    id: "coastal",
    emoji: "🏛️",
    label: "Best History & Scenery",
    description: "Pula, Rovinj and the Istrian Coast — Roman scale plus harbour-town colour.",
    href: "/shore-excursions/pula-rovinj-and-istrian-coast/",
    cta: "Explore Istria",
  },
  {
    id: "food-wine",
    emoji: "🍷",
    label: "Best Food & Wine",
    description: "Istrian hill towns or a private Pula olive-oil experience for peninsula flavours.",
    href: "/istria-from-rijeka-cruise-port/",
    cta: "Taste Istria",
  },
  {
    id: "private",
    emoji: "🚗",
    label: "Best Private Tour",
    description: "Private Krk or private Istria — a route built around your party's pace and priorities.",
    href: "/private-rijeka-shore-excursions/",
    cta: "View private options",
  },
  {
    id: "photography",
    emoji: "📸",
    label: "Best Photography",
    description: "Krk viewpoints, Rovinj’s harbour silhouette or Predjama’s cliff fortress.",
    href: "/best-rijeka-shore-excursions/",
    cta: "See photo days",
  },
  {
    id: "families",
    emoji: "👨‍👩‍👧‍👦",
    label: "Best for Families",
    description: "Krk or a near-port Korzo day keeps pacing flexible for mixed ages.",
    href: "/rijeka-or-krk-from-the-cruise-port/",
    cta: "Compare options",
  },
  {
    id: "independent",
    emoji: "🚶",
    label: "Best Independent",
    description: "Korzo, market and optional Trsat when you prefer not to board a coach.",
    href: "/can-you-walk-from-rijeka-cruise-port/",
    cta: "Explore independently",
  },
];

export function getEditorialLabel(id: EditorialCategory): string {
  return EDITORIAL_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function getEditorialCategory(id: EditorialCategory): EditorialCategoryDef | undefined {
  return EDITORIAL_CATEGORIES.find((c) => c.id === id);
}