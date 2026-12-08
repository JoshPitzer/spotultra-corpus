---
plane: Fabric
spotultra_id: "705"
operation_id: Items_ListDatamarts
capability: datamarts/datamarts/list-datamarts
method: GET
path: /v1/workspaces/{workspaceId}/datamarts
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 705 — Items_ListDatamarts

## Spec source

`tools/sources/authoring/datamarts/actions/datamarts.json` — the operation located by `"x-spotultra-spotultra-id": "705"` on the Fabric plane.

## Retirement

Microsoft retired Power BI datamarts in favour of Fabric warehouses. Its page on upgrading a datamart to a warehouse (https://learn.microsoft.com/fabric/data-warehouse/datamart-upgrade-to-warehouse, read on 2026-12-07) says that since 2025-06-01 creating a datamart creates a Fabric Warehouse instead, and that since 2025-11-01 datamarts are no longer supported and cannot be reached from workspaces. The list of a workspace's datamarts therefore returns nothing a person can use; their data is moved to warehouses, which the warehouses list returns. The operation was still in microsoft/fabric-rest-api-specs, datamart/swagger.json, at commit 3f8600f9 of 2026-11-10.

- Removed on: not stated by the recorded evidence
- Last published at: `datamart/swagger.json` `paths["/workspaces/{workspaceId}/datamarts"].get` in microsoft/fabric-rest-api-specs at commit `3f8600f9` (2026-11-10), the commit the corpus was last brought to, where Microsoft still publishes it: https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/datamart/swagger.json
- Replaced by: fabric/657 (`Items_ListWarehouses`).
