---
plane: Fabric
spotultra_id: "345"
operation_id: Items_Bulk_Export_Item_Definitions_(beta)
capability: fabric-items/bulk/export-definitions
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkExportDefinitions?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 345 — Items_Bulk_Export_Item_Definitions_(beta)

## Spec source

`tools/sources/authoring/fabric-items/actions/bulk.json` — the operation located by `"x-spotultra-spotultra-id": "345"` on the Fabric plane.

## Retirement

Microsoft no longer publishes the beta variant POST /v1/workspaces/{workspaceId}/items/bulkExportDefinitions?beta=true (Items_Bulk_Export_Item_Definitions_(beta)). It was published in microsoft/fabric-rest-api-specs at commit 6bc50a0b of 2026-08-25, in platform/swagger.json, and is absent at commit 3f8600f9 of 2026-11-10, as seen in the comparisons of 2026-11-13 and 2026-11-14, so it was removed between those two commits. Its released successor at the same method and path, Items_BulkExportItemDefinitions, is published at that commit.

- Removed on: not stated by the recorded evidence
- Last published at: `platform/swagger.json` `paths["/workspaces/{workspaceId}/items/bulkExportDefinitions?beta=true"].post` in microsoft/fabric-rest-api-specs at commit `6bc50a0b` (2026-08-25), the commit the corpus was written from, and absent at commit `3f8600f9` (2026-11-10): https://github.com/microsoft/fabric-rest-api-specs/blob/6bc50a0b1502fce598bb0257fc077be07c7e2279/platform/swagger.json
- Replaced by: fabric/826 (`Items_BulkExportItemDefinitions`).

The spec copy, kept as the record of the operation, marked it as a Beta release for evaluation and development, called with `beta=true`. Microsoft now publishes its released successor, `Items_BulkExportItemDefinitions`, at the same method and path without the switch; the corpus added it as fabric/826 on 2026-11-14. No date of removal is recorded, so none is given. The replacement is recorded in `tools/upstream-refresh/passes/2026-11-14/decisions.json`.
