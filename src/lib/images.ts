export interface SiteImage {
  src: string;
  alt: string;
  base: string;
}

const B = "/images";

function img(base: string, alt: string): SiteImage {
  return { base, src: `${B}/${base}.jpg`, alt };
}

export const siteImages = {
  hero: img(
    "hero-home",
    "Rijeka and Kvarner Bay waterfront — gateway to Krk, Istria and Slovenia",
  ),
  ogDefault: img(
    "og-default",
    "Rijeka shore excursions — Krk, Istria and Slovenia from the cruise port",
  ),
  logo: {
    base: "logo-mark",
    src: `${B}/logo-mark.svg`,
    alt: "Rijeka Shore Excursions",
  },
  port: img(
    "cruise-port",
    "Rijeka cruise port waterfront — gateway to Korzo, Krk and the wider region",
  ),
} as const;

/**
 * Subject buckets mapped to the image pipeline bases in
 * scripts/optimize-images.mjs (populated by npm run download:images).
 */
export const subjectImages: Record<string, SiteImage> = {
  alhambra: img("alhambra", "Pula Arena — Roman amphitheatre on the Istrian coast"),
  granada: img("granada", "Motovun hill town in inland Istria"),
  ronda: img("ronda", "Predjama Castle built into a cliff in Slovenia"),
  caminito: img("caminito", "Postojna Cave chambers in Slovenia"),
  mijas: img("mijas", "Opatija Riviera along Kvarner Bay"),
  historic: img("historic", "Korzo pedestrian promenade in central Rijeka"),
  alcazaba: img("alcazaba", "Trsat Castle above Rijeka and Kvarner Bay"),
  coast: img("coast", "Island of Krk coastline and historic towns"),
  "white-villages": img("white-villages", "Istrian hill-town lanes and stone houses"),
  wine: img("wine", "Istrian olive groves, wine and local flavours"),
  walking: img("walking", "Walking toward Korzo from Rijeka cruise port"),
  photography: img("photography", "Rovinj harbour and coastal skyline in Istria"),
  private: img("private", "Lipizzaner horses at Lipica Stud Farm in Slovenia"),
  food: img("food", "Olive oil and Istrian food culture"),
  family: img("family", "Exploring Opatija and Kvarner Bay from Rijeka"),
  compare: img("compare", "Comparing Rijeka cruise excursion options from the port"),
  port: img("cruise-port", "Rijeka waterfront near the cruise passenger area"),
  highlights: img("alhambra", "Istrian and Slovenian highlights from Rijeka cruise port"),
  city: img("historic", "Rijeka city centre and Korzo from the cruise port"),
  history: img("alcazaba", "Trsat Castle and historic Rijeka viewpoints"),
  "hero-home": img("hero-home", "Rijeka and Kvarner Bay — cruise gateway hero image"),
  palace: img("ronda", "Predjama Castle from Rijeka cruise port"),
  scenic: img("photography", "Scenic northern Adriatic views from Rijeka"),
  kayak: img("coast", "Coastal scenery on Krk Island from Rijeka"),
  postojna: img("caminito", "Postojna Cave from Rijeka cruise port"),
  predjama: img("ronda", "Predjama Castle from Rijeka cruise port"),
  skocjan: img("caminito", "Škocjan Caves karst landscape in Slovenia"),
  lipica: img("private", "Lipizzaner horses at Lipica Stud Farm"),
  krk: img("coast", "Krk Island shore excursion from Rijeka"),
  istria: img("granada", "Istrian hill towns from Rijeka cruise port"),
  pula: img("alhambra", "Pula Arena from Rijeka cruise port"),
  rovinj: img("photography", "Rovinj from Rijeka cruise port"),
  opatija: img("mijas", "Opatija Riviera from Rijeka cruise port"),
  trsat: img("alcazaba", "Trsat Castle above Rijeka"),
  korzo: img("historic", "Korzo in Rijeka city centre"),
};

function pick(key: string): SiteImage {
  return subjectImages[key] ?? siteImages.ogDefault;
}

const excursionImageKeys: Record<string, string> = {
  "postojna-cave-and-predjama-castle": "postojna",
  "istrian-hill-towns-hum-motovun-labin": "istria",
  "pula-rovinj-and-istrian-coast": "pula",
  "lipica-and-skocjan-caves": "lipica",
  "krk-island-highlights": "krk",
  "private-krk-island-discovery": "krk",
  "private-lipica-and-skocjan": "lipica",
  "private-porec-and-rovinj": "rovinj",
  "private-pula-olive-oil": "food",
  "private-pula-and-rovinj": "pula",
};

export function getExcursionImage(slug: string): SiteImage {
  return pick(excursionImageKeys[slug] ?? "highlights");
}

export const excursionsHubImage = pick("historic");

const highlightImageKeys: Record<string, string> = {
  "trsat-castle": "trsat",
  "korzo-rijeka": "korzo",
  "opatija-riviera": "opatija",
};

export function getHighlightImage(slug: string): SiteImage {
  return pick(highlightImageKeys[slug] ?? "highlights");
}

export function getComparisonImage(_slug: string): SiteImage {
  return pick("compare");
}

export function getGuideImage(key: string): SiteImage {
  return pick(key in subjectImages ? key : "historic");
}

export function getHotelImage(_slug: string): SiteImage {
  return pick("historic");
}

export function getTransferImage(_slug: string): SiteImage {
  return pick("coast");
}

export const guidesHubImage = pick("historic");
