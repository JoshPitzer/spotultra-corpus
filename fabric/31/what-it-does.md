---
plane: Fabric
spotultra_id: "31"
operation_id: DeploymentPipelines_UpdateDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/update
method: PATCH
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

## Operation

PATCH `/v1/deploymentPipelines/{deploymentPipelineId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the display name and/or description of one existing deployment pipeline, identified by its ID. It does not add, remove, or reorder the pipeline's stages — only the pipeline's own name and description can be changed through this call.

## What it returns or changes

It changes tenant state: the named deployment pipeline's `displayName` and/or `description` are updated to the supplied values. The request requires `deploymentPipelineId` in the path, and the request body must supply an updated `displayName` (up to 256 characters) and/or `description` (up to 1024 characters) — at least one of the two is required. On success it returns the updated pipeline: `id`, `displayName`, `description`, and its `stages`.

## Who can call it and at what scope

The effect is scoped to the single deployment pipeline named in the request, but making the change requires an *admin* role on that pipeline specifically, not merely general access to it. It requires the delegated scope Pipeline.ReadWrite.All. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, the API returns 429 Too Many Requests with a `Retry-After` header. No other preview/beta flag or plan restriction is stated.
