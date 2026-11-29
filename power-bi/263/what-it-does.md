---
plane: PowerBI
spotultra_id: "263"
operation_id: Pipelines_AssignWorkspace
capability: deployment-lifecycle/pipeline-stages/assign-workspace
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/assignWorkspace
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 263 — Pipelines_AssignWorkspace

## Operation

POST `/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/assignWorkspace` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation attaches a specific Power BI workspace to a specific stage of a deployment pipeline, identified by the stage's order (Development is 0, Test is 1, Production is 2), so that stage's content going forward is the content of that workspace. It's how a stage that currently has no workspace gets connected to the workspace that will supply and receive deployments at that point in the pipeline.

The assignment will fail if the target stage is already assigned to a workspace, if the target workspace is already assigned to any other deployment pipeline, or if there's an active deployment operation in progress. The caller must be an admin of the workspace being assigned.

## What it returns or changes

The call changes the named stage's workspace assignment within the deployment pipeline, linking it to the workspace ID supplied in the request body. On success it returns `200 OK` with no response body — the assignment can be confirmed afterward by getting the pipeline's stages.

## Who can call it and at what scope

The required delegated scopes are Pipeline.ReadWrite.All and Workspace.ReadWrite.All, and the caller must be an admin of the workspace being assigned. The effect is scoped to the single named stage within the single named pipeline — it does not affect other stages or pipelines.

## Limitations

The target stage must not already be assigned to a workspace. The caller must be an admin of the specified workspace. The specified workspace must not already be assigned to any other deployment pipeline. The operation fails if there's an active deployment operation.
