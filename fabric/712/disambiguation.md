---
plane: Fabric
spotultra_id: "712"
operation_id: Items_ListPlans
capability: plans/plans/list-plans
method: GET
path: /v1/workspaces/{workspaceId}/plans
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 712 — Items_ListPlans

## Commonly confused with

### Fabric 713 — Items_GetPlan

This operation lists every plan in a workspace; sibling Fabric 713 reads one specific plan by
ID.

Choose Fabric 713 when: you already know which plan you want.
Choose this operation when: you want every plan in the workspace.
