---
plane: Fabric
spotultra_id: "201"
operation_id: Items_DeleteDataPipeline
capability: data-factory/data-pipeline/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 201 — Items_DeleteDataPipeline

## Operation

DELETE `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes one specific, already-identified data pipeline from a workspace. It is a write operation that acts on a single item, addressed by its data pipeline ID within its workspace.

By default the pipeline is soft-deleted, if the item type supports that, meaning it may be recoverable. The caller can instead request a hard delete, which permanently removes the pipeline with no possibility of recovery.

## What it returns or changes

Tenant state changes: the identified data pipeline no longer exists in the workspace (soft-deleted or permanently removed, depending on the request). A successful call returns 200 OK with no response body.

The notable optional parameter is `hardDelete`: set to `true`, the pipeline is permanently deleted and cannot be recovered; left as `false` or omitted, the pipeline is soft-deleted if the item type supports it.

## Who can call it and at what scope

The effect is scoped to the single data pipeline identified in the request, within its workspace — not tenant-wide. The caller must have *write* permissions for that data pipeline, and the request must carry the delegated scope DataPipeline.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. Deleting a data pipeline that does not exist returns an `ItemNotFound` error. None stated beyond these.
