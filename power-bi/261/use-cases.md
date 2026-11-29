---
plane: PowerBI
spotultra_id: "261"
operation_id: Pipelines_GetPipelineStages
capability: deployment-lifecycle/pipeline-stages/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/stages
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 261 — Pipelines_GetPipelineStages

## 1. Reviewing a pipeline's stage layout

A deployment pipeline administrator wants a quick overview of a pipeline before making any changes — how many stages it has and their order. Getting the pipeline stages gives a complete picture in one call.

## 2. Finding which stages still need a workspace

Someone setting up a new deployment pipeline wants to know which stages already have a workspace assigned and which are still empty. Getting the pipeline stages shows the `workspaceId` and `workspaceName` fields only for stages that have an assignment, making the gaps obvious.

## 3. Identifying the stage order before further work

Before assigning or unassigning a workspace for a particular stage, a caller needs to know that stage's order number. Getting the pipeline stages surfaces every stage's order alongside its workspace, so the right one can be identified for a follow-up call.
