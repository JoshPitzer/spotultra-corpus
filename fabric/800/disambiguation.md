---
plane: Fabric
spotultra_id: "800"
operation_id: Items_UpdateDeploymentPlan
capability: deployment-lifecycle/deployment-plan/update
method: PATCH
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 800 — Items_UpdateDeploymentPlan

## Commonly confused with

### Fabric 825 — Items_UpdateDeploymentPlanDefinition

fabric/825 replaces the plan's definition; this operation changes only name and description.

Choose Fabric 825 when: you need to change what the plan contains.

### Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

fabric/31 updates a deployment pipeline's properties, a separate object.

Choose Fabric 31 when: the object is a deployment pipeline.

### Fabric 351 — Items_UpdateItem

fabric/351 is the generic item update for any item type; this operation is the deployment plan specific route.

Choose Fabric 351 when: you are working with generic item IDs.
