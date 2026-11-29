---
plane: Fabric
spotultra_id: "714"
operation_id: Items_UpdatePlan
capability: plans/plans/update-plan
method: PATCH
path: /v1/workspaces/{workspaceId}/plans/{planId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 714 — Items_UpdatePlan

## Commonly confused with

### Fabric 713 — Items_GetPlan

This operation changes a plan's metadata; sibling Fabric 713 only reads it.

Choose Fabric 713 when: you just want to see the current values.
Choose this operation when: you are changing the plan's display name or description.
