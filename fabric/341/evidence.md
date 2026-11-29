---
plane: Fabric
spotultra_id: "341"
operation_id: Items_GetGraphQuerySetDefinition
capability: graph/graph-queryset/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 341 — Items_GetGraphQuerySetDefinition

## Spec source

`tools/sources/authoring/graph/actions/graph-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "341"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-queryset.json` (spec record)

"Returns the specified graph queryset public definition. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition"]["post"].description`)
"When you get a GraphQuerySet's public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition"]["post"].description`)
"The caller must have *read and write* permissions for the workspace." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition"]["post"].description`)
Required Delegated Scopes: "Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition"]["post"].description`)
URI parameters: `graphQuerySetId` (path, required, uuid); `workspaceId` (path, required, uuid); `format` (query, string, "The format of the GraphQuerySet public definition." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition"]["post"].parameters[2].description`)).
202 Accepted: "Request accepted. Retrieving the definition is in progress." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition"]["post"].responses["202"].description`) with Location, x-ms-operation-id, Retry-After headers.
Other error codes: "OperationNotSupportedForItem - Operation not supported for requested item." (`paths["/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphqueryset/items/get-graph-query-set-definition

Supported identities: User — Yes; Service principal and Managed identities — Yes.
200 OK response type: GraphQuerySetDefinitionResponse, containing `definition` (GraphQuerySetPublicDefinition).
429 Too Many Requests with Retry-After header.

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/graph-queryset-definition

The article sets out how the definition of a Graph QuerySet item is structured.
Definition parts: `graphInstanceObjectId` (Guid, required), `graphInstanceFolderObjectId` (Guid, required), `queries` (Query[], required).
A Query has `displayName`, `id`, `queryMode` ("GQLCode" or "VisualDiagram"), `GqlQueryText`, `nodes` (Node[]), `edges` (Edge[]).

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
