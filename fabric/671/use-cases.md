---
plane: Fabric
spotultra_id: "671"
operation_id: RestorePoints_GetRestorePoint
capability: warehouse/restore-points/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 671 — RestorePoints_GetRestorePoint

## 1. Confirming a restore point before relying on it

An engineer created a restore point earlier and noted its ID. Before starting a risky operation, they want to double-check that the restore point still exists and carries the name and description they expect. This operation retrieves exactly that one restore point's current properties without pulling the full list.

## 2. Auditing who created a restore point

A team lead is reviewing a recent incident and wants to know exactly when a specific restore point was created and by which identity. This operation returns the creation timestamp and the initiating principal for that single restore point, answering the question directly.

## 3. Showing restore point details in a tool

A developer building an internal dashboard wants to show a user the details of one restore point they selected from a list elsewhere in the UI. This operation fetches that single restore point's display name, description, and creation details for the detail view.
