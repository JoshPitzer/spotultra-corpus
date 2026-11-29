---
plane: Fabric
spotultra_id: "38"
operation_id: DeploymentPipelines_ListDeploymentPipelineStages
capability: deployment-lifecycle/pipeline-stages/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 38 — DeploymentPipelines_ListDeploymentPipelineStages

## Operation

GET `/v1/deploymentPipelines/{deploymentPipelineId}/stages` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full set of stages that make up a Fabric deployment pipeline. A deployment pipeline is built from an ordered sequence of stages — typically development, test, and production — and this call retrieves all of them for one pipeline in a single request, identified by the pipeline's ID.

Each stage returned describes its position in the pipeline, its display name and description, whether it is public, and — when a workspace has been assigned to that stage — the workspace's ID and, if the caller has access to it, its name. Because a stage without an assigned workspace simply omits the workspace fields, this call also shows which stages in the pipeline still need a workspace assignment.

The results can span multiple pages: the response includes a continuation token and URI when more stages remain to be fetched, so a caller retrieving a very large pipeline definition can page through the full set.

## What it returns or changes

The response is a collection of deployment pipeline stage objects, each with: `id` (the stage ID), `order` (the stage's position, starting from zero), `displayName`, `description`, `isPublic`, and, when applicable, `workspaceId` and `workspaceName`. An optional `continuationToken` query parameter lets the caller request the next page of results using the token returned by a previous call.

## Who can call it and at what scope

The caller must hold an admin role on the deployment pipeline itself, and the required delegated scope is Pipeline.Read.All or Pipeline.ReadWrite.All. The call is scoped to the single deployment pipeline named in the request — it returns that pipeline's stages, not stages across the tenant. Both user identities and service principal / managed identities are supported.

## Limitations

None stated beyond the rate limit: a `429 Too Many Requests` response is possible, with a `Retry-After` header indicating how long to wait before retrying.
