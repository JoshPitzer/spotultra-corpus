---
plane: Fabric
spotultra_id: "739"
operation_id: Items_DeleteDeploymentPlan
capability: deployment-lifecycle/deployment-plan/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 739 — Items_DeleteDeploymentPlan

## Commonly confused with

### Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

fabric/29 deletes a deployment pipeline, which is a separate object with stages; this operation deletes a deployment plan item in a workspace.

Choose Fabric 29 when: you want to remove a deployment pipeline.

### Fabric 348 — Items_DeleteItem

fabric/348 is the generic item delete for any item type; this operation is the deployment plan specific route.

Choose Fabric 348 when: you are working with generic item IDs.

### Fabric 800 — Items_UpdateDeploymentPlan

fabric/800 renames or redescribes the plan and keeps it; this operation removes it.

Choose Fabric 800 when: the plan should stay with a new name or description.
