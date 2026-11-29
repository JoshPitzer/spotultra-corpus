---
plane: Fabric
spotultra_id: "30"
operation_id: DeploymentPipelines_GetDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

## 1. Checking which workspace feeds which stage

A pipeline administrator wants to confirm which workspace is assigned to the test stage of a deployment pipeline before promoting content into it. Retrieving the pipeline by ID shows the workspace assigned to each stage.

## 2. Reviewing a pipeline before editing it

Before changing a deployment pipeline's description, an administrator wants to see its current display name and description exactly as they stand. Getting the pipeline by ID surfaces the current values to edit from.

## 3. Confirming a pipeline's stage order

A team wants to verify that the stages of their deployment pipeline are ordered correctly (development before test before production) and that the production stage is marked public. Retrieving the pipeline by ID returns each stage's order and its public/private setting.
