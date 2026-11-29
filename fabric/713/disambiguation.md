---
plane: Fabric
spotultra_id: "713"
operation_id: Items_GetPlan
capability: plans/plans/get-plan
method: GET
path: /v1/workspaces/{workspaceId}/plans/{planId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 713 — Items_GetPlan

## Commonly confused with

### Fabric 712 — Items_ListPlans

This operation reads one plan by ID; sibling Fabric 712 lists every plan in a workspace.

Choose Fabric 712 when: you want every plan, not one specific one.
Choose this operation when: you already know which plan you want and have its ID.
