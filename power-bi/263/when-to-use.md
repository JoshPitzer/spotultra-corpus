---
plane: PowerBI
spotultra_id: "263"
operation_id: Pipelines_AssignWorkspace
capability: deployment-lifecycle/pipeline-stages/assign-workspace
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/assignWorkspace
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 263 — Pipelines_AssignWorkspace

## Use this when

- You're setting up a new deployment pipeline and need to connect a workspace to one of its empty stages.
- You want to attach the development, test, or production workspace to the matching pipeline stage.
- A stage in your pipeline currently has no workspace, and you're ready to give it one.
- You're reorganizing which workspace serves a particular stage and need to attach a new one after removing the old assignment.
- You want a stage's content and deployments going forward to flow through a specific workspace.
