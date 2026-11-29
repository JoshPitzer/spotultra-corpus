---
plane: Fabric
spotultra_id: "30"
operation_id: DeploymentPipelines_GetDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

## Operation

GET `/v1/deploymentPipelines/{deploymentPipelineId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full metadata for one specific deployment pipeline, identified by its ID, including the pipeline's stages and, where applicable, which workspace is assigned to each stage. It is the detail view for a deployment pipeline whose ID is already known.

## What it returns or changes

It changes nothing — this is a read-only call. It requires `deploymentPipelineId` in the path. The response returns `id`, `displayName`, `description`, and `stages`; each stage carries its own `id`, `order`, `displayName`, `description`, and `isPublic` flag, along with `workspaceId` and `workspaceName` when a workspace has been assigned to that stage (`workspaceName` only appears if the caller also has access to that workspace).

## Who can call it and at what scope

Access to the pipeline's details is scoped to that one pipeline and requires an *admin* role on that pipeline, not merely general read access. It requires the delegated scope Pipeline.Read.All or Pipeline.ReadWrite.All. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, the API returns 429 Too Many Requests with a `Retry-After` header. No pagination applies since this returns a single pipeline. No preview/beta flag or plan restriction is stated.
