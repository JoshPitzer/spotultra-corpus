---
plane: Fabric
spotultra_id: "775"
operation_id: Items_GetDeploymentPlan
capability: deployment-lifecycle/deployment-plan/get
method: GET
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 775 — Items_GetDeploymentPlan

## Commonly confused with

### Fabric 824 — Items_GetDeploymentPlanDefinition

fabric/824 returns the plan's definition (its content); this operation returns only metadata.

Choose Fabric 824 when: you need what the plan contains.

### Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

fabric/30 reads a deployment pipeline, a separate object; this operation reads a deployment plan item.

Choose Fabric 30 when: you need a deployment pipeline.

### Fabric 774 — Items_ListDeploymentPlans

fabric/774 lists all plans in the workspace; this operation returns one by ID.

Choose Fabric 774 when: you do not know the plan's ID yet.
