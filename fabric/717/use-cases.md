---
plane: Fabric
spotultra_id: "717"
operation_id: Items_UpdatePlanDefinition
capability: plans/plans/update-plan-definition
method: POST
path: /v1/workspaces/{workspaceId}/plans/{planId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 717 — Items_UpdatePlanDefinition

## 1. Publishing a revised plan

After editing a plan's content, an engineer pushes the new definition to the existing workspace
item, overriding what was there before.
