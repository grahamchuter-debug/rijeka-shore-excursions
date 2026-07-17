export type LogoConcept = "anchor-arch" | "harbour-m" | "fortress-gate";
export type LogoVariant = "full" | "compact" | "mark";
export type LogoTone = "default" | "on-dark";

export const destinationIdentity = {
  destination: "Rijeka",
  descriptor: "Shore Excursions",
  strapline: "Find the best version of your day from Rijeka",
  accessibleName: "Rijeka Shore Excursions",
  /** Adriatic blue + deep green — Kvarner maritime, not generic beach Croatia */
  accent: "kvarner-maritime",
  logoConcept: "harbour-m" as LogoConcept,
} as const;
