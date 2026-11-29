---
plane: Fabric
spotultra_id: "774"
operation_id: Items_ListDeploymentPlans
capability: deployment-lifecycle/deployment-plan/list
method: GET
path: /v1/workspaces/{workspaceId}/deploymentPlans
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 774 — Items_ListDeploymentPlans

## 1. Referencing a plan in a pipeline deployment

An engineer lists plans with fabric/774, takes the plan's `id`, and passes it as the deployment plan in fabric/32 with `beta` set to true.

## 2. Referencing a plan in a Git update

A release script lists plans with fabric/774, takes the plan's `logicalId`, and uses it in fabric/317 with `beta` set to true.

## 3. Inventory

An admin lists plans with fabric/774 and reads each definition with fabric/824 to review them.
