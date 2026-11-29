---
plane: Fabric
spotultra_id: "739"
operation_id: Items_DeleteDeploymentPlan
capability: deployment-lifecycle/deployment-plan/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 739 — Items_DeleteDeploymentPlan

## 1. Cleaning up a test plan

An engineer lists deployment plans with fabric/774, finds the test plan, and deletes it with fabric/739.

## 2. Permanent removal

A plan must not be recoverable, so the admin calls fabric/739 with `hardDelete` set to true.

## 3. Replacing a plan

A team saves the old plan's definition with fabric/824, creates a new plan with fabric/823, points future deployments with fabric/32 at the new plan, and deletes the old one with fabric/739.
