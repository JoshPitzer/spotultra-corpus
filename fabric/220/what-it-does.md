---
plane: Fabric
spotultra_id: "220"
operation_id: Items_GetDataflowDefinition
capability: dataflows/dataflow-definition/get
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 220 — Items_GetDataflowDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/dataflows/{dataflowId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the public definition of a specified Dataflow — the underlying query metadata, mashup (Power Query) document, and any mapping data flow transform files that make up the dataflow's logic. Given a workspace ID and a Dataflow ID, it returns the definition as a set of named parts, each Base64-encoded. It does not return the dataflow's item metadata (name, description, owner) or its refresh history; it returns only the definition content itself.

The definition's sensitivity label is explicitly excluded from the response: retrieving the definition does not surface or change the label. Because building the definition can take time, this operation supports long-running operations — a call may complete synchronously with a 200 response, or return a 202 Accepted while the retrieval continues in the background, to be tracked and polled to completion.

## What it returns or changes

On success, the response is a `DataflowDefinitionResponse` wrapping a `definition` object. That object carries an optional `format` string and a `parts` array; each part has a `path` (for example `queryMetadata.json`, `mashup.pq`, a mapping data flow `.mdf` file, or `.platform`), a Base64-encoded `payload`, and a `payloadType` of `InlineBase64`. The optional `format` query parameter controls the format in which the definition is returned. This is a read of definition content — no tenant state changes as a result of calling it, even though the method is POST.

## Who can call it and at what scope

Results are scoped to the single Dataflow identified in the request, not tenant-wide. The caller must have read and write permissions on that specific dataflow, and must hold the `Dataflow.ReadWrite.All` or `Item.ReadWrite.All` delegated scope. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. The common error code `OperationNotSupportedForItem` can be returned if the operation is not supported for the requested item. No pagination or preview/beta flag is stated.
