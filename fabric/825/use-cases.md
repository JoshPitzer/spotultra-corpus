---
plane: Fabric
spotultra_id: "825"
operation_id: Items_UpdateDeploymentPlanDefinition
capability: deployment-lifecycle/deployment-plan/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 825 — Items_UpdateDeploymentPlanDefinition

## 1. Round-trip edit

An engineer reads the definition with fabric/824, edits it, and sends all parts back with fabric/825.

## 2. Deploying from Git

A release script pushes the plan definition from the repository with fabric/825 and `updateMetadata` set to true.

## 3. Updating before a deployment

A team updates the plan with fabric/825 and then runs fabric/32 with `beta` set to true referencing the updated plan.
