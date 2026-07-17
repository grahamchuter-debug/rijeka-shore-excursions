import type { ExperienceCard } from "./types";

/**
 * Four core experience pillars for Rijeka — Krk/Kvarner, Istria, Slovenia caves, near-port.
 */
export const experiencePaths: ExperienceCard[] = [
  {
    slug: "krk-kvarner",
    title: "Krk and Kvarner Bay",
    description:
      "Cross to the island of Krk for coastal scenery, historic towns and a relaxed taste of island life.",
    href: "/krk-from-rijeka-cruise-port/",
    cta: "Discover Krk",
    imageKey: "coast",
  },
  {
    slug: "istria",
    title: "Istrian towns and flavours",
    description:
      "Explore Roman Pula, colourful Rovinj, hilltop towns and the landscapes and flavours of Istria.",
    href: "/istria-from-rijeka-cruise-port/",
    cta: "Explore Istria",
    imageKey: "historic",
  },
  {
    slug: "slovenia-caves",
    title: "Caves, castles and Lipica",
    description:
      "Travel into Slovenia for extraordinary caves, dramatic castles and the celebrated Lipizzaner horses.",
    href: "/postojna-cave-from-rijeka-cruise-port/",
    cta: "Discover Slovenia",
    imageKey: "history",
  },
  {
    slug: "rijeka-opatija",
    title: "Rijeka and Opatija",
    description:
      "Stay closer to port for Rijeka’s maritime character, Trsat Castle and the elegant Opatija Riviera.",
    href: "/things-to-do-near-rijeka-cruise-port/",
    cta: "Explore Near the Port",
    imageKey: "city",
  },
];

export function getExperiencePathBySlug(slug: string): ExperienceCard | undefined {
  return experiencePaths.find((p) => p.slug === slug);
}
