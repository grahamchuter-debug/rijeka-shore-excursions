import type { FAQ } from "./types";

export const SIGNATURE_EXPERIENCE_PATH = "/rijeka-signature-experience";

export interface SignatureBenefit {
  emoji: string;
  title: string;
  description: string;
}

/**
 * Future flagship concept only. Architecture lives here so the product can go live later
 * without a data-model change — see FUTURE_SIGNATURE_TOUR.md at the project root.
 * Do not present this as a bookable product anywhere in the UI while comingSoon is true.
 */
export const rijekaSignatureExperience = {
  slug: "rijeka-signature-experience",
  title: "Rijeka Signature: Krk, Kvarner Views and Local Flavours",
  seoTitle: "Rijeka Signature Experience — Future Small-Group Krk & Kvarner Day",
  metaDescription:
    "Preview a future small-group Rijeka signature day combining Krk Island, Kvarner viewpoints and local flavours — designed around cruise timings. Not currently bookable.",
  tagline:
    "A future small-group day linking Krk Island, Kvarner viewpoints and local flavours — built around your ship, not a generic coach circuit.",
  overview:
    "Rijeka Signature is a product concept in preparation. The proposed experience would take a small number of guests to Krk for island towns and coastal character, pause at a Kvarner viewpoint chosen for light and atmosphere, and include a locally sourced tasting or lunch stop. It does not currently exist as a bookable excursion, and no dates, guest limits or prices are final.",
  comingSoon: true,
  benefits: [
    {
      emoji: "👥",
      title: "Small-group by design",
      description:
        "A proposed intimate group size intended to keep walking stops unhurried and conversations with the guide personal.",
    },
    {
      emoji: "🏝️",
      title: "Krk Island included",
      description:
        "Historic towns and island scenery on Croatia’s large Kvarner island — reached by road bridge from the mainland.",
    },
    {
      emoji: "🌊",
      title: "Kvarner viewpoint stops",
      description:
        "A coastal or hillside pause planned for photography and orientation, chosen for conditions rather than a fixed brochure stop.",
    },
    {
      emoji: "🍽️",
      title: "Local flavours",
      description:
        "A tasting or lunch stop featuring Kvarner and northern Adriatic produce, subject to final partner arrangements.",
    },
    {
      emoji: "🧭",
      title: "Flexible routing",
      description:
        "Sequencing designed to adapt to ship time, weather, crowding and the interests of each small group.",
    },
    {
      emoji: "🚢",
      title: "Cruise-first timing",
      description:
        "The future operating plan will be built backwards from all-aboard with a conservative return margin for island road traffic.",
    },
    {
      emoji: "📸",
      title: "Island and bay in one day",
      description:
        "Krk’s island character and Kvarner’s open-water views in a single itinerary, rather than choosing one and skipping the other.",
    },
    {
      emoji: "✨",
      title: "Not a Slovenia substitute",
      description:
        "This concept stays in the Kvarner sphere — distinct from Postojna, Škocjan and other cross-border cave days.",
    },
  ] satisfies SignatureBenefit[],
  faqs: [
    {
      question: "Can I book Rijeka Signature now?",
      answer:
        "No. The experience is in preparation and is not currently available to book. This page describes the intended concept only.",
    },
    {
      question: "What would the future experience include?",
      answer:
        "The current concept includes a small group size, Krk Island highlights, a Kvarner viewpoint stop, local flavours and cruise-timed routing. Details may change before launch.",
    },
    {
      question: "Why focus on Krk rather than Istria or Slovenia?",
      answer:
        "Krk is the island day closest in spirit to Rijeka’s Kvarner setting. Istria and Slovenia remain excellent separate excursion choices; Signature is meant to express the bay and island character rather than replace those longer routes.",
    },
    {
      question: "What should I book in the meantime?",
      answer:
        "Use our current shore-excursion guides and editorial picks to compare bookable Krk, Istria, Slovenia cave and private-touring options for your call.",
    },
  ] satisfies FAQ[],
};

export function getSignatureEditorialRecommendation() {
  return {
    category: "best-got" as const,
    title: rijekaSignatureExperience.title,
    description:
      "A future small-group Krk, Kvarner-viewpoint and local-flavours day. In preparation and not currently bookable.",
    href: SIGNATURE_EXPERIENCE_PATH,
    signature: true,
    comingSoon: true,
  };
}
