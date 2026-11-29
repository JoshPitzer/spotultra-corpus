---
plane: Fabric
spotultra_id: "775"
operation_id: Items_GetDeploymentPlan
capability: deployment-lifecycle/deployment-plan/get
method: GET
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 775 — Items_GetDeploymentPlan

## Use this when

- I have a deployment plan's ID and want its name, folder and logical ID.
- I want to confirm a deployment plan exists before referencing it in a deployment.
- I want to check a deployment plan's sensitivity label.
- I want to verify a rename.
