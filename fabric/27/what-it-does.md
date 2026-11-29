---
plane: Fabric
spotultra_id: "27"
operation_id: DeploymentPipelines_ListDeploymentPipelines
capability: deployment-lifecycle/deployment-pipelines/list
method: GET
path: /v1/deploymentPipelines
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

## Operation

GET `/v1/deploymentPipelines` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the deployment pipelines that the calling identity can access. A deployment pipeline is the Fabric mechanism for moving content — such as reports, semantic models, and other items — through a sequence of stages (for example development, test, and production) toward release.

The response is a single list; it does not accept a pipeline ID or any filter on pipeline identity, so it returns every pipeline the caller can access in one call, paged via a continuation token when the result set is large.

## What it returns or changes

Each entry in the returned collection carries the pipeline's `id` (a UUID), `displayName`, and `description`. It does not include the pipeline's stages in this list response. The only optional parameter is `continuationToken`, a query parameter that, when supplied, requests the next page of results following a prior response's `continuationUri`. It changes nothing — this is a read-only call.

## Who can call it and at what scope

Results are scoped to the caller: the operation returns only the deployment pipelines the calling identity can access, not every pipeline in the tenant. It requires the delegated scope Pipeline.Read.All or Pipeline.ReadWrite.All. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, the API returns 429 Too Many Requests with a `Retry-After` header stating how long to wait before retrying. No pagination page-size limit or preview/beta flag is stated.
