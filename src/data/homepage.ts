import type { ExperienceCard, FAQ, VisitorType } from "./types";
import { experiencePaths } from "./experiences";

export const homepageTagline = "Find the best version of your day from Rijeka";

export const homepageTrustLine =
  "Cruise-focused planning · Independent excursions · Secure booking · Regional expertise";

export const visitorTypes: VisitorType[] = [
  {
    id: "port-day",
    label: "I'm visiting Rijeka for the day on a cruise",
    shortLabel: "Port day",
    description:
      "Match your hours ashore to Rijeka centre, Krk, Istria or a Slovenia cave day with a proper return buffer.",
    href: "/shore-excursions",
    cta: "Plan my port day",
  },
  {
    id: "first-time",
    label: "It's my first time in the region",
    shortLabel: "First visit",
    description:
      "Compare Krk, Istria and Slovenia before choosing the experience that best fits your first call.",
    href: "/best-rijeka-shore-excursions/",
    cta: "See first-time picks",
  },
  {
    id: "independent",
    label: "I prefer to explore independently",
    shortLabel: "Independent",
    description:
      "Walk toward Korzo and the harbour when your berth allows — and know when you still need a tour.",
    href: "/can-you-walk-from-rijeka-cruise-port/",
    cta: "Explore independently",
  },
  {
    id: "planner",
    label: "I want help choosing my day",
    shortLabel: "Cruise planner",
    description:
      "Tell us your port times, interests, mobility and budget for a tailored Rijeka-region plan.",
    href: "/cruise-planner",
    cta: "Use the planner",
  },
];

export interface HomeSection {
  slug: string;
  number: string;
  title: string;
  description: string;
  href: string;
  cta: string;
}

export const experienceCards: ExperienceCard[] = experiencePaths;

export const coreSections: HomeSection[] = [
  {
    slug: "shore-excursions",
    number: "01",
    title: "Shore Excursions",
    description: "Krk, Istria and Slovenia cave days — matched to cruise-port timings.",
    href: "/shore-excursions",
    cta: "Browse excursions",
  },
  {
    slug: "cruise-port-guide",
    number: "02",
    title: "Rijeka Cruise Port Guide",
    description: "Berths, walking routes, taxis, Trsat and practical return-to-ship planning.",
    href: "/rijeka-cruise-port-guide/",
    cta: "Read the port guide",
  },
  {
    slug: "compare",
    number: "03",
    title: "Compare Your Options",
    description: "Krk or Istria? Croatia or Slovenia? Clear comparisons without overselling.",
    href: "/krk-or-istria-from-rijeka/",
    cta: "Compare day trips",
  },
  {
    slug: "independent",
    number: "04",
    title: "Explore Independently",
    description: "A Korzo-focused day with transport advice when walking is not enough.",
    href: "/can-you-walk-from-rijeka-cruise-port/",
    cta: "Plan a DIY day",
  },
  {
    slug: "ship-schedules",
    number: "05",
    title: "Ship Schedules",
    description: "Check published Rijeka arrivals before committing to a long regional tour.",
    href: "/rijeka-cruise-schedule/",
    cta: "View schedules",
  },
  {
    slug: "faq",
    number: "06",
    title: "Rijeka FAQs",
    description: "Honest answers on walkability, borders, Krk, Istria and timing.",
    href: "/faq",
    cta: "Read the FAQs",
  },
];

export const passengerSnapshot = {
  eyebrow: "Cruise passenger snapshot",
  title: "Rijeka at a glance",
  items: [
    { label: "Cruise destination", value: "Rijeka, Kvarner Bay", detail: "Northern Adriatic gateway" },
    { label: "Best known for", value: "Gateway to Krk, Istria and Slovenia", detail: "Several very different days" },
    { label: "Best for", value: "Scenic touring, history, caves and private excursions", detail: "Match distance to port hours" },
    { label: "Independent option", value: "Rijeka centre and Korzo", detail: "Berth and tender arrangements can vary" },
  ],
};

export const finalCta = {
  title: "Ready to plan your day from Rijeka?",
  body: "Compare Krk, Istria and Slovenia options — then check live availability with our excursion partner.",
  primary: { href: "/shore-excursions/", label: "Explore Rijeka Excursions" },
  secondary: { href: "/best-rijeka-shore-excursions/", label: "Which excursion is right?" },
};

export function getHomepageFaqs(): FAQ[] {
  return [
    {
      question: "Can I walk from Rijeka cruise port into the city?",
      answer:
        "Often yes for Korzo and the central harbour area, but walking time depends on your exact berth or tender landing. Confirm the route on arrival rather than assuming a fixed distance.",
    },
    {
      question: "Is Slovenia part of Croatia?",
      answer:
        "No. Slovenia is another country. Postojna Cave, Predjama Castle, Škocjan Caves and Lipica require a cross-border day — carry whatever documentation the operator and authorities require.",
    },
    {
      question: "Krk, Istria or a cave day — which should I choose?",
      answer:
        "Choose Krk for island scenery, Istria for Roman towns and hill settlements, and Slovenia for caves, Predjama and Lipica. Short calls usually favour Rijeka centre or Opatija instead.",
    },
    {
      question: "Do I need a shore excursion in Rijeka?",
      answer:
        "Not always. Independent exploring can work for Korzo and nearby city sights. Book an excursion when Krk, Istria or Slovenia is the priority, or when you want private timing around your ship.",
    },
    {
      question: "How early should I return to the ship?",
      answer:
        "Aim to reach the terminal 60–90 minutes before all-aboard for a city day. Allow more margin for Krk, Istria or any Slovenia itinerary, including possible border delays.",
    },
  ];
}
