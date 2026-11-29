---
plane: Fabric
spotultra_id: "711"
operation_id: Items_DeletePlan
capability: plans/plans/delete-plan
method: DELETE
path: /v1/workspaces/{workspaceId}/plans/{planId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 711 — Items_DeletePlan

## Commonly confused with

### Fabric 713 — Items_GetPlan

This operation removes a plan; sibling Fabric 713 only reads one.

Choose Fabric 713 when: you just want to look at the plan, not remove it.
Choose this operation when: you have decided to remove the plan permanently.

### Fabric 715 — Items_CreatePlan

This operation removes an existing plan; sibling Fabric 715 creates a new one.

Choose Fabric 715 when: you want a new plan, not to remove an existing one.
Choose this operation when: you want an existing plan gone.
