# Future Signature Tour — Rijeka

## Concept (not available yet)

**Rijeka Signature: Krk, Kvarner Views and Local Flavours**

Potential structure when launched:

1. Early collection at the cruise port
2. Transfer to Krk Island via the mainland bridge
3. Historic town and coastal exploration on Krk
4. Kvarner viewpoint stop for photography and orientation
5. Local food or tasting
6. Optional flexible pacing for mixed-energy groups
7. Return to Rijeka with cruise-aware timing
8. Conservative return buffer for island road traffic

## Architecture readiness

The site data model already supports:

- `SupplierKind`: `exclusive` | `future` | `shore-excursions-group` | `affiliate`
- Signature Tour badge / `comingSoon` gate
- Direct product fields (without live checkout yet)
- Comparison against cruise-line style messaging (editorial only)

## Launch gate

Do **not** advertise this as available until:

- Product is bookable
- `comingSoon: false`
- Pricing / inclusions verified
- Direct checkout or partner URL live

Path: `/rijeka-signature-experience/`

Data: `src/data/signature-experience.ts` (`rijekaSignatureExperience`)
