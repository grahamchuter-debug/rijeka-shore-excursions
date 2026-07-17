# Rijeka — Shore Excursions Group Inventory

Verified live SEG products for Rijeka cruise port. Editorial copy lives in `src/data/excursions.ts`. Do **not** invent prices, ratings or inclusions beyond supplier facts.

```json
{
  "source_port": "Rijeka",
  "scrape_date_local": "2026-07-17",
  "tour_count": 10,
  "canonical_booking_pattern": "https://www.shoreexcursionsgroup.com/tour/{path-slug}/{code}",
  "affiliate_notes": [
    "Use absolute SEG product URLs with productId matching the path code.",
    "CTA pattern: Check Current Price / Check Availability on Shore Excursions Group.",
    "Links should use rel='noopener noreferrer sponsored'.",
    "Do not invent AID/tracking query params until partnership docs confirm them."
  ],
  "data_quality_notes": [
    "Prices must not be persisted as fixed catalogue prices.",
    "Inclusions/exclusions are often narrative; prefer supplier meta fields when present.",
    "Cross-border Slovenia tours require valid travel documents — no definitive immigration advice in editorial copy.",
    "Rijeka berths can vary; tendering is possible — keep port logistics cautious."
  ]
}
```

## Shared / standard tours

| SEG code | Official title | Editorial slug | Duration | Size | Type | Activity | Food / notes | Wheelchair / access | URL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| eurjposcavepred | Postojna Cave and Predjama Castle | `postojna-cave-and-predjama-castle` | 7h | Standard | Cave Tour | Moderate | Not included | Postojna: manual wheelchairs only; Predjama: exterior only | https://www.shoreexcursionsgroup.com/tour/postojna-cave-and-predjama-castle/eurjposcavepred |
| eurjhighistmola | Highlights of Istria-Hum, Motovun and Labin | `istrian-hill-towns-hum-motovun-labin` | 8h | Standard | Eco/Nature | Moderate | Wine tasting and snack (3 wines + traditional snacks) | Wheelchair accessible per supplier | https://www.shoreexcursionsgroup.com/tour/highlights-of-istria-hum-motovun-and-labin/eurjhighistmola |
| eurjpulrovist | Pula, Rovinj and Panoramic Istrian Coast | `pula-rovinj-and-istrian-coast` | 7h | Standard | Scenic/Cultural/Historical | Moderate | Not included | Wheelchair accessible per supplier | https://www.shoreexcursionsgroup.com/tour/pula-rovinj-and-panoramic-istrian-coast/eurjpulrovist |
| eurjlipstudsko | Lipica Stud Farm and Skocjan Caves | `lipica-and-skocjan-caves` | 7h | Standard | Cave Tour | Moderate | Not included | Only Lipica wheelchair accessible | https://www.shoreexcursionsgroup.com/tour/lipica-stud-farm-and-skocjan-caves/eurjlipstudsko |
| eurjgoldenkrk | Golden Island of Krk | `krk-island-highlights` | 6h | Standard | Scenic/Cultural/Historical | Moderate | Not included | Wheelchair accessible per supplier | https://www.shoreexcursionsgroup.com/tour/golden-island-of-krk/eurjgoldenkrk |

## Private tours

| SEG code | Official title | Editorial slug | Duration | Size | Notes | URL |
| --- | --- | --- | --- | --- | --- | --- |
| eurjpvtgolislkrk | Private Golden Island of Krk | `private-krk-island-discovery` | 6h | Private | Leaves pier/tender | https://www.shoreexcursionsgroup.com/tour/private-golden-island-of-krk/eurjpvtgolislkrk |
| eurjpvtlipsko | Private Lipica Stud Farm and Skocjan Caves | `private-lipica-and-skocjan` | 7h | Private | Cave Tour; food not included | https://www.shoreexcursionsgroup.com/tour/private-lipica-stud-farm-and-skocjan-caves/eurjpvtlipsko |
| eurjpvtporecrov | Private Porec and Rovinj | `private-porec-and-rovinj` | 6h 30m | Private | Leaves The Cruise Pier; basilica has steps; Rovinj church approach steep | https://www.shoreexcursionsgroup.com/tour/private-porec-and-rovinj/eurjpvtporecrov |
| eurjpvtpulolive | Private Pula and Olive Oil Tasting | `private-pula-olive-oil` | 6h 30m | Private | Culinary; olive oil tastings + local snacks; ~1.5h walking; not wheelchair accessible | https://www.shoreexcursionsgroup.com/tour/private-pula-and-olive-oil-tasting/eurjpvtpulolive |
| eurjpvtpularovis | Private Pula, Rovinj and Panoramic Istrian Coast | `private-pula-and-rovinj` | 7h | Private | Leaves pier/tender | https://www.shoreexcursionsgroup.com/tour/private-pula-rovinj-and-panoramic-istrian-coast/eurjpvtpularovis |

## Editorial badges (site mapping)

| Editorial slug | Badge |
| --- | --- |
| postojna-cave-and-predjama-castle | `editors-choice` (Most Unusual Day Trip) |
| istrian-hill-towns-hum-motovun-labin | `food-culture` |
| pula-rovinj-and-istrian-coast | `best-for-first-time` |
| lipica-and-skocjan-caves | `cross-border` |
| krk-island-highlights | `island-favourite` (Island Favourite) |
| private-krk-island-discovery | `private-experience` |
| private-lipica-and-skocjan | `private-experience` |
| private-porec-and-rovinj | `best-of-istria` |
| private-pula-olive-oil | `food-culture` |
| private-pula-and-rovinj | `private-experience` |

## Featured on homepage

1. `postojna-cave-and-predjama-castle`
2. `krk-island-highlights`
3. `pula-rovinj-and-istrian-coast`

## Geography reminders

- **Krk** — island in Kvarner Bay (bridge from mainland)
- **Istria** — peninsula (Pula, Rovinj, Poreč, Hum, Motovun, Labin)
- **Slovenia** — Postojna, Predjama, Škocjan, Lipica (cross-border from Rijeka)

Raw scrape JSON: `data/seg-rijeka-inventory.json`
