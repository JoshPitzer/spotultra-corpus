---
plane: Fabric
spotultra_id: "800"
operation_id: Items_UpdateDeploymentPlan
capability: deployment-lifecycle/deployment-plan/update
method: PATCH
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 800 — Items_UpdateDeploymentPlan

## 1. Renaming

An admin renames a plan with fabric/800 to match the release it is used for and checks it with fabric/775.

## 2. Describing a plan

An engineer adds a description saying which pipeline uses the plan with fabric/800.

## 3. Rename versus content

A team needs a new name and new content; they rename with fabric/800 and replace the content with fabric/825.
