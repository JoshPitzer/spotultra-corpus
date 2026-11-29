---
plane: Fabric
spotultra_id: "33"
operation_id: DeploymentPipelines_ListDeploymentPipelineOperations
capability: deployment-lifecycle/pipeline-operations/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/operations
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 33 — DeploymentPipelines_ListDeploymentPipelineOperations

## Operation

GET `/v1/deploymentPipelines/{deploymentPipelineId}/operations` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of the up-to-20 most recent deploy operations performed on a specified deployment pipeline. A deployment pipeline moves Fabric items — reports, semantic models, lakehouses, notebooks, and other item types — between stages such as development, test, and production, and each time content is deployed between stages, a deploy operation record is created.

Calling this operation returns those deploy operation records for the given pipeline, most recent first, up to 20 per page. Each record includes the operation's status (not started, running, succeeded, or failed), when it started and ended, which stage it deployed from and to, who performed it, and a summary of how many items were new, different, or unchanged relative to the target stage before deployment.

Because the response is capped at 20 operations per page, the response carries a continuation token and continuation URI when more history is available, and a caller can pass `continuationToken` as a query parameter to page through older deploy operations.

## What it returns or changes

The response is a `DeploymentPipelineOperations` object with a `value` array of `DeploymentPipelineOperation` records. Each record carries: the operation id, its type (currently only `Deploy`), its status, lastUpdatedTime, executionStartTime, executionEndTime, the sourceStageId and targetStageId of the deployment, the performedBy principal, a preDeploymentDiffInformation summary (counts of new, different, and unchanged items), and an optional note describing the deployment. When more results exist beyond the first page, the response also carries continuationToken and continuationUri.

The only optional parameter is `continuationToken`, used to retrieve the next page of results from a prior response.

## Who can call it and at what scope

Results are scoped to the specific deployment pipeline identified by `deploymentPipelineId` in the path — the caller sees only that pipeline's deploy operation history, not tenant-wide operation history. The caller must hold an admin role on the deployment pipeline itself. The required delegated scope is Pipeline.Read.All or Pipeline.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

The response returns at most 20 operations per page; older operations require paging with the `continuationToken` parameter. The service enforces a rate limit; a 429 Too Many Requests response includes a `Retry-After` header indicating how long to wait before retrying.
