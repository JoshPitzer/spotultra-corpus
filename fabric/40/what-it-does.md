---
plane: Fabric
spotultra_id: "40"
operation_id: DeploymentPipelines_UpdateDeploymentPipelineStage
capability: deployment-lifecycle/pipeline-stages/update
method: PATCH
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 40 — DeploymentPipelines_UpdateDeploymentPipelineStage

## Operation

PATCH `/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of one existing stage within a Fabric deployment pipeline. It changes a stage's display name, its description, and/or whether the stage is marked public — it does not create a new stage, and it does not touch the stage's workspace assignment.

The request must supply a `displayName` for the stage (up to 256 characters); the `description` (up to 1024 characters) and the `isPublic` flag are optional and only change if included in the request.

## What it returns or changes

The call changes the named stage's `displayName`, `description`, and/or `isPublic` flag within the deployment pipeline. It returns the updated `DeploymentPipelineStage` object, showing the stage's `id`, `order`, `displayName`, `description`, `isPublic`, and, when applicable, its `workspaceId`/`workspaceName`.

## Who can call it and at what scope

The caller must hold an admin role on the deployment pipeline itself, and the required delegated scope is Pipeline.ReadWrite.All. The effect is scoped to the single named stage within the single named pipeline — it does not affect other stages or other pipelines. Both user identities and service principal / managed identities are supported.

## Limitations

None stated beyond the rate limit: a `429 Too Many Requests` response is possible, with a `Retry-After` header indicating how long to wait before retrying.
