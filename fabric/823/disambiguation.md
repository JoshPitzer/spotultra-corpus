---
plane: Fabric
spotultra_id: "823"
operation_id: Items_CreateDeploymentPlan
capability: deployment-lifecycle/deployment-plan/create
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 823 — Items_CreateDeploymentPlan

## Commonly confused with

### Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

fabric/28 creates a deployment pipeline, a separate object with stages; this operation creates a deployment plan item.

Choose Fabric 28 when: you need a deployment pipeline.

### Fabric 825 — Items_UpdateDeploymentPlanDefinition

fabric/825 replaces the definition of an existing plan; this operation creates a new plan.

Choose Fabric 825 when: the plan already exists.

### Fabric 344 — Items_CreateItem

fabric/344 is the generic item create for any item type; this operation is the deployment plan specific route.

Choose Fabric 344 when: you are creating items of several types generically.
