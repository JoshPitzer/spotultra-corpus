---
plane: Fabric
spotultra_id: "739"
operation_id: Items_DeleteDeploymentPlan
capability: deployment-lifecycle/deployment-plan/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 739 — Items_DeleteDeploymentPlan

## Use this when

- I no longer need a deployment plan and want to remove it.
- I want to permanently delete a deployment plan with no recovery.
- I created a test deployment plan and want to clean it up.
- I am replacing a deployment plan with a new one.
