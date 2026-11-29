---
plane: PowerBI
spotultra_id: "262"
operation_id: Pipelines_GetPipelineStageArtifacts
capability: deployment-lifecycle/pipeline-stages/list-items
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/artifacts
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 262 — Pipelines_GetPipelineStageArtifacts

## Use this when

- You want to see the dashboards, reports, dataflows, datamarts, or datasets currently in a stage's workspace.
- You need to check when each item in a stage was last deployed.
- You're confirming which items will be updated by an upstream deployment, or which downstream items an item in this stage will update.
- You want an inventory of what's actually deployed in a specific stage before promoting content further along the pipeline.
- You're troubleshooting a deployment and need to see the current state of items in a particular stage's workspace.
