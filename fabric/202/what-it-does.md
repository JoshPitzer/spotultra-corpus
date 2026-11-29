---
plane: Fabric
spotultra_id: "202"
operation_id: Items_GetDataPipeline
capability: data-factory/data-pipeline/get
method: GET
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 202 — Items_GetDataPipeline

## Operation

GET `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the current properties of one specific, already-identified data pipeline. Given a workspace ID and a data pipeline ID, it returns that single pipeline's details without listing or affecting any other item.

It is a read-only operation: nothing about the pipeline or the workspace changes as a result of calling it.

## What it returns or changes

The response is a `DataPipeline` object containing the pipeline's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `sensitivityLabel`, `tags`, and `defaultIdentity`. No optional parameters are defined for this operation beyond the two required path identifiers.

## Who can call it and at what scope

Results are scoped to the single data pipeline identified in the request, within its workspace — not tenant-wide. The caller must have *read* permissions for that data pipeline, and the request must carry the delegated scope DataPipeline.Read.All, DataPipeline.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. Requesting a data pipeline that does not exist returns an `ItemNotFound` error. None stated beyond these.
