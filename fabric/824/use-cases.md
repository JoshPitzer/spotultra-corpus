---
plane: Fabric
spotultra_id: "824"
operation_id: Items_GetDeploymentPlanDefinition
capability: deployment-lifecycle/deployment-plan/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 824 — Items_GetDeploymentPlanDefinition

## 1. Edit and write back

An engineer gets the definition with fabric/824, changes one part, and writes the full definition back with fabric/825.

## 2. Copying to another workspace

A script reads the definition with fabric/824 and creates a plan from it elsewhere with fabric/823.

## 3. Review before a release

Before a deployment with fabric/32, a reviewer reads the plan's definition with fabric/824.
