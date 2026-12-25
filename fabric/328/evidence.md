---
plane: Fabric
spotultra_id: "328"
operation_id: Items_UpdateGraphModelDefinition
capability: graph/graph-model/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 328 — Items_UpdateGraphModelDefinition

## Spec source

`tools/sources/authoring/graph/actions/graph-model.json` — the operation located by `"x-spotultra-spotultra-id": "328"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-model.json` (spec record)

Overrides the definition for the specified GraphModel. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition"]["post"].summary`)
GraphModel item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition"]["post"].description`)
"Updating the GraphModel's definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition"]["post"].description`)
Permissions: The caller must have *read and write* permissions for the GraphModel. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition"]["post"].description`)
URI parameter `updateMetadata`: "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition"]["post"].parameters[2].description`)
Request body: `definition` (required) — "GraphModel public definition object." (`definitions["graphModel.GraphModelPublicDefinition"].description`)
Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition"]["post"].responses["200"].description`) 202 Accepted — "Request accepted. Update definition is in progress," (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
Common error codes: OperationNotSupportedForItem - Operation not supported for requested item; CorruptedPayload - The provided payload is corrupted. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/update-graph-model-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/updateDefinition`, optionally with an `updateMetadata` query parameter.
429 Too Many Requests — rate limit exceeded, with `Retry-After` header.

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, an update without `stylingConfiguration.json`, and creates without any one of the four parts, were refused with `GraphItemDefinitionIncomplete`. Updates that changed the mapping started a refresh job by themselves; one that changed only the styling did not.
