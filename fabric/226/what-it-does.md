---
plane: Fabric
spotultra_id: "226"
operation_id: Items_UpdateDataflowDefinition
capability: dataflows/dataflow-definition/update
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 226 — Items_UpdateDataflowDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the definition of a specified Dataflow with new content supplied in the request body — replacing its query metadata, mashup (Power Query) document, and any mapping data flow transform files. It is a full override of the definition, not a partial edit: the caller supplies the complete set of definition parts that will replace what is currently stored. Updating the definition does not affect the Dataflow's sensitivity label. Because applying an updated definition can take time, this operation supports long-running operations, completing either synchronously with a 200 response or asynchronously via a 202 Accepted that must be tracked to completion.

## What it returns or changes

This is a write: calling it replaces the target Dataflow's definition — its parts array of `path`/`payload`/`payloadType` entries (for example `queryMetadata.json`, `mashup.pq`, mapping data flow files, and `.platform`) — with the definition supplied in the request body. The optional `updateMetadata` query parameter, when set to true and a `.platform` file is included in the definition, also updates the item's metadata (such as its display name) from that `.platform` file's content. A 200 response confirms the update completed; a 202 response means the update is still in progress and must be tracked via the returned `Location` and `x-ms-operation-id`.

## Who can call it and at what scope

Effects are scoped to the single Dataflow identified in the request, not tenant-wide. The caller must have read and write permissions on that specific dataflow, and must hold the `Dataflow.ReadWrite.All` or `Item.ReadWrite.All` delegated scope. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. The common error `OperationNotSupportedForItem` can be returned if the operation is not supported for the requested item, and `CorruptedPayload` if the supplied definition payload is corrupted. No pagination or preview/beta flag is stated.
