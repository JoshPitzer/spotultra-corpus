---
plane: Fabric
spotultra_id: "775"
operation_id: Items_GetDeploymentPlan
capability: deployment-lifecycle/deployment-plan/get
method: GET
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 775 — Items_GetDeploymentPlan

## 1. Checking before deployment

Before a pipeline deployment with fabric/32, a script reads the plan with fabric/775 to confirm it exists in the expected workspace.

## 2. Getting the logical ID

A release engineer reads the plan with fabric/775 to get its `logicalId` for use in fabric/317.

## 3. After creation

After fabric/823 finishes, a script reads the new plan with fabric/775 to record its ID.
