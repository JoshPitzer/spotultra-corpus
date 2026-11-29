---
plane: Fabric
spotultra_id: "780"
operation_id: Monitoring_GetMirroringStatus
capability: mirroring/mirrored-catalog/mirroring-status
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/mirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 780 — Monitoring_GetMirroringStatus

## 1. Daily health check of mirrored catalogs

A platform team lists the mirrored catalogs in a workspace with `fabric/447` and calls `fabric/780` for each one. Any item with `status` `Failed` is reported with its `error` message.

## 2. Narrowing a failure to specific tables

`fabric/780` shows a catalog as `Running`, yet users report missing data. The engineer calls `fabric/781` to see per-table status and finds two tables in the `Failed` state.

## 3. Verifying a metadata refresh

After triggering `fabric/828` to pick up new namespaces from the source, an engineer waits for the operation to finish and calls `fabric/780` to confirm the item is `Running` with a recent `lastSyncDateTime`.
