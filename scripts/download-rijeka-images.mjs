#!/usr/bin/env node
/**
 * Download Rijeka-region images from Wikimedia Commons (CC-licensed).
 * Filenames keep pipeline-compatible bases used by src/lib/images.ts.
 */
import { writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const OUT = join(import.meta.dirname, "..", "public/images");
const SOURCE = join(import.meta.dirname, "..", "image-sources");
const UA =
  "RijekaShoreExcursions/1.0 (https://rijekashoreexcursions.com; image setup)";

/** Map output basename → Wikimedia Commons file candidates (first success wins). */
const IMAGE_FILES = {
  "hero-home.jpg": [
    "File:Rijeka Croatia.jpg",
    "File:Rijeka-view-2.jpg",
    "File:Rijeka Korzo in July 2023.jpg",
  ],
  "og-default.jpg": [
    "File:Rovinj, Croatia.jpg",
    "File:Rovinj Sunrise.jpg",
    "File:Anfiteatro de Pula, Croacia, 2017-04-17, DD 13-18 HDR PAN.jpg",
  ],
  "cruise-port.jpg": [
    "File:Rijeka Croatia.jpg",
    "File:Rijeka-view-2.jpg",
    "File:Korzo, Rijeka.jpg",
  ],
  // Pipeline slot: landmark / amphitheatre / castle stand-in
  "alhambra.jpg": [
    "File:Anfiteatro de Pula, Croacia, 2017-04-17, DD 13-18 HDR PAN.jpg",
    "File:Anfiteatro de Pula, Croacia, 2017-04-16, DD 07-11 PAN.jpg",
    "File:Pula Aerial View.jpg",
  ],
  // Hill towns / Motovun
  "granada.jpg": [
    "File:Aerial view to Motovun.jpg",
    "File:Motovun.jpg",
    "File:Motovun pano.jpg",
  ],
  // Dramatic viewpoint / Predjama
  "ronda.jpg": [
    "File:Predjama Castle, Slovenia, 20240502 0839 7445.jpg",
    "File:Predjama Castle, Slovenia, 20240502 0833 7417.jpg",
    "File:Höhlenburg Predjama, Slowenien.jpg",
  ],
  // Cave / karst interior
  "caminito.jpg": [
    "File:Postojna Cave 4772-4773 mod.jpg",
    "File:Postojna Cave. 2012-07-26 13-41-13.jpg",
    "File:Škocjan Caves, Slovenia, 20240502 1205 7545.jpg",
  ],
  // Coastal town / Opatija or Rovinj streets
  "mijas.jpg": [
    "File:Opatija, HR.jpg",
    "File:Opatija view.jpg",
    "File:Rovinj 2.jpg",
  ],
  // Historic streets / Korzo
  "historic.jpg": [
    "File:Rijeka Korzo in July 2023.jpg",
    "File:Korzo, Rijeka.jpg",
    "File:Rijeka-korzo-spring.jpg",
  ],
  // Fortress / Trsat
  "alcazaba.jpg": [
    "File:Croatia Trsat Castle BW 2014-10-14 12-19-23.jpg",
    "File:Rijeka, Trsat P6290046.JPG",
    "File:Le-Sanctuaire-Notre-Dame-de-Trsat-vu-depuis-la-montagne-derriere-Rijeka-2008.jpg",
  ],
  "food.jpg": [
    "File:3 ElementsofIstra-Wine,Olives,Lavender by ISTRIANA.jpg",
    "File:Olives (Medulin) - panoramio.jpg",
    "File:Olive plantation .jpg",
  ],
  "wine.jpg": [
    "File:3 ElementsofIstra-Wine,Olives,Lavender by ISTRIANA.jpg",
    "File:Olives (Medulin) - panoramio.jpg",
  ],
  "coast.jpg": [
    "File:Krk krk.jpg",
    "File:Vrbnik krk croatia.jpg",
    "File:The view from Obzova peak, Krk island, Croatia.jpg",
  ],
  "white-villages.jpg": [
    "File:Motovun.jpg",
    "File:Aerial view to Motovun.jpg",
    "File:Rovinj, Croatia.jpg",
  ],
  "walking.jpg": [
    "File:Korzo, Rijeka.jpg",
    "File:Rijeka Korzo in July 2023.jpg",
    "File:Rijeka-korzo-spring.jpg",
  ],
  "photography.jpg": [
    "File:Rovinj Sunrise.jpg",
    "File:Rovinj Valdibora Crkva svete Eufemije-1663.jpg",
    "File:Predjama Castle, Slovenia, 20240502 0839 7445.jpg",
  ],
  "private.jpg": [
    "File:Lipica horses (7198987762).jpg",
    "File:Lipica.jpg",
    "File:The view from Obzova peak, Krk island, Croatia.jpg",
  ],
  "family.jpg": [
    "File:Opatija view - 2.jpg",
    "File:Rijeka Korzo in July 2023.jpg",
    "File:Krk krk.jpg",
  ],
  "compare.jpg": [
    "File:Rijeka Croatia.jpg",
    "File:Rovinj, Croatia.jpg",
    "File:Predjama Castle, Slovenia, 20240502 0839 7445.jpg",
  ],
};

async function commonsUrl(fileTitle) {
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  api.searchParams.set("action", "query");
  api.searchParams.set("titles", fileTitle);
  api.searchParams.set("prop", "imageinfo");
  api.searchParams.set("iiprop", "url");
  api.searchParams.set("iiurlwidth", "2400");
  api.searchParams.set("format", "json");
  const res = await fetch(api, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`API ${res.status}`);
  const data = await res.json();
  const pages = data?.query?.pages ?? {};
  for (const page of Object.values(pages)) {
    const info = page?.imageinfo?.[0];
    if (info?.thumburl) return info.thumburl;
    if (info?.url) return info.url;
  }
  return null;
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`Download ${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(dest, buf);
  return buf.length;
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  mkdirSync(SOURCE, { recursive: true });

  for (const [outName, candidates] of Object.entries(IMAGE_FILES)) {
    const dest = join(OUT, outName);
    const srcLog = join(SOURCE, outName.replace(/\.jpg$/, ".txt"));
    let ok = false;
    for (const candidate of candidates) {
      try {
        console.log(`Trying ${outName} ← ${candidate}`);
        const url = await commonsUrl(candidate);
        if (!url) {
          console.warn(`  no URL for ${candidate}`);
          continue;
        }
        const bytes = await download(url, dest);
        writeFileSync(
          srcLog,
          `file: ${candidate}\nurl: ${url}\nbytes: ${bytes}\nua: ${UA}\n`,
        );
        console.log(`  OK ${outName} (${bytes} bytes)`);
        ok = true;
        break;
      } catch (err) {
        console.warn(`  fail ${candidate}: ${err.message}`);
      }
    }
    if (!ok) {
      console.error(`FAILED ${outName}`);
    }
  }

  const logo = join(OUT, "logo-mark.svg");
  if (!existsSync(logo)) {
    const fallback = join(
      import.meta.dirname,
      "..",
      "public",
      "images",
      "logo-mark.svg",
    );
    if (existsSync(fallback)) copyFileSync(fallback, logo);
  }

  console.log("Done. Run: npm run optimize:images");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
