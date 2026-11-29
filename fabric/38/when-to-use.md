---
plane: Fabric
spotultra_id: "38"
operation_id: DeploymentPipelines_ListDeploymentPipelineStages
capability: deployment-lifecycle/pipeline-stages/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 38 — DeploymentPipelines_ListDeploymentPipelineStages

## Use this when

- You want to see every stage defined in a deployment pipeline, in order, in one call.
- You need to check which stages in a pipeline currently have a workspace assigned and which don't.
- You're building a view of a pipeline's development-to-production flow and need each stage's name, description, and order.
- You want to confirm whether a stage is marked public before deciding what to show downstream.
- You need the stage IDs for a pipeline so you can look up, update, or manage a specific stage afterward.
- You're auditing a pipeline's structure across all its stages rather than inspecting one stage at a time.
