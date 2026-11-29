---
plane: Fabric
spotultra_id: "28"
operation_id: DeploymentPipelines_CreateDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/create
method: POST
path: /v1/deploymentPipelines
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

## Operation

POST `/v1/deploymentPipelines` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new deployment pipeline in Fabric: a named sequence of stages (for example development, test, and production) that content moves through on its way to release. The caller supplies a display name and the stages that make up the pipeline, and Fabric creates the pipeline with those stages in place.

## What it returns or changes

It changes tenant state by creating a new deployment pipeline resource. The request body requires a `displayName` (up to 256 characters) and a `stages` array (each stage needs a `displayName`, and may include a `description` and an `isPublic` flag); an overall `description` (up to 1024 characters) is optional. On success it returns the newly created pipeline's `id`, `displayName`, `description`, and its `stages` — now populated with generated stage IDs and their `order`.

## Who can call it and at what scope

The created pipeline belongs to the tenant, but this call itself acts only on behalf of the caller creating it — it does not affect any pipeline other than the one being created. It requires the delegated scope Pipeline.ReadWrite.All. Both user identities and service principal or managed identities are supported, but a service principal must additionally have permission granted by a Fabric administrator before it can create workspaces, connections, or deployment pipelines.

## Limitations

The service enforces a rate limit; when exceeded, the API returns 429 Too Many Requests with a `Retry-After` header. Service principals require Fabric administrator-granted permission to use this operation; no other preview/beta flag or plan restriction is stated.
