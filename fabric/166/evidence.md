---
plane: Fabric
spotultra_id: "166"
operation_id: Discovery_List_Tables_(beta)
capability: mirroring/discovery/list-tables
method: GET
path: /v1/workspaces/{workspaceId}/catalogmirroring/tables?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 166 — Discovery_List_Tables_(beta)

## Spec source

`tools/sources/authoring/mirroring/actions/discovery.json` — the operation located by `"x-spotultra-spotultra-id": "166"` on the Fabric plane.

## Retirement

Microsoft no longer publishes the beta variant GET /v1/workspaces/{workspaceId}/catalogmirroring/tables?beta=true (Discovery_List_Tables_(beta)). It was published in microsoft/fabric-rest-api-specs at commit 6bc50a0b of 2026-08-25, in mirroredCatalog/swagger.json, and is absent at commit 3f8600f9 of 2026-11-10, as seen in the comparisons of 2026-11-13 and 2026-11-14, so it was removed between those two commits. Its released successor at the same method and path, Discovery_ListTables, is published at that commit.

- Removed on: not stated by the recorded evidence
- Last published at: `mirroredCatalog/swagger.json` `paths["/workspaces/{workspaceId}/catalogmirroring/tables?beta=true"].get` in microsoft/fabric-rest-api-specs at commit `6bc50a0b` (2026-08-25), the commit the corpus was written from, and absent at commit `3f8600f9` (2026-11-10): https://github.com/microsoft/fabric-rest-api-specs/blob/6bc50a0b1502fce598bb0257fc077be07c7e2279/mirroredCatalog/swagger.json
- Replaced by: fabric/760 (`Discovery_ListTables`).

The spec copy, kept as the record of the operation, marked it as a Beta release for evaluation and development, called with `beta=true`. Microsoft now publishes its released successor, `Discovery_ListTables`, at the same method and path without the switch; the corpus added it as fabric/760 on 2026-11-14. No date of removal is recorded, so none is given. The replacement is recorded in `tools/upstream-refresh/passes/2026-11-14/decisions.json`.
