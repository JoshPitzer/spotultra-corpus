---
plane: Fabric
spotultra_id: "672"
operation_id: RestorePoints_UpdateRestorePoint
capability: warehouse/restore-points/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 672 — RestorePoints_UpdateRestorePoint

## 1. Renaming a restore point after the fact

An engineer created a restore point quickly before a risky change, giving it a generic name. Afterward, they want to rename it to something clearer, like noting the specific release it precedes. This operation lets them update the display name without recreating the restore point or touching the warehouse.

## 2. Correcting a typo in a restore point's description

A team member notices that a restore point's description has a typo or is missing important context. They use this operation to fix the description so future readers understand exactly what state the restore point captures.

## 3. Labeling a restore point after a decision is made

A team took a restore point before an experiment but didn't know at creation time whether the experiment would succeed. Once the outcome is known, they update the restore point's name and description to record the decision, such as marking it as the "last known good" state. This operation applies that label after the fact.
