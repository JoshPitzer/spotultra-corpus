---
plane: Fabric
spotultra_id: "213"
operation_id: Items_UpdateDataPipelineDefinition
capability: data-factory/data-pipeline/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 213 — Items_UpdateDataPipelineDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full public definition of one specific, already-identified data pipeline — replacing its underlying activities and content with new content supplied by the caller. It does not change the pipeline's display name, description, or sensitivity label; updating the definition explicitly does not affect the pipeline's sensitivity label.

Because applying a new definition can take time, this API supports long-running operations: the immediate response may indicate the update is still in progress, with a status to poll until it completes.

## What it returns or changes

Tenant state changes: the identified data pipeline's definition is replaced with the supplied content. A 200 response means the update completed; a 202 response means the update is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking completion.

The request body requires a `definition` object made of one or more `parts`, each with a `path`, a base64-encoded `payload`, and a `payloadType`. The notable optional parameter is `updateMetadata`: when set to true and a `.platform` file is included among the supplied parts, the item's metadata is updated using the metadata in that `.platform` file.

## Who can call it and at what scope

The effect is scoped to the single data pipeline identified in the request, within its workspace — not tenant-wide. The caller must have *read and write* permissions for that data pipeline, and the request must carry the delegated scope DataPipeline.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. Attempting this on an item type or pipeline that doesn't support it returns an `OperationNotSupportedForItem` error; a malformed definition payload returns a `CorruptedPayload` error. The sensitivity label is never affected by this operation. A refused update can still overwrite the pipeline: this happened when the content named a connection, copy job or semantic model that does not exist. After a refusal, read the definition back with fabric/204.
