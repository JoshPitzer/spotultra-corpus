---
plane: Fabric
spotultra_id: "203"
operation_id: Items_UpdateDataPipeline
capability: data-factory/data-pipeline/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 203 — Items_UpdateDataPipeline

## Operation

PATCH `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the properties of one specific, already-identified data pipeline — its display name and/or its description. It does not touch the pipeline's underlying definition (its activities); it only affects the item's metadata.

The caller supplies the fields to change in the request body; the pipeline's other properties are left as they were.

## What it returns or changes

Tenant state changes: the identified data pipeline's `displayName` and/or `description` are updated in place. On success, the response returns the updated `DataPipeline` object reflecting the new values.

Notable parameters in the request body: `displayName` (must follow the naming rules for the item type) and `description` (up to 256 characters). Both are optional — either can be supplied alone, or both together.

## Who can call it and at what scope

The effect is scoped to the single data pipeline identified in the request, within its workspace — not tenant-wide. The caller must have *read and write* permissions for that data pipeline, and the request must carry the delegated scope DataPipeline.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. Updating a data pipeline that does not exist returns an `ItemNotFound` error; a malformed update request returns an `InvalidRequest` error. None stated beyond these.
