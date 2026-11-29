---
plane: PowerBI
spotultra_id: "256"
operation_id: Pipelines_UpdatePipeline
capability: deployment-lifecycle/deployment-pipelines/update
method: PATCH
path: /v1.0/myorg/pipelines/{pipelineId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 256 — Pipelines_UpdatePipeline

## Operation

PATCH `/v1.0/myorg/pipelines/{pipelineId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation changes the display name and/or description of one existing deployment pipeline, identified by its ID, using the Power BI REST API surface. It does not change the pipeline's stages — only the pipeline's own name and description can be changed through this call.

## What it returns or changes

It changes tenant state: the named deployment pipeline's `displayName` and/or `description` are updated to the supplied values. The request requires `pipelineId` in the path, and the request body must supply an updated `displayName` (up to 256 characters) and/or `description` (up to 1024 characters) — at least one of the two is required. On success it returns the updated pipeline: `id`, `displayName`, `description`.

## Who can call it and at what scope

The effect is scoped to the single deployment pipeline named in the request. It requires the scope Pipeline.ReadWrite.All.

## Limitations

None stated.
