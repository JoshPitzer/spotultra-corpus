---
plane: Fabric
spotultra_id: "716"
operation_id: Items_GetPlanDefinition
capability: plans/plans/get-plan-definition
method: POST
path: /v1/workspaces/{workspaceId}/plans/{planId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 716 — Items_GetPlanDefinition

## Commonly confused with

### Fabric 713 — Items_GetPlan

This operation returns the plan's underlying definition content; sibling Fabric 713 returns only
its metadata properties.

Choose Fabric 713 when: you only need the plan's metadata, not its definition content.
Choose this operation when: you need the actual plan definition content.

### Fabric 717 — Items_UpdatePlanDefinition

This operation reads the current definition; sibling Fabric 717 replaces it with a new one.

Choose Fabric 717 when: you are changing the plan's content.
Choose this operation when: you want to read the plan's current definition.
