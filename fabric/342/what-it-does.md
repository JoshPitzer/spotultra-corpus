---
plane: Fabric
spotultra_id: "342"
operation_id: Items_UpdateGraphQuerySetDefinition
capability: graph/graph-queryset/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 342 — Items_UpdateGraphQuerySetDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overwrites the full public definition of an existing graph queryset with a new definition supplied in the request — replacing the graph instance reference and the entire set of saved queries, rather than editing them individually. Updating a graph queryset's definition does not affect its sensitivity label, which is managed separately from the definition content.

## What it returns or changes

It changes tenant state: the target graph queryset's definition (its graph instance reference and its queries, including their GQL text, nodes, and edges) is replaced by the `definition` object supplied in the request body, which is required. The optional `updateMetadata` query parameter, when set to true and a `.platform` file is included among the definition parts, also updates the item's metadata using that file's contents. On success it either completes immediately (200) or is accepted and runs as a long-running operation (202), tracked via Location, x-ms-operation-id, and Retry-After headers.

## Who can call it and at what scope

This is a write: it replaces tenant state (the item's definition content) within the target workspace. Effects are scoped to that one workspace, not tenant-wide. The caller must have *read and write* permissions for the workspace. The required delegated scope is Item.ReadWrite.All. Both a user and a service principal or managed identity can call this operation.

## Limitations

This API supports long-running operations. If the service rate limit is exceeded, it returns a 429 response with a `Retry-After` header. Error codes include OperationNotSupportedForItem if the operation isn't supported for the requested item, and CorruptedPayload if the provided payload is corrupted. No plan restriction is stated.
