---
plane: Fabric
spotultra_id: "781"
operation_id: Monitoring_ListTablesMirroringStatus
capability: mirroring/mirrored-catalog/tables-mirroring-status
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/tablesMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 781 — Monitoring_ListTablesMirroringStatus

## 1. Finding the tables behind a data gap

Reports built on a mirrored catalog are missing recent data. The engineer calls `fabric/781` and pages through the results, collecting entries whose `status` is `Failed` and reading their `error` details.

## 2. Confirming new tables after a refresh

New tables were added to a namespace in the source catalog. The team triggers `fabric/828`, waits for it to finish, and then calls `fabric/781` to check that the new tables appear with a `lastUpdateDateTime`.

## 3. Combining item and table health

A monitoring job calls `fabric/780` for the catalog's overall status and `fabric/781` for the per-table breakdown, raising an alert when the catalog is `Failed` or any table has been `Stopped`.
