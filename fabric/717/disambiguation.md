---
plane: Fabric
spotultra_id: "717"
operation_id: Items_UpdatePlanDefinition
capability: plans/plans/update-plan-definition
method: POST
path: /v1/workspaces/{workspaceId}/plans/{planId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 717 — Items_UpdatePlanDefinition

## Commonly confused with

### Fabric 716 — Items_GetPlanDefinition

This operation replaces the plan's definition with new content; sibling Fabric 716 only reads
the current definition.

Choose Fabric 716 when: you only want to read the current definition.
Choose this operation when: you are replacing the plan's content.
