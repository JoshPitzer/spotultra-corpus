---
plane: PowerBI
spotultra_id: "264"
operation_id: Pipelines_UnassignWorkspace
capability: deployment-lifecycle/pipeline-stages/unassign-workspace
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/unassignWorkspace
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 264 — Pipelines_UnassignWorkspace

## Use this when

- You want to detach a workspace from a deployment pipeline stage without assigning a replacement yet.
- You're decommissioning a workspace and need to remove it from the pipeline stage it's currently attached to.
- You need to free up a workspace so it can be assigned to a different deployment pipeline stage.
- You're resetting a stage back to having no workspace before reconfiguring the pipeline.
- A workspace was mistakenly assigned to the wrong stage and you need to remove that assignment.
