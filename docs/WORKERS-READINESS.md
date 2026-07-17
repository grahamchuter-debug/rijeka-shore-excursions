# Rijeka Shore Excursions — Workers readiness

| Field | Value |
|-------|--------|
| Worker name | `rijeka-shore-excursions` |
| Platform | Cloudflare Workers Static Assets V1.0 |
| Output directory | `./out` |
| Wrangler config | `wrangler.jsonc` |
| Compatibility date | `2026-07-17` |
| Canonical | `https://rijekashoreexcursions.com` |
| workers.dev | `https://rijeka-shore-excursions.dark-violet-8d91.workers.dev` |
| Apex Custom Domain | Attached and live (`cert_id` present) |
| www Custom Domain | Attached and live (`cert_id` present) |
| Pages | **Do not use** — `npm run pages:deploy` exits with error |

## Deploy status (2026-07-17)

- GitHub: `https://github.com/grahamchuter-debug/rijeka-shore-excursions.git` (`main`)
- Worker deployed; apex and www Custom Domains enabled
- Smoke verified remotely: homepage and tour pages on apex; homepage on www
- Preferred long-term www → apex **301 Redirect Rule** not yet applied (Wrangler OAuth lacks Zone DNS Edit). Both hostnames currently serve the Worker directly.

## Optional follow-up (dashboard)

When a token with Zone DNS Edit / Rules Edit is available:

1. Add Redirect Rule: hostname `www.rijekashoreexcursions.com` → `concat("https://rijekashoreexcursions.com", http.request.uri.path)` with query preserved, status **301**
2. Remove www as a Worker Custom Domain (leave apex only)
3. Keep www as proxied placeholder DNS (`AAAA 100::` or `A 192.0.2.1`) for the redirect target
4. Confirm Always Use HTTPS is on
