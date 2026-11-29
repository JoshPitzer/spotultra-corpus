---
plane: Fabric
spotultra_id: "823"
operation_id: Items_CreateDeploymentPlan
capability: deployment-lifecycle/deployment-plan/create
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 823 — Items_CreateDeploymentPlan

## 1. Creating and using a plan

An engineer creates a plan with a definition with fabric/823 and then deploys a pipeline stage with fabric/32, setting `beta` to true and referencing the new plan's ID.

## 2. Copying a plan

A script reads a plan's definition with fabric/824 in one workspace and creates a plan from it in another workspace with fabric/823.

## 3. Following provisioning

fabric/823 returns 202; the script polls fabric/91 and then reads the new item with fabric/775.
