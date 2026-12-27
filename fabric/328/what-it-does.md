---
plane: Fabric
spotultra_id: "328"
operation_id: Items_UpdateGraphModelDefinition
capability: graph/graph-model/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 328 — Items_UpdateGraphModelDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full definition of a specific graph model — replacing its node types, edge types, data sources, and styling configuration with a new definition supplied in the request. It is the write counterpart to retrieving a graph model's definition, and is the way a graph model's structure is changed after creation, as distinct from changing the item's display name or description. Because updating a definition can take time, this operation is a long-running operation: the response may complete immediately or return an in-progress status the caller tracks to completion.

## What it returns or changes

The request body carries the new `definition` — a `GraphModelPublicDefinition` object with a `format` and a `parts` array of base64-encoded definition parts, replacing the graph model's existing structure. An update that changes the data mapping starts a refresh by itself. An optional `updateMetadata` parameter, when set to true and a `.platform` file is included among the definition parts, also updates the item's metadata from that file. Updating the definition does not affect the graph model's sensitivity label. On success, the response is either an immediate 200 OK or a 202 Accepted with a `Location` header and an `x-ms-operation-id` for tracking the update's progress.

## Who can call it and at what scope

The effect is scoped to the single graph model identified in the request path, within the specified workspace. The caller must have *read and write* permissions for that GraphModel and needs the `Item.ReadWrite.All` delegated scope. It supports calls made as a signed-in user, and as a service principal or managed identity.

## Limitations

GraphModel is currently a Preview item type. Updating the definition of an item that does not support this operation fails with an OperationNotSupportedForItem error; a malformed definition payload fails with a CorruptedPayload error. The service enforces a rate limit; when exceeded, the response is a 429 with a `Retry-After` header. Send all four parts (`graphType.json`, `graphDefinition.json`, `dataSources.json` and `stylingConfiguration.json`): an update without `stylingConfiguration.json`, and creates without any one of them, were refused with `GraphItemDefinitionIncomplete`, which names all four.
