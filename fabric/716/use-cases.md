---
plane: Fabric
spotultra_id: "716"
operation_id: Items_GetPlanDefinition
capability: plans/plans/get-plan-definition
method: POST
path: /v1/workspaces/{workspaceId}/plans/{planId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 716 — Items_GetPlanDefinition

## 1. Exporting a plan's definition for backup

Before making risky changes, an engineer retrieves the current plan definition so they have a
backup to restore from if needed.
