---
plane: Fabric
spotultra_id: "711"
operation_id: Items_DeletePlan
capability: plans/plans/delete-plan
method: DELETE
path: /v1/workspaces/{workspaceId}/plans/{planId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 711 — Items_DeletePlan

## 1. Removing a decommissioned plan

An administrator removes a plan item that a newer plan has replaced, deleting it from the
workspace.
