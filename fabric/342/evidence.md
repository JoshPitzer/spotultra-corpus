---
plane: Fabric
spotultra_id: "342"
operation_id: Items_UpdateGraphQuerySetDefinition
capability: graph/graph-queryset/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 342 — Items_UpdateGraphQuerySetDefinition

## Spec source

`tools/sources/authoring/graph/actions/graph-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "342"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-queryset.json` (spec record)

"Overrides the definition for the specified graph queryset. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition"]["post"].description`)
"Updating the GraphQuerySet's definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition"]["post"].description`)
"The caller must have *read and write* permissions for the workspace." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition"]["post"].description`)
URI parameters: `graphQuerySetId` (path, required, uuid); `workspaceId` (path, required, uuid); `updateMetadata` (query, boolean, "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file" (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition"]["post"].parameters[2].description`)).
Responses: 200 OK ("Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition"]["post"].responses["200"].description`)); 202 Accepted ("Request accepted. Update definition is in progress." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition"]["post"].responses["202"].description`)) with Location, x-ms-operation-id, Retry-After headers; 429 Too Many Requests with Retry-After header; other error codes "OperationNotSupportedForItem - Operation not supported for requested item." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition"]["post"].responses.default.description`) and "CorruptedPayload - The provided payload is corrupted." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqueryset/items/update-graph-query-set-definition

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Request body: `definition` (required, GraphQuerySetPublicDefinition).

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/graph-queryset-definition

Explains how the definition of a Graph QuerySet item is structured.
Definition parts: `graphInstanceObjectId` (Guid, required), `graphInstanceFolderObjectId` (Guid, required), `queries` (Query[], required).
A Query has `displayName`, `id`, `queryMode` ("GQLCode" or "VisualDiagram"), `GqlQueryText`, `nodes` (Node[]), `edges` (Edge[]).
