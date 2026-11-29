---
plane: Fabric
spotultra_id: "660"
operation_id: SQLPools_Update_Sql_Pools_Configuration_(beta)
capability: warehouse/sql-pools-configuration/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 660 — SQLPools_Update_Sql_Pools_Configuration_(beta)

## Spec source

`tools/sources/authoring/warehouse/actions/sql-pools-configuration.json` — the operation located by `"x-spotultra-spotultra-id": "660"` on the Fabric plane.

## Retirement

Microsoft no longer publishes the beta variant PATCH /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration?beta=true (SQLPools_Update_Sql_Pools_Configuration_(beta)). It was published in microsoft/fabric-rest-api-specs at commit 6bc50a0b of 2026-08-25, in warehouse/swagger.json, and is absent at commit 3f8600f9 of 2026-11-10, as seen in the comparisons of 2026-11-13 and 2026-11-14, so it was removed between those two commits. Its released successor at the same method and path, SQLPools_UpdateSQLPoolsConfiguration, is published at that commit.

- Removed on: not stated by the recorded evidence
- Last published at: `warehouse/swagger.json` `paths["/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration?beta=true"].patch` in microsoft/fabric-rest-api-specs at commit `6bc50a0b` (2026-08-25), the commit the corpus was written from, and absent at commit `3f8600f9` (2026-11-10): https://github.com/microsoft/fabric-rest-api-specs/blob/6bc50a0b1502fce598bb0257fc077be07c7e2279/warehouse/swagger.json
- Replaced by: fabric/808 (`SQLPools_UpdateSQLPoolsConfiguration`).

The spec copy, kept as the record of the operation, marked it as a Beta release for evaluation and development, called with `beta=true`. Microsoft now publishes its released successor, `SQLPools_UpdateSQLPoolsConfiguration`, at the same method and path without the switch; the corpus added it as fabric/808 on 2026-11-14. No date of removal is recorded, so none is given. The replacement is recorded in `tools/upstream-refresh/passes/2026-11-14/decisions.json`.
