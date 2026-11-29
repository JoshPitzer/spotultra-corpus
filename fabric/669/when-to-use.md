---
plane: Fabric
spotultra_id: "669"
operation_id: RestorePoints_CreateRestorePoint
capability: warehouse/restore-points/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 669 — RestorePoints_CreateRestorePoint

## Use this when

- You want to take a snapshot of a warehouse right now, before making a risky or large change to its data.
- You need a named, labeled checkpoint of a warehouse's current state so you (or a teammate) can identify it later among other restore points.
- You're about to run a bulk load, transformation, or schema change and want a fallback point to revert to if something goes wrong.
- You want to establish a manual recovery point in addition to whatever restore points the system creates automatically.
- You're building a change-management or maintenance-window process that captures a warehouse's state before each deployment.
