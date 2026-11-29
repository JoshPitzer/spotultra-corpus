---
plane: Fabric
spotultra_id: "41"
operation_id: DeploymentPipelines_AssignWorkspaceToStage
capability: deployment-lifecycle/pipeline-stages/assign-workspace
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 41 — DeploymentPipelines_AssignWorkspaceToStage

## Operation

POST `/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation attaches a specific Fabric workspace to a specific stage of a deployment pipeline, so that stage's content going forward is the content of that workspace. It's how a stage that currently has no workspace — or is being switched to a different one — gets connected to the workspace that will supply and receive deployments at that point in the pipeline.

The assignment will fail if the target stage is already assigned to a different workspace, if the target workspace is already assigned to any other deployment pipeline stage, or if there's an active deployment operation in progress on the pipeline. Only a workspace admin can assign that workspace to a stage.

## What it returns or changes

The call changes the named stage's workspace assignment within the deployment pipeline, linking it to the workspace ID supplied in the request body. On success it returns `200 OK` with no response body — the assignment can be confirmed afterward by getting or listing the stage.

## Who can call it and at what scope

The caller must hold an admin role on the deployment pipeline and an admin role on the workspace being assigned; the required delegated scopes are Pipeline.ReadWrite.All and Workspace.ReadWrite.All. The effect is scoped to the single named stage within the single named pipeline — it does not affect other stages or pipelines. Both user identities and service principal / managed identities are supported.

## Limitations

The target stage must not already be assigned to another workspace. The target workspace must not already be assigned to any other deployment pipeline stage. Only workspace admins can perform the assignment. The operation fails if there's an active deployment operation on the pipeline. A `429 Too Many Requests` response is possible, with a `Retry-After` header indicating how long to wait before retrying.
