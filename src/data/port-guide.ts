import type { FAQ } from "./types";

export interface Terminal {
  name: string;
  quay: string;
  usedBy: string;
  cityAccess: string;
}

export interface PortGuideSection {
  heading: string;
  paragraphs: string[];
}

export const portGuideContent = {
  title: "Rijeka Cruise Port Guide",
  subtitle:
    "Berths, walking times, Korzo, Trsat, regional logistics and sensible return-to-ship planning.",
  terminals: [
    {
      name: "Main passenger / cruise berths",
      quay: "Rijeka has historically supported more than one docking area",
      usedBy: "Cruise ships calling at Rijeka (arrangements vary by call)",
      cityAccess:
        "Korzo and the centre are often within a short walk from many landing points, but exact times depend on berth or tender operations",
    },
    {
      name: "Tender operations",
      quay: "Some calls may tender rather than berth alongside",
      usedBy: "Calls where alongside berthing is not used",
      cityAccess:
        "Confirm tender landing, any shuttle and the return meeting point on the ship's daily programme",
    },
  ] as Terminal[],
  sections: [
    {
      heading: "Where cruise ships land in Rijeka",
      paragraphs: [
        "Rijeka may use different docking areas depending on the call, and some ships tender. Treat berth assignments and walking times as variable — your cruise line's daily programme is authoritative for your date.",
        "From the main passenger terminal, Rijeka's centre (including Korzo) is often walkable in roughly 5–10 minutes, but that is a guide rather than a guarantee when berths differ.",
      ],
    },
    {
      heading: "Near-port highlights",
      paragraphs: [
        "Korzo, the market and harbourfront form the independent-friendly core of a Rijeka city day.",
        "Trsat Castle adds elevation and views over Kvarner Bay — plan stairs or a short transport hop and leave margin for the descent.",
        "Opatija is a short regional hop west, not a walk from the pier.",
      ],
    },
    {
      heading: "Regional days: Krk, Istria and Slovenia",
      paragraphs: [
        "Krk, Istrian towns (including Pula and Rovinj) and Slovenia cave destinations all need organised transport and cruise-aware timing.",
        "Slovenia is another country. Carry required documentation and allow for possible border delays on Postojna, Predjama, Škocjan or Lipica days.",
      ],
    },
    {
      heading: "Return-to-ship planning",
      paragraphs: [
        "Work backwards from all-aboard, not published departure. Allow 60–90 minutes before all-aboard for a city day, and more for any regional or cross-border itinerary.",
        "Independent travellers are responsible for reaching the ship on time. If a long day does not leave a conservative margin, stay nearer Rijeka or Opatija.",
      ],
    },
  ] as PortGuideSection[],
};

export const portGuideFaqs: FAQ[] = [
  {
    question: "Can I walk into Rijeka from the cruise terminal?",
    answer:
      "Often yes for Korzo and the centre, depending on your berth or tender landing. Confirm the route on arrival.",
  },
  {
    question: "What can I see close to Rijeka cruise port?",
    answer:
      "Korzo, the market, harbourfront and — with more time — Trsat Castle are the main near-port options.",
  },
  {
    question: "Do I need transport for Krk or Istria?",
    answer:
      "Yes. Both are regional road destinations, not walking trips from the pier.",
  },
  {
    question: "Is Slovenia part of Croatia?",
    answer:
      "No. Slovenia is another country. Cross-border tours require valid documentation as required by the operator and authorities.",
  },
  {
    question: "How early should I return?",
    answer:
      "Reach the terminal 60–90 minutes before all-aboard for a city day, with a larger contingency for Krk, Istria or Slovenia.",
  },
];
