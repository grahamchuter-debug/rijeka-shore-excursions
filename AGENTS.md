# Rijeka Shore Excursions

World 2.0 editorial cruise planning site for rijekashoreexcursions.com.

## Positioning

Find the best version of your day from Rijeka.

Experience pillars: Krk and Kvarner Bay, Istrian towns and flavours, Slovenia caves/castles/Lipica, Rijeka and Opatija near the port.

## Platform

- Next.js static export (`output: "export"`, `trailingSlash: true`)
- Cloudflare **Workers Static Assets** (not Pages)
- Worker name: `rijeka-shore-excursions`
- Canonical: `https://rijekashoreexcursions.com`
- Do not attach custom domains without explicit approval

## Destination identity

- Config: `src/data/destination-identity.ts`
- Component: `src/components/DestinationLogo.tsx`
- Brand: Rijeka Shore Excursions

## Key paths

- Homepage: `src/app/page.tsx`
- Excursions: `/shore-excursions/`
- Cruise schedule: `/rijeka-cruise-schedule/`
- Port guide: `/rijeka-cruise-port-guide/`
- Data: `src/data/`
- Workers docs: `docs/CLOUDFLARE-WORKERS-DEPLOYMENT.md`

## Commercial rules

- Do not invent products, prices, ratings or return guarantees
- Affiliate CTAs use `rel="sponsored"` and partner disclosure
- Slovenia is another country — state this clearly on cross-border content
- Do not deploy or attach the production domain until audited and approved

## Regenerate

```bash
npm run download:images
npm run build
```
