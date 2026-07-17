# Rijeka Shore Excursions — Workers readiness

| Field | Value |
|-------|--------|
| Worker name | `rijeka-shore-excursions` |
| Platform | Cloudflare Workers Static Assets V1.0 |
| Output directory | `./out` |
| Wrangler config | `wrangler.jsonc` |
| Compatibility date | `2026-07-17` |
| Canonical | `https://rijekashoreexcursions.com` |
| www behaviour | Permanent redirect `www` → apex (Redirect Rule; not a second Worker origin) |
| Custom domains in Wrangler | **Omitted until explicit deployment approval** |
| Pages | **Do not use** — `npm run pages:deploy` exits with error |

## Pre-deploy checklist

1. Site audited and explicitly approved for deploy
2. Confirm Cloudflare zone for `rijekashoreexcursions.com` is Active
3. Confirm Worker name `rijeka-shore-excursions` is unused in the account
4. Run `npm run qa:full`
5. Smoke on `*.workers.dev` only first
6. Attach apex Custom Domain only after approval
7. Add www → apex Redirect Rule after apex is live

## Blockers before production attach

- Explicit human approval required (do not deploy until then)
- Cruise schedule JSON currently empty — research in progress; do not invent calls
- Affiliate tracking query params not confirmed for the network (product URLs are live absolute SEG links)
