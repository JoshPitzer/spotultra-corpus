---
plane: Fabric
spotultra_id: "325"
operation_id: Items_GetGraphModelDefinition
capability: graph/graph-model/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 325 — Items_GetGraphModelDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of a specific graph model — the underlying structure that describes its node types, edge types, data sources, and styling configuration, as opposed to the item's surface-level name and description. The definition is returned as a set of named parts, each holding an inline base64-encoded payload, matching the structure used for CI/CD scenarios in Fabric where a graph model's definition is exported, versioned, or moved between workspaces. Because retrieving a definition can take time, this operation is a long-running operation: the response may complete immediately or return an in-progress status the caller tracks to completion.

## What it returns or changes

The response is a `definition` object with a `format` (currently `json`) and a `parts` array; each part carries a `path` (such as `graphType.json`, `graphDefinition.json`, `dataSources.json`, or `stylingConfiguration.json`), a base64-encoded `payload`, and a `payloadType`. The graph model's sensitivity label is explicitly not part of the returned definition. An optional `format` query parameter controls the definition's format. On acceptance without immediate completion, the response carries a `Location` header and an `x-ms-operation-id` for tracking progress.

## Who can call it and at what scope

The response reflects the definition of the single graph model identified in the request path, within the specified workspace. The caller must have *read and write* permissions for that GraphModel and needs the `Item.ReadWrite.All` delegated scope. It supports calls made as a signed-in user, and as a service principal or managed identity.

## Limitations

GraphModel is currently a Preview item type. Requesting a definition for an item that does not support this operation fails with an OperationNotSupportedForItem error. The service enforces a rate limit; when exceeded, the response is a 429 with a `Retry-After` header.
