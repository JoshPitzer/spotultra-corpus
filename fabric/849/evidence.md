---
plane: Fabric
spotultra_id: "849"
operation_id: Items_UpdateWarehouseDefinition
capability: warehouse/warehouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 849 — Items_UpdateWarehouseDefinition

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse.json` — the operation located by `"x-spotultra-spotultra-id": "849"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/{warehouseId}/updateDefinition"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/warehouse/swagger.json

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, updates that left out a table, a view or a shared query succeeded, and what was left out stayed, rows included. This held for a SQL project and for a dacpac. Updates that left a column out of a table with rows failed with a data-loss error, and the table was unchanged.
