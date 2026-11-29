---
plane: Fabric
spotultra_id: "823"
operation_id: Items_CreateDeploymentPlan
capability: deployment-lifecycle/deployment-plan/create
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 823 — Items_CreateDeploymentPlan

## Use this when

- I want to create a deployment plan to use with pipeline or Git deployments.
- I have a deployment plan definition and want to create the item from it.
- I want to copy a deployment plan to another workspace.
- I want the new plan to carry a sensitivity label from the start.
