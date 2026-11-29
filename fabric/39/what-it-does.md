---
plane: Fabric
spotultra_id: "39"
operation_id: DeploymentPipelines_GetDeploymentPipelineStage
capability: deployment-lifecycle/pipeline-stages/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 39 — DeploymentPipelines_GetDeploymentPipelineStage

## Operation

GET `/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the metadata for one specific stage within a Fabric deployment pipeline, identified by both the pipeline's ID and the stage's own ID. Rather than returning every stage in the pipeline, it returns the details for the single stage requested.

The returned metadata covers the stage's position in the pipeline, its display name and description, whether it's marked public, and — if a workspace has been assigned to it — that workspace's ID and, when the caller has access, its name.

## What it returns or changes

The response is a single `DeploymentPipelineStage` object: `id`, `order`, `displayName`, `description`, `isPublic`, and, when applicable, `workspaceId` and `workspaceName`.

## Who can call it and at what scope

The caller must hold an admin role on the deployment pipeline itself, and the required delegated scope is Pipeline.Read.All or Pipeline.ReadWrite.All. The call is scoped to the single named stage within the single named pipeline — it is not a tenant-wide lookup. Both user identities and service principal / managed identities are supported.

## Limitations

None stated beyond the rate limit: a `429 Too Many Requests` response is possible, with a `Retry-After` header indicating how long to wait before retrying.
