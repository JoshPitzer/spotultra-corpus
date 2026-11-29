---
plane: Fabric
spotultra_id: "61"
operation_id: Domains_Update_Domain_(preview)
capability: domains/domains/update
method: PATCH
path: /v1/admin/domains/{domainId}?preview=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 61 — Domains_Update_Domain_(preview)

## Spec source

`tools/sources/authoring/domains/actions/domains.json` — the operation located by `"x-spotultra-spotultra-id": "61"` on the Fabric plane.

## Retirement

Microsoft no longer publishes the preview variant PATCH /v1/admin/domains/{domainId}?preview=true (Domains_Update_Domain_(preview)). It was published in microsoft/fabric-rest-api-specs at commit 6bc50a0b of 2026-08-25, in admin/swagger.json, and is absent at commit 3f8600f9 of 2026-11-10, as seen in the comparisons of 2026-11-13 and 2026-11-14, so it was removed between those two commits. The released operation at the same method and path, without the preview switch, is still published.

- Removed on: not stated by the recorded evidence
- Last published at: `admin/swagger.json` `paths["/domains/{domainId}?preview=true"].patch` in microsoft/fabric-rest-api-specs at commit `6bc50a0b` (2026-08-25), the commit the corpus was written from, and absent at commit `3f8600f9` (2026-11-10): https://github.com/microsoft/fabric-rest-api-specs/blob/6bc50a0b1502fce598bb0257fc077be07c7e2279/admin/swagger.json
- Replaced by: fabric/59 (`Domains_UpdateDomain`).

The spec copy, kept as the record of the operation, announced that this preview API would be deprecated on March 31, 2026 and replaced by a stable version at the same path, with breaking changes; the stable version is fabric/59, which Microsoft now publishes without the `preview` switch. March 31, 2026 is the date announced for the switch, not a record of when Microsoft stopped publishing this operation, so no removal date is given. The replacement is recorded in `tools/upstream-refresh/passes/2026-11-14/decisions.json`.
