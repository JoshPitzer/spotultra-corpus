---
plane: PowerBI
spotultra_id: "264"
operation_id: Pipelines_UnassignWorkspace
capability: deployment-lifecycle/pipeline-stages/unassign-workspace
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/unassignWorkspace
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 264 — Pipelines_UnassignWorkspace

## Operation

POST `/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/unassignWorkspace` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation removes the workspace currently assigned to a specific stage of a deployment pipeline, identified by the stage's order (Development is 0, Test is 1, Production is 2), leaving that stage without a workspace. It's the reverse of assigning a workspace to a stage: after this call, the stage no longer has a workspace attached, and the workspace it used to hold is free to be assigned elsewhere.

The request takes no body — it identifies the deployment pipeline and the stage order in the URL and detaches whatever workspace is currently assigned to that stage. The operation fails if there's an active deployment operation on the pipeline at the time of the call.

## What it returns or changes

The call removes the workspace assignment from the named stage within the deployment pipeline. On success it returns `200 OK` with no response body — the removal can be confirmed afterward by getting the pipeline's stages, which will no longer show a workspace for that stage.

## Who can call it and at what scope

The required delegated scope is Pipeline.ReadWrite.All. The effect is scoped to the single named stage within the single named pipeline — it does not affect other stages or pipelines.

## Limitations

The operation fails if there's an active deployment operation on the pipeline.
