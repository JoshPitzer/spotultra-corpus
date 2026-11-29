---
plane: Fabric
spotultra_id: "715"
operation_id: Items_CreatePlan
capability: plans/plans/create-plan
method: POST
path: /v1/workspaces/{workspaceId}/plans
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 715 — Items_CreatePlan

## Commonly confused with

### Fabric 711 — Items_DeletePlan

This operation adds a new plan; sibling Fabric 711 removes an existing one.

Choose Fabric 711 when: you want to remove a plan, not add one.
Choose this operation when: you want a brand-new plan in the workspace.

### Fabric 717 — Items_UpdatePlanDefinition

This operation creates a new plan item; sibling Fabric 717 replaces the definition of an
already-existing plan.

Choose Fabric 717 when: the plan already exists and you are replacing its content.
Choose this operation when: the plan does not exist yet.
