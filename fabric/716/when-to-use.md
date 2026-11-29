---
plane: Fabric
spotultra_id: "716"
operation_id: Items_GetPlanDefinition
capability: plans/plans/get-plan-definition
method: POST
path: /v1/workspaces/{workspaceId}/plans/{planId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---
# Fabric 716 — Items_GetPlanDefinition

## Use this when

- You need the actual definition content behind a plan, not just its display metadata.
- You are backing up, migrating, or inspecting a plan's definition.
