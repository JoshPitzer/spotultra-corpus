---
plane: Fabric
spotultra_id: "825"
operation_id: Items_UpdateDeploymentPlanDefinition
capability: deployment-lifecycle/deployment-plan/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 825 — Items_UpdateDeploymentPlanDefinition

## Use this when

- I want to change what a deployment plan contains.
- I want to deploy a plan definition from source control onto an existing plan.
- I want to update the plan and take its name from the `.platform` file.
- I created a plan without a definition and now want to add one.
