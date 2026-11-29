---
plane: Fabric
spotultra_id: "715"
operation_id: Items_CreatePlan
capability: plans/plans/create-plan
method: POST
path: /v1/workspaces/{workspaceId}/plans
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 715 — Items_CreatePlan

## Use this when

- You want to add a new plan item to a workspace.
- You will supply the plan's definition afterward via the update-definition operation, if needed.
