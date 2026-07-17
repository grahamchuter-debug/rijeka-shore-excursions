import type { FAQ } from "./types";
import { getHomepageFaqs } from "./homepage";

export const extraFaqs: FAQ[] = [
  {
    question: "Where do cruise ships dock in Rijeka?",
    answer:
      "Rijeka may use more than one docking area depending on the call, and some ships tender rather than berth alongside. Check your ship’s information on arrival for the exact meeting point and any shuttle arrangements.",
  },
  {
    question: "How far is Korzo from the cruise passenger terminal?",
    answer:
      "From the main passenger terminal, Korzo is often roughly a 5–10 minute walk. Treat that as indicative — berths vary, and a different docking area or tender operation can change the picture.",
  },
  {
    question: "Can I explore Rijeka independently without a tour?",
    answer:
      "Yes, when your berth makes the centre walkable. A simple independent day might include Korzo, the waterfront and a café stop, with a conservative return to the terminal. Longer destinations such as Krk, Istria and Slovenia need organised transport.",
  },
  {
    question: "Is Opatija realistic on a cruise day?",
    answer:
      "Opatija sits along the Kvarner coast west of Rijeka and is often reached by local bus or taxi rather than as a long coach circuit. Confirm current local transport options and timings against your all-aboard time.",
  },
  {
    question: "How far is Krk from Rijeka cruise port?",
    answer:
      "Krk is a short organised transfer away via the mainland bridge into Kvarner Bay. It is an island day, not a walking excursion from the pier. Shared highlights tours typically run about six hours.",
  },
  {
    question: "Do I need a passport for Slovenia day trips?",
    answer:
      "Cross-border tours into Slovenia require valid travel documentation as required by the operator and border authorities. Requirements can change; confirm what you must carry before sailing. We do not provide immigration advice.",
  },
  {
    question: "Can border delays affect my return to the ship?",
    answer:
      "Yes. Even when tours are timed for cruise passengers, border queues and road traffic can slow a Slovenia day. Choose operators experienced with port calls and keep a generous personal buffer before all-aboard.",
  },
  {
    question: "What is the difference between Postojna and Škocjan?",
    answer:
      "Both are major Slovenian cave experiences, but they are different sites. Postojna is often paired with Predjama Castle; Škocjan is frequently paired with Lipica Stud Farm. Pick one cave day rather than trying to do both on a single short call.",
  },
  {
    question: "Is Istria an island?",
    answer:
      "No. Istria is a peninsula. From Rijeka you reach towns such as Pula, Rovinj, Poreč, Motovun, Hum and Labin by road across the peninsula.",
  },
  {
    question: "Should I book through the cruise line or independently?",
    answer:
      "Ship excursions offer the clearest protection if an organised tour is delayed. Reputable independent operators may offer smaller groups or different itineraries, but check their port-day experience, cancellation terms and return policy before booking.",
  },
  {
    question: "How much return-to-ship buffer should I allow?",
    answer:
      "For a near-port Rijeka day, aim to be at the terminal 60–90 minutes before all-aboard when possible. For Krk, Istria or Slovenia, build in additional road contingency — and border contingency for Slovenia.",
  },
  {
    question: "Are Rijeka shore excursions wheelchair accessible?",
    answer:
      "It varies by product. Some shared tours are listed as wheelchair accessible; others have cave, step or uphill limits (for example Predjama exterior only, or basilica steps in Poreč). Always read the supplier notes for your specific tour.",
  },
  {
    question: "What currency and language are used in Rijeka?",
    answer:
      "Croatia uses the euro. Croatian is the local language, and English is widely understood in visitor-facing businesses. Cards are common, but a little cash can still help for smaller cafés and markets.",
  },
  {
    question: "What food should I try around Rijeka and Istria?",
    answer:
      "Look for Adriatic seafood, Istrian truffle and olive-oil traditions inland, local wines, prosciutto and simple grilled dishes. On tasting tours, expect snacks and samples rather than assuming a full multi-course lunch unless the supplier says otherwise.",
  },
  {
    question: "Can I combine Krk and Istria in one port day?",
    answer:
      "Generally no — each is a full organised day on its own. Choose one focus for the call, or stay nearer Rijeka if your hours ashore are limited.",
  },
];

export function getAllFaqs(): FAQ[] {
  return [...getHomepageFaqs(), ...extraFaqs];
}
