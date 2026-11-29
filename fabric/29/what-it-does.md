---
plane: Fabric
spotultra_id: "29"
operation_id: DeploymentPipelines_DeleteDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/delete
method: DELETE
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

## Operation

DELETE `/v1/deploymentPipelines/{deploymentPipelineId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes one specific deployment pipeline, identified by its ID. Once deleted, the pipeline and its stage configuration are gone; the operation does not delete or otherwise affect the content or workspaces that had been assigned to the pipeline's stages.

## What it returns or changes

It changes tenant state by removing the deployment pipeline resource identified in the path. The path requires `deploymentPipelineId`, the UUID of the pipeline to delete. A successful call returns 200 OK with no response body. The operation will fail if there's an active deployment operation on the pipeline.

## Who can call it and at what scope

The effect is scoped to the single deployment pipeline named in the request, but reaching it requires an *admin* role on that pipeline specifically, not merely general access to it. It requires the delegated scope Pipeline.ReadWrite.All. Both user identities and service principal or managed identities are supported.

## Limitations

The operation fails if there's an active deployment operation on the pipeline at the time of the call. The service enforces a rate limit; when exceeded, the API returns 429 Too Many Requests with a `Retry-After` header. No other preview/beta flag or plan restriction is stated.
