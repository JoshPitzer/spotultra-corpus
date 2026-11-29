---
plane: PowerBI
spotultra_id: "254"
operation_id: Pipelines_DeletePipeline
capability: deployment-lifecycle/deployment-pipelines/delete
method: DELETE
path: /v1.0/myorg/pipelines/{pipelineId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 254 — Pipelines_DeletePipeline

## Operation

DELETE `/v1.0/myorg/pipelines/{pipelineId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation permanently deletes one specific deployment pipeline, identified by its ID, using the Power BI REST API surface. Once deleted, the pipeline and its configuration are gone.

## What it returns or changes

It changes tenant state by removing the deployment pipeline resource identified in the path. The path requires `pipelineId`, the UUID of the pipeline to delete. A successful call returns 200 OK. The operation fails if there's an active deployment operation on the pipeline.

## Who can call it and at what scope

The effect is scoped to the single deployment pipeline named in the request. It requires the scope Pipeline.ReadWrite.All.

## Limitations

The operation fails if there's an active deployment operation on the pipeline at the time of the call. No other preview/beta flag or plan restriction is stated.
