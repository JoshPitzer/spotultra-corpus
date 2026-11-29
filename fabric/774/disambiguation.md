---
plane: Fabric
spotultra_id: "774"
operation_id: Items_ListDeploymentPlans
capability: deployment-lifecycle/deployment-plan/list
method: GET
path: /v1/workspaces/{workspaceId}/deploymentPlans
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 774 — Items_ListDeploymentPlans

## Commonly confused with

### Fabric 775 — Items_GetDeploymentPlan

fabric/775 returns one deployment plan by ID; this operation lists all of them in the workspace.

Choose Fabric 775 when: you already know the plan's ID.

### Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

fabric/27 lists deployment pipelines, a separate object; this operation lists deployment plan items.

Choose Fabric 27 when: you are looking for deployment pipelines.

### Fabric 343 — Items_ListItems

fabric/343 lists items of every type in the workspace; this operation returns only deployment plans.

Choose Fabric 343 when: you need items of several types.
