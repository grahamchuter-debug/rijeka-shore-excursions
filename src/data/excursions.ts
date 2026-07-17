import type { ExcursionPage } from "./types";

/**
 * Rijeka cruise calls may use more than one docking area, and some ships tender.
 * From the main passenger terminal, the city centre (Korzo) is often a short walk —
 * typically around 5–10 minutes — but berths vary by call, so treat walking times as
 * indicative. Organised excursions leave from the cruise ship pier or tender pier
 * as stated on each booking. Cross-border days into Slovenia need valid travel
 * documents as required by the operator and authorities; allow contingency for
 * border delays. Plan every day backwards from your ship's stated all-aboard time.
 */
export const RIJEKA_PORT_LOGISTICS =
  "Cruise ships calling at Rijeka may use different docking areas, and some calls tender rather than berth alongside. Confirm your exact meeting point from your booking confirmation — tours typically leave from the cruise ship pier or tender pier. From the main passenger terminal, Rijeka's centre (including Korzo) is often walkable in roughly 5–10 minutes, but berths and walking times vary by call, so treat that as a guide rather than a guarantee. Destinations such as Krk, Istria and Slovenia's karst sites all require organised coach or private transport from the port. Cross-border tours into Slovenia require valid travel documentation as required by the operator and border authorities; delays at the border are possible, so build a conservative return buffer. Always plan your day backwards from the ship's stated all-aboard time, not only its published departure.";

export const SEG_SUPPLIER = {
  kind: "shore-excursions-group" as const,
  name: "Shore Excursions Group",
};

export const excursions: ExcursionPage[] = [
  {
    slug: "postojna-cave-and-predjama-castle",
    title: "Postojna Cave and Predjama Castle",
    seoTitle: "Postojna Cave & Predjama Castle from Rijeka",
    metaDescription:
      "Cross into Slovenia from Rijeka cruise port for Postojna Cave and cliff-perched Predjama Castle on a seven-hour day trip.",
    category: "Slovenia caves and karst",
    badge: "editors-choice",
    tagline: "Slovenia’s most famous cave system and Europe’s cliff-side castle — a day that feels unlike any other from Rijeka.",
    duration: "7 Hours",
    pace: "Moderate",
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Not included (per supplier)",
    locations: ["Postojna Cave", "Predjama Castle", "Slovenia"],
    experienceStyle: "Cave Tour",
    bestFor:
      "Travellers who want a memorable cross-border day into Slovenia’s karst landscape rather than a coastal sightseeing loop",
    overview:
      "A full day from Rijeka cruise port into Slovenia pairing Postojna Cave — explored partly by underground train — with Predjama Castle, the fortress built into a sheer cliff face a short drive away.",
    body: [
      "After meeting at the pier or tender pier, the coach crosses into Slovenia toward Postojna. The cave visit is the centrepiece: an underground landscape of passages and chambers, with the distinctive electric train section that sets Postojna apart from many other show caves.",
      "Nearby, Predjama Castle clings to a 123-metre cliff above the Lokva River’s sink. You see how a medieval stronghold used the cave mouth as both fortress and refuge — a striking contrast to the underground world you have just left.",
      "Food is not included on this itinerary, so plan snacks or a meal around the day. Wear warm layers for the cave’s cool temperature, even in summer.",
    ],
    highlights: [
      "Guided visit to Postojna Cave, including its underground train section",
      "Stop at Predjama Castle, perched in a vertical cliff face",
      "A cross-border day into Slovenia’s classic karst country from Rijeka",
      "Seven-hour format that suits a full port call with a sensible return buffer",
    ],
    included: [
      "Professional local guiding for the day’s stops",
      "Transportation from the cruise ship pier or tender pier",
      "Cave and castle itinerary as described by the supplier",
    ],
    notIncluded: [
      "Food and drink — listed by the supplier as not included",
      "Any purchases or optional extras beyond the standard itinerary",
    ],
    portLogistics: RIJEKA_PORT_LOGISTICS,
    tips: [
      "Bring a warm layer — Postojna Cave stays cool year-round",
      "Carry valid travel documents for the Slovenia border crossing; requirements are set by the operator and authorities",
      "Postojna is listed as accessible for manual wheelchairs only; Predjama is exterior access only for wheelchair users — confirm details with your booking if mobility is a concern",
    ],
    faqs: [
      {
        question: "Are Postojna and Predjama in Croatia?",
        answer:
          "No. Both sites are in Slovenia. This is a cross-border day trip from Rijeka cruise port, so valid travel documents are required as directed by the operator and border authorities.",
      },
      {
        question: "Is food included?",
        answer:
          "No. The supplier lists food and beverage as not included — eat before you leave, or plan for a stop or snacks during the day.",
      },
      {
        question: "Is this tour wheelchair accessible?",
        answer:
          "Per the supplier, Postojna Cave is accessible for manual wheelchairs only, and Predjama Castle is wheelchair accessible from the outside only. Confirm current arrangements when you book.",
      },
    ],
    relatedExcursionSlugs: [
      "lipica-and-skocjan-caves",
      "private-lipica-and-skocjan",
      "pula-rovinj-and-istrian-coast",
    ],
    featured: true,
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/postojna-cave-and-predjama-castle/eurjposcavepred",
      productId: "eurjposcavepred",
    },
    whyRecommend:
      "The most unusual full-day option from Rijeka — underground karst and a cliff castle in one itinerary.",
    planningCaveat:
      "Allow extra return margin for the Slovenia border and coach traffic on busy ship days.",
    imageKey: "scenic",
  },

  {
    slug: "istrian-hill-towns-hum-motovun-labin",
    title: "Istrian Hill Towns and Local Flavours",
    seoTitle: "Istrian Hill Towns from Rijeka — Hum, Motovun & Labin",
    metaDescription:
      "Explore Hum, Motovun and Labin on the Istrian peninsula from Rijeka, with wine tasting and local snacks included.",
    category: "Istria",
    badge: "food-culture",
    tagline: "Medieval hill towns, valley views and a proper taste of Istrian wine and produce.",
    duration: "8 Hours",
    pace: "Moderate",
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Wine tasting and snack included (per supplier)",
    locations: ["Hum", "Motovun", "Labin", "Istria"],
    experienceStyle: "Eco/Nature",
    bestFor:
      "Travellers who want inland Istria — hill towns and flavours — rather than a pure coastal amphitheatre-and-harbour day",
    overview:
      "An eight-hour coach day across the Istrian peninsula visiting the tiny hill town of Hum, the Venetian-walled hilltop of Motovun and Labin, with a tasting of local wines and traditional snacks built into the itinerary.",
    body: [
      "Leaving from the pier or tender pier, the route heads into central Istria. Hum is famous as one of the world’s smallest towns — a compact stone settlement that rewards a slow walk more than a rushed photo stop.",
      "Motovun rises above the Mirna Valley with Venetian walls and a hilltop core that defines inland Istria for many visitors. Expect cobbles, views and a pace that suits wandering rather than ticking monuments.",
      "Labin adds another hill-town chapter before the return to Rijeka. The supplier includes a tasting of local wines with traditional snacks such as prosciutto, olives, olive oil and cheese — a food-led contrast to sightseeing-only days.",
    ],
    highlights: [
      "Time in Hum, Motovun and Labin — three distinct Istrian hill towns",
      "Wine tasting with local traditional snacks included per the supplier",
      "A nature-and-culture day focused on inland Istria, not just the coast",
      "Eight-hour window suited to a full port call from Rijeka",
    ],
    included: [
      "Coach transportation from the cruise pier or tender pier",
      "Guided visits to Hum, Motovun and Labin as scheduled",
      "Tasting of local wines with traditional snacks (per supplier)",
    ],
    notIncluded: [
      "A full sit-down lunch beyond the included tasting and snacks",
      "Purchases of wine, grappa or souvenirs during free time",
    ],
    portLogistics: RIJEKA_PORT_LOGISTICS,
    tips: [
      "Wear flat walking shoes — hill towns mean cobbles and slopes",
      "Cover shoulders and knees if you plan to enter churches",
      "The supplier lists this tour as wheelchair accessible; confirm specific stop access when booking if you need step-free routes",
    ],
    faqs: [
      {
        question: "Is Istria an island?",
        answer:
          "No. Istria is a peninsula shared mainly by Croatia (with a smaller Slovenian share). This tour stays on the Croatian side of the peninsula.",
      },
      {
        question: "Is food included?",
        answer:
          "The supplier includes a tasting of local wines with traditional snacks. It is not described as a full multi-course lunch, so plan accordingly if you want a larger meal.",
      },
      {
        question: "How long is the day?",
        answer:
          "About eight hours from Rijeka cruise port, which suits a comfortably long call with a proper return buffer.",
      },
    ],
    relatedExcursionSlugs: [
      "pula-rovinj-and-istrian-coast",
      "private-pula-olive-oil",
      "private-porec-and-rovinj",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/highlights-of-istria-hum-motovun-and-labin/eurjhighistmola",
      productId: "eurjhighistmola",
    },
    imageKey: "wine",
  },

  {
    slug: "pula-rovinj-and-istrian-coast",
    title: "Pula, Rovinj and the Istrian Coast",
    seoTitle: "Pula & Rovinj Shore Excursion from Rijeka",
    metaDescription:
      "See Pula’s Roman Arena and Rovinj’s old town on a seven-hour Istrian coast day from Rijeka cruise port.",
    category: "Istria",
    badge: "best-for-first-time",
    tagline: "Roman Pula and picture-book Rovinj in one coastal Istrian day.",
    duration: "7 Hours",
    pace: "Moderate",
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Not included (per supplier)",
    locations: ["Pula", "Rovinj", "Istrian coast"],
    experienceStyle: "Scenic/Cultural/Historical",
    bestFor:
      "First-time visitors who want Istria’s two headline coastal towns in a single organised day from Rijeka",
    overview:
      "A seven-hour highlights day linking Pula — home to one of Croatia’s best-preserved Roman amphitheatres — with Rovinj’s old town on the west Istrian coast, with coastal scenery between the stops.",
    body: [
      "From Rijeka the coach runs south onto the Istrian peninsula toward Pula. The Arena anchors the visit: a substantial Roman amphitheatre that still dominates the town’s identity, alongside other classical remains in the historic centre.",
      "Rovinj follows — a former island settlement joined to the mainland, with a compact old town climbing toward the church of St Euphemia and a harbour that photographs beautifully in almost any light.",
      "Food is not included, so use free time for a café or lunch if the schedule allows, and keep an eye on the regroup time for the return to the ship.",
    ],
    highlights: [
      "Guided time in Pula focused on the Roman Arena and historic centre",
      "Rovinj’s old town and harbour on the west Istrian coast",
      "Panoramic coastal driving between the two towns",
      "A clear first-time Istria itinerary from Rijeka cruise port",
    ],
    included: [
      "Transportation from the cruise pier or tender pier",
      "Guided sightseeing in Pula and Rovinj as scheduled",
    ],
    notIncluded: [
      "Food and drink — not included per the supplier",
      "Optional purchases during free time",
    ],
    portLogistics: RIJEKA_PORT_LOGISTICS,
    tips: [
      "Wear comfortable walking shoes for cobbles in both towns",
      "Cover shoulders and knees if entering churches",
      "The supplier lists this tour as wheelchair accessible — confirm stop-by-stop detail if you need step-free access",
    ],
    faqs: [
      {
        question: "Is this a good first excursion from Rijeka?",
        answer:
          "Yes for many first-time visitors — it covers two of Istria’s best-known coastal towns without crossing into Slovenia.",
      },
      {
        question: "Is lunch included?",
        answer:
          "No. The supplier lists food and beverage as not included.",
      },
      {
        question: "How far is Pula from Rijeka?",
        answer:
          "Pula sits near the southern tip of the Istrian peninsula. Expect a substantial road journey each way within a seven-hour organised day — this is not a short near-port walk.",
      },
    ],
    relatedExcursionSlugs: [
      "private-pula-and-rovinj",
      "istrian-hill-towns-hum-motovun-labin",
      "private-pula-olive-oil",
    ],
    featured: true,
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/pula-rovinj-and-panoramic-istrian-coast/eurjpulrovist",
      productId: "eurjpulrovist",
    },
    imageKey: "historic",
  },

  {
    slug: "lipica-and-skocjan-caves",
    title: "Lipica Horses and Škocjan Caves",
    seoTitle: "Lipica Stud Farm & Škocjan Caves from Rijeka",
    metaDescription:
      "Visit Lipica Stud Farm and UNESCO-listed Škocjan Caves in Slovenia on a seven-hour day from Rijeka cruise port.",
    category: "Slovenia caves and karst",
    badge: "cross-border",
    tagline: "Lipizzaner heritage and one of the world’s great underground canyons — across the border in Slovenia.",
    duration: "7 Hours",
    pace: "Moderate",
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Not included (per supplier)",
    locations: ["Lipica Stud Farm", "Škocjan Caves", "Slovenia"],
    experienceStyle: "Cave Tour",
    bestFor:
      "Nature-focused travellers who want UNESCO karst scenery plus the historic Lipica stud farm in one Slovenia day",
    overview:
      "A seven-hour cross-border excursion from Rijeka to Lipica Stud Farm — home of the Lipizzaner tradition since the sixteenth century — and the UNESCO-listed Škocjan Caves, known for their vast underground canyon.",
    body: [
      "The day crosses into Slovenia toward the Karst plateau. Škocjan Caves showcase an underground river canyon on a dramatic scale, with walkways and viewpoints that feel very different from a typical coastal shore day.",
      "Lipica Stud Farm adds living heritage: centuries of Lipizzaner breeding in a parkland setting that is as much cultural landscape as tourist stop.",
      "Wear warm, comfortable clothing for the cave section. Food is not included, and only Lipica is listed as wheelchair accessible — the caves are not a step-free experience for most guests.",
    ],
    highlights: [
      "Visit to UNESCO-listed Škocjan Caves and their underground canyon",
      "Time at historic Lipica Stud Farm, origin of the Lipizzaner horse",
      "A Slovenia karst day distinct from Istria’s coastal towns",
      "Seven-hour timing from Rijeka cruise port",
    ],
    included: [
      "Transportation from the cruise pier or tender pier",
      "Guided visits at Lipica and Škocjan as scheduled by the supplier",
    ],
    notIncluded: [
      "Food and drink — not included per the supplier",
      "Optional purchases at the stud farm or park facilities",
    ],
    portLogistics: RIJEKA_PORT_LOGISTICS,
    tips: [
      "Dress warmly for Škocjan Caves regardless of outdoor temperature",
      "Carry valid documents for entering Slovenia",
      "Per the supplier, only Lipica Stud Farm is wheelchair accessible — discuss cave access needs before booking",
    ],
    faqs: [
      {
        question: "Are Škocjan Caves the same as Postojna?",
        answer:
          "No. Both are major Slovenian show caves, but they are different sites. Škocjan is especially known for its underground canyon; Postojna is a separate excursion with Predjama Castle.",
      },
      {
        question: "Is this wheelchair accessible?",
        answer:
          "Per the supplier, only Lipica Stud Farm is wheelchair accessible. Confirm current cave access rules when you book.",
      },
      {
        question: "Is food included?",
        answer: "No. The supplier lists food and beverage as not included.",
      },
    ],
    relatedExcursionSlugs: [
      "postojna-cave-and-predjama-castle",
      "private-lipica-and-skocjan",
      "krk-island-highlights",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/lipica-stud-farm-and-skocjan-caves/eurjlipstudsko",
      productId: "eurjlipstudsko",
    },
    imageKey: "photography",
  },

  {
    slug: "krk-island-highlights",
    title: "Krk Island Highlights from Rijeka",
    seoTitle: "Krk Island Shore Excursion from Rijeka",
    metaDescription:
      "Discover Krk — Croatia’s large Kvarner island — on a six-hour scenic and cultural day from Rijeka cruise port.",
    category: "Krk and Kvarner",
    badge: "island-favourite",
    tagline: "The “golden island” of Kvarner — towns, coast and island atmosphere without leaving Croatia.",
    duration: "6 Hours",
    pace: "Moderate",
    groupType: "Standard",
    activityLevel: "Moderate",
    foodBeverage: "Not included (per supplier)",
    locations: ["Krk Island", "Kvarner Bay"],
    experienceStyle: "Scenic/Cultural/Historical",
    bestFor:
      "First-time visitors who want an island day close to Rijeka without a long Istria or Slovenia journey",
    overview:
      "A six-hour introduction to Krk, the large island in Kvarner Bay long nicknamed the “golden island” for its climate and fertile landscape — combining scenic driving with historic towns and coastal character.",
    body: [
      "Krk sits in the centre of Kvarner Bay and is linked to the mainland by bridge, so the day is an island excursion rather than a ferry expedition. The itinerary focuses on the island’s cultural heritage and varied landscapes — from historic town cores to quieter coastal stretches.",
      "Expect walking in historic centres and time for photographs rather than a beach-only day. Food is not included, so use free time for a café or local snack if the schedule allows.",
      "At six hours, this is often a slightly shorter full-day option than the long Istria or Slovenia circuits — useful when you want island scenery with a comfortable return margin.",
    ],
    highlights: [
      "Guided exploration of Krk’s historic towns and island landscapes",
      "Scenic Kvarner Bay setting close to Rijeka cruise port",
      "Cultural and coastal stops rather than a single monument day",
      "Six-hour timing that suits many standard port calls",
    ],
    included: [
      "Transportation from the cruise ship pier or tender pier",
      "Guided island sightseeing as scheduled",
    ],
    notIncluded: [
      "Food and drink — not included per the supplier",
      "Beach equipment or swimming stops unless arranged separately on the day",
    ],
    portLogistics: RIJEKA_PORT_LOGISTICS,
    tips: [
      "Wear flat walking shoes and sun protection",
      "Cover shoulders and knees if entering religious sites",
      "The supplier lists this tour as wheelchair accessible — confirm stop details if you need step-free routes",
    ],
    faqs: [
      {
        question: "Is Krk an island or part of the mainland?",
        answer:
          "Krk is an island in Kvarner Bay — Croatia’s largest island — connected to the mainland by bridge. It is not on the Istrian peninsula.",
      },
      {
        question: "Is food included?",
        answer: "No. The supplier lists food and beverage as not included.",
      },
      {
        question: "Is there a private version of this tour?",
        answer:
          "Yes — a private Golden Island of Krk option is available for travellers who prefer a dedicated vehicle and pace.",
      },
    ],
    relatedExcursionSlugs: [
      "private-krk-island-discovery",
      "pula-rovinj-and-istrian-coast",
      "postojna-cave-and-predjama-castle",
    ],
    featured: true,
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/golden-island-of-krk/eurjgoldenkrk",
      productId: "eurjgoldenkrk",
    },
    imageKey: "coast",
  },

  {
    slug: "private-krk-island-discovery",
    title: "Private Krk Island Discovery",
    seoTitle: "Private Krk Island Tour from Rijeka",
    metaDescription:
      "Explore Krk Island privately from Rijeka cruise port on a six-hour dedicated day shaped around your party.",
    category: "Private tours",
    badge: "private-experience",
    tagline: "Krk’s towns and coast on a private schedule built around your ship.",
    duration: "6 Hours",
    pace: "Moderate",
    groupType: "Private",
    activityLevel: "Moderate",
    foodBeverage: "Not included (per supplier)",
    locations: ["Krk Island", "Kvarner Bay"],
    experienceStyle: "Private Sightseeing",
    bestFor:
      "Families and small groups who want Krk without a large coach group, with pacing they can adjust",
    overview:
      "A private six-hour day on Krk Island from Rijeka cruise port — the same island highlights spirit as the shared tour, with a dedicated vehicle and guide rather than a standard group departure.",
    body: [
      "You meet at the pier or tender pier and cross to Krk for a privately paced look at the island’s historic towns, coastal views and cultural stops. Without a large group, you can linger where the light or atmosphere rewards it.",
      "Food remains your own arrangement. Use free time for a café or local lunch if you prefer a slower midday break.",
      "Private format suits mixed-age parties and anyone who wants a quieter island day while still covering Krk’s signature character.",
    ],
    highlights: [
      "Private vehicle and guiding for a Krk island day",
      "Flexible pacing through historic towns and coastal scenery",
      "Six-hour window from Rijeka cruise port",
      "Useful alternative to the standard shared Krk departure",
    ],
    included: [
      "Private transportation from the cruise pier or tender pier",
      "Private guiding for the scheduled island itinerary",
    ],
    notIncluded: [
      "Food and drink — not included per the supplier",
      "Optional purchases during free time",
    ],
    portLogistics: RIJEKA_PORT_LOGISTICS,
    tips: [
      "Share any mobility needs when booking so the operator can advise on stops",
      "Bring sun protection for exposed coastal walks",
      "Agree a clear return buffer with your guide relative to all-aboard",
    ],
    faqs: [
      {
        question: "How does this differ from the standard Krk tour?",
        answer:
          "You travel privately rather than with a standard group, so pacing and attention are dedicated to your party. Duration remains about six hours.",
      },
      {
        question: "Is food included?",
        answer: "No. The supplier lists food and beverage as not included.",
      },
      {
        question: "Is Krk reached by ferry?",
        answer:
          "Krk is linked to the mainland by bridge; this is a road-based island day from Rijeka, not a ferry cruise.",
      },
    ],
    relatedExcursionSlugs: [
      "krk-island-highlights",
      "private-pula-and-rovinj",
      "private-lipica-and-skocjan",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/private-golden-island-of-krk/eurjpvtgolislkrk",
      productId: "eurjpvtgolislkrk",
    },
    imageKey: "private",
  },

  {
    slug: "private-lipica-and-skocjan",
    title: "Private Lipica and Škocjan Discovery",
    seoTitle: "Private Lipica & Škocjan Caves from Rijeka",
    metaDescription:
      "Private day from Rijeka to Lipica Stud Farm and Škocjan Caves in Slovenia — seven hours, dedicated pace.",
    category: "Private tours",
    badge: "private-experience",
    tagline: "Škocjan’s underground canyon and Lipica’s horses — privately guided across the Slovenian border.",
    duration: "7 Hours",
    pace: "Moderate",
    groupType: "Private",
    activityLevel: "Moderate",
    foodBeverage: "Not included (per supplier)",
    locations: ["Lipica Stud Farm", "Škocjan Caves", "Slovenia"],
    experienceStyle: "Cave Tour",
    bestFor:
      "Travellers who want the Lipica and Škocjan pairing with a private vehicle and more control over pacing",
    overview:
      "A private seven-hour cross-border day from Rijeka combining Lipica Stud Farm with UNESCO-listed Škocjan Caves — the private counterpart to the shared Lipica and Škocjan excursion.",
    body: [
      "Crossing into Slovenia, you visit the karst landscape on a schedule dedicated to your party. Škocjan’s underground canyon and Lipica’s stud farm remain the two anchors of the day.",
      "Private format helps if you want more time at one stop and a tighter visit at the other, within the overall seven-hour window.",
      "Warm clothing for the caves, valid border documents and a conservative return buffer still apply — private does not remove cross-border logistics.",
    ],
    highlights: [
      "Private guiding at Lipica and Škocjan",
      "UNESCO cave landscapes with a dedicated pace",
      "Historic Lipizzaner stud farm visit",
      "Seven-hour cross-border day from Rijeka",
    ],
    included: [
      "Private transportation from the cruise pier or tender pier",
      "Private guided visits as scheduled",
    ],
    notIncluded: [
      "Food and drink — not included per the supplier",
      "Optional purchases at site facilities",
    ],
    portLogistics: RIJEKA_PORT_LOGISTICS,
    tips: [
      "Dress warmly for the caves",
      "Carry valid travel documents for Slovenia",
      "Expect that cave sections may not suit all mobility levels — confirm access before booking",
    ],
    faqs: [
      {
        question: "Is this the same route as the standard Lipica and Škocjan tour?",
        answer:
          "It covers the same core pairing — Lipica Stud Farm and Škocjan Caves — in a private format rather than a standard group departure.",
      },
      {
        question: "Do I need a passport?",
        answer:
          "You need valid travel documents as required by the operator and border authorities for entering Slovenia. We do not give immigration advice — confirm current requirements before you sail.",
      },
      {
        question: "Is food included?",
        answer: "No. The supplier lists food and beverage as not included.",
      },
    ],
    relatedExcursionSlugs: [
      "lipica-and-skocjan-caves",
      "postojna-cave-and-predjama-castle",
      "private-krk-island-discovery",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/private-lipica-stud-farm-and-skocjan-caves/eurjpvtlipsko",
      productId: "eurjpvtlipsko",
    },
    imageKey: "private",
  },

  {
    slug: "private-porec-and-rovinj",
    title: "Private Poreč and Rovinj",
    seoTitle: "Private Poreč & Rovinj Tour from Rijeka",
    metaDescription:
      "Private walking day in Poreč and Rovinj from Rijeka — about 6.5 hours along Istria’s west coast.",
    category: "Private tours",
    badge: "best-of-istria",
    tagline: "Two west-coast Istrian jewels — Poreč’s basilica heritage and Rovinj’s old town — privately guided.",
    duration: "6 Hours 30 Minutes",
    pace: "Moderate",
    groupType: "Private",
    activityLevel: "Moderate",
    foodBeverage: "Not included (per supplier)",
    locations: ["Poreč", "Rovinj", "Istria"],
    experienceStyle: "Private Sightseeing",
    bestFor:
      "Travellers focused on west Istria’s historic coastal towns who prefer a private walking pace",
    overview:
      "A private 6.5-hour day from the cruise pier linking Poreč — known for its Euphrasian Basilica complex — with Rovinj’s compact old town, explored on foot with your own guide.",
    body: [
      "Poreč opens the day with a guided walk through its historic core, including time around the Euphrasian Basilica area. The supplier notes steps at the basilica entrance — worth knowing if mobility is limited.",
      "Rovinj follows: medieval street patterns, harbour views and the climb toward St Euphemia. The supplier notes that the uphill approach from parking can make the church itself impractical for some wheelchair users.",
      "Leave from the cruise pier, keep documents and timing disciplined for the return, and use free time for a café if you want a longer break between the two towns.",
    ],
    highlights: [
      "Private guided walking time in Poreč’s old city",
      "Visit focused on the Euphrasian Basilica complex (steps at entrance)",
      "Guided exploration of Rovinj’s historic harbour town",
      "6.5-hour private format from Rijeka cruise pier",
    ],
    included: [
      "Private transportation from the cruise pier",
      "Private guiding in Poreč and Rovinj",
    ],
    notIncluded: [
      "Food and drink — not included per the supplier",
      "Optional interior fees or purchases beyond the standard walk",
    ],
    portLogistics: RIJEKA_PORT_LOGISTICS,
    tips: [
      "Expect steps at the Euphrasian Basilica entrance in Poreč",
      "Rovinj’s church approach includes a long uphill walk from parking — discuss alternatives if needed",
      "Wear flat shoes for cobbles in both towns",
    ],
    faqs: [
      {
        question: "Is this tour fully wheelchair accessible?",
        answer:
          "Per the supplier, it is not fully accessible: there are steps at the Euphrasian Basilica in Poreč, and the uphill walk to St Euphemia in Rovinj can rule out that stop for some guests.",
      },
      {
        question: "How do you spell Poreč?",
        answer:
          "In Croatian it is Poreč (with the č). You may also see “Porec” on English booking pages — it is the same town.",
      },
      {
        question: "Is food included?",
        answer: "No. The supplier lists food and beverage as not included.",
      },
    ],
    relatedExcursionSlugs: [
      "pula-rovinj-and-istrian-coast",
      "private-pula-and-rovinj",
      "istrian-hill-towns-hum-motovun-labin",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/private-porec-and-rovinj/eurjpvtporecrov",
      productId: "eurjpvtporecrov",
    },
    imageKey: "historic",
  },

  {
    slug: "private-pula-olive-oil",
    title: "Private Pula and Olive-Oil Experience",
    seoTitle: "Private Pula & Olive Oil Tasting from Rijeka",
    metaDescription:
      "Private Pula walking tour plus Istrian olive-oil tasting and local snacks — about 6.5 hours from Rijeka.",
    category: "Private tours",
    badge: "food-culture",
    tagline: "Roman Pula on foot, then an Istrian olive-oil tasting with local snacks.",
    duration: "6 Hours 30 Minutes",
    pace: "Moderate",
    groupType: "Private",
    activityLevel: "Moderate",
    foodBeverage: "Olive oil tastings and local snacks (per supplier)",
    locations: ["Pula", "Istria"],
    experienceStyle: "Culinary",
    bestFor:
      "Food-minded travellers who want Pula’s Roman centre plus a hands-on olive-oil tasting in one private day",
    overview:
      "A private 6.5-hour culinary and cultural day from the cruise pier: a walking tour of Pula’s Roman highlights, followed by olive-oil tastings and local snacks at an Istrian producer.",
    body: [
      "In Pula, your guide focuses on the Arena and the compact historic streets around it — a concentrated look at the city’s Roman layer rather than a peninsula-wide highlights circuit.",
      "The tasting stop shifts the day toward Istria’s olive-oil tradition, with local snacks alongside the oils. This is a tasting experience, not a full multi-course lunch.",
      "The supplier notes roughly 1.5 hours of walking plus steps, and states guests should have no major mobility issues. This is not a wheelchair-accessible itinerary.",
    ],
    highlights: [
      "Private walking focus on Pula’s Roman Arena and historic centre",
      "Olive-oil tasting with local snacks included per the supplier",
      "Culinary angle on Istria beyond pure sightseeing",
      "6.5-hour private timing from Rijeka",
    ],
    included: [
      "Private transportation from the cruise pier",
      "Private guiding in Pula",
      "Olive oil tastings and local snacks (per supplier)",
    ],
    notIncluded: [
      "A full restaurant lunch beyond the tasting and snacks",
      "Bottle purchases to take home unless bought separately",
    ],
    portLogistics: RIJEKA_PORT_LOGISTICS,
    tips: [
      "Expect about 1.5 hours of walking and steps — mobility is required",
      "Wear comfortable shoes for cobbles and tasting-estate paths",
      "Cover shoulders and knees if church interiors are on your route",
    ],
    faqs: [
      {
        question: "Is this wheelchair accessible?",
        answer:
          "No. The supplier states guests must have no major mobility issues, notes roughly 1.5 hours of walking and steps, and lists the tour as not wheelchair accessible.",
      },
      {
        question: "Is a full meal included?",
        answer:
          "The supplier includes olive-oil tastings and local snacks. Treat that as a tasting stop rather than a guaranteed full lunch.",
      },
      {
        question: "Does this visit Rovinj as well?",
        answer:
          "No. This private day centres on Pula and an olive-oil tasting. For Pula with Rovinj, see the panoramic Istrian coast options.",
      },
    ],
    relatedExcursionSlugs: [
      "pula-rovinj-and-istrian-coast",
      "istrian-hill-towns-hum-motovun-labin",
      "private-pula-and-rovinj",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/private-pula-and-olive-oil-tasting/eurjpvtpulolive",
      productId: "eurjpvtpulolive",
    },
    imageKey: "food",
  },

  {
    slug: "private-pula-and-rovinj",
    title: "Private Pula and Rovinj Discovery",
    seoTitle: "Private Pula & Rovinj Shore Excursion from Rijeka",
    metaDescription:
      "Private seven-hour day from Rijeka covering Pula, Rovinj and the panoramic Istrian coast.",
    category: "Private tours",
    badge: "private-experience",
    tagline: "Pula’s Arena and Rovinj’s old town — the classic Istrian coast pairing, privately timed.",
    duration: "7 Hours",
    pace: "Moderate",
    groupType: "Private",
    activityLevel: "Moderate",
    foodBeverage: "Not included (per supplier)",
    locations: ["Pula", "Rovinj", "Istrian coast"],
    experienceStyle: "Private Sightseeing",
    bestFor:
      "Parties who want the Pula–Rovinj coastal highlights without joining a standard coach group",
    overview:
      "A private seven-hour counterpart to the shared Pula, Rovinj and Istrian coast day — Roman Pula, picturesque Rovinj and coastal scenery between them, with a dedicated vehicle from Rijeka.",
    body: [
      "Pula anchors the historical half of the day with the Arena and related Roman landmarks in the town centre. Your private guide can adjust how long you linger relative to the group version of the same pairing.",
      "Rovinj supplies the romantic harbour-town chapter — lanes, viewpoints and time for photographs before the return drive to Rijeka.",
      "Food is not included. Agree a lunch window with your guide if you want a sit-down break without risking the all-aboard buffer.",
    ],
    highlights: [
      "Private visit to Pula’s Roman Arena and historic centre",
      "Dedicated time in Rovinj’s old town",
      "Panoramic Istrian coastal driving between stops",
      "Seven-hour private format from the pier or tender pier",
    ],
    included: [
      "Private transportation from the cruise pier or tender pier",
      "Private guiding for Pula and Rovinj",
    ],
    notIncluded: [
      "Food and drink — not included per the supplier",
      "Optional purchases during free time",
    ],
    portLogistics: RIJEKA_PORT_LOGISTICS,
    tips: [
      "Wear walking shoes for cobbles in both towns",
      "Confirm wheelchair needs in advance — the supplier lists the shared version as accessible, but private stop choices can vary",
      "Keep a conservative return margin on busy ship days",
    ],
    faqs: [
      {
        question: "How does this differ from the standard Pula and Rovinj tour?",
        answer:
          "The destinations match the classic coastal pairing, but you travel privately with pacing dedicated to your party rather than a standard group departure.",
      },
      {
        question: "Is food included?",
        answer: "No. The supplier lists food and beverage as not included.",
      },
      {
        question: "Can we add an olive-oil stop?",
        answer:
          "This product is the Pula–Rovinj coastal day. For a dedicated olive-oil tasting with Pula, see the private Pula and olive-oil experience.",
      },
    ],
    relatedExcursionSlugs: [
      "pula-rovinj-and-istrian-coast",
      "private-pula-olive-oil",
      "private-porec-and-rovinj",
    ],
    supplier: {
      ...SEG_SUPPLIER,
      url: "https://www.shoreexcursionsgroup.com/tour/private-pula-rovinj-and-panoramic-istrian-coast/eurjpvtpularovis",
      productId: "eurjpvtpularovis",
    },
    imageKey: "private",
  },
];

export function getExcursionBySlug(slug: string): ExcursionPage | undefined {
  return excursions.find((excursion) => excursion.slug === slug);
}

export function getAllExcursionSlugs(): string[] {
  return excursions.map((excursion) => excursion.slug);
}

export function getFeaturedExcursions(): ExcursionPage[] {
  return excursions.filter((excursion) => excursion.featured);
}

export function getExcursionsByCategory(category: string): ExcursionPage[] {
  return excursions.filter((excursion) => excursion.category === category);
}
