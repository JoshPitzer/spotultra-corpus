---
plane: Fabric
spotultra_id: "824"
operation_id: Items_GetDeploymentPlanDefinition
capability: deployment-lifecycle/deployment-plan/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 824 — Items_GetDeploymentPlanDefinition

## Use this when

- I want to see what a deployment plan contains.
- I want to keep a deployment plan's definition in source control.
- I want to edit a plan and need its current parts first.
- I want to copy a plan to another workspace.
