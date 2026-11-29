---
plane: Fabric
spotultra_id: "241"
operation_id: Items_GetDigitalTwinBuilderDefinition
capability: ontologies/digital-twin-builder/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 241 — Items_GetDigitalTwinBuilderDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the public definition of one specific Digital Twin Builder item: the underlying content of its ontology/graph model, expressed as a set of definition parts, rather than just the item's basic display name and description. Although it is a read of the item's content, it is issued as an HTTP POST because it supports the long-running-operation (LRO) pattern — retrieval can complete immediately or run asynchronously depending on the size of the definition.

It takes only the `workspaceId` and `digitaltwinbuilderId` path parameters and an optional `format` query parameter to select the definition format; no request body is required to call it. The sensitivity label applied to the item is not included as part of the returned definition, and the operation is blocked outright for an item that carries an encrypted sensitivity label.

## What it returns or changes

On synchronous completion, the response is `200 OK` with a `DigitalTwinBuilderDefinitionResponse` containing a `definition` object: a `format` string and a `parts` array, where each part has a `path`, a base64-encoded `payload`, and a `payloadType`. When retrieval is asynchronous, a `202 Accepted` response is returned instead, with `Location` and `x-ms-operation-id` headers for tracking the operation and a `Retry-After` header. This is a read of content: it does not change any tenant state.

## Who can call it and at what scope

The read is scoped to the single named item, not to the workspace or tenant. The caller must have *read and write* permissions for that digital twin builder. The required delegated scope is Item.ReadWrite.All. Only the user identity is supported; service principals and managed identities are not.

## Limitations

This API is blocked for an item with an encrypted sensitivity label. Digital Twin Builder is a Preview item type. A `429` response includes a `Retry-After` header. The common error code `OperationNotSupportedForItem` can be returned. No request body is required — only path and optional `format` query parameters. Service principal and managed identity callers are not supported.
