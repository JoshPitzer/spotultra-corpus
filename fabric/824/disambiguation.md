---
plane: Fabric
spotultra_id: "824"
operation_id: Items_GetDeploymentPlanDefinition
capability: deployment-lifecycle/deployment-plan/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 824 — Items_GetDeploymentPlanDefinition

## Commonly confused with

### Fabric 775 — Items_GetDeploymentPlan

fabric/775 returns item metadata only; this operation returns the plan's content.

Choose Fabric 775 when: you only need properties such as name or logical ID.

### Fabric 365 — Items_GetItemDefinition

fabric/365 is the generic get definition for any item type; this operation is the deployment plan specific route.

Choose Fabric 365 when: you are working with generic item IDs.
