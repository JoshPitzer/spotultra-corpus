---
plane: Fabric
spotultra_id: "825"
operation_id: Items_UpdateDeploymentPlanDefinition
capability: deployment-lifecycle/deployment-plan/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 825 — Items_UpdateDeploymentPlanDefinition

## Commonly confused with

### Fabric 800 — Items_UpdateDeploymentPlan

fabric/800 changes only the plan's name and description; this operation replaces its content.

Choose Fabric 800 when: you only need to rename or redescribe.

### Fabric 823 — Items_CreateDeploymentPlan

fabric/823 creates a new plan; this operation changes the definition of one that exists.

Choose Fabric 823 when: the plan does not exist yet.

### Fabric 383 — Items_UpdateItemDefinition

fabric/383 is the generic update definition for any item type; this operation is the deployment plan specific route.

Choose Fabric 383 when: you are working with generic item IDs.
