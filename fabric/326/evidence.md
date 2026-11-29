---
plane: Fabric
spotultra_id: "326"
operation_id: Items_Get_Queryable_Graph_Type_(beta)
capability: graph/graph-model/get-queryable-graph-type
method: GET
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 326 — Items_Get_Queryable_Graph_Type_(beta)

## Spec source

`tools/sources/authoring/graph/actions/graph-model.json` — the operation located by `"x-spotultra-spotultra-id": "326"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-model.json` (spec record)

Get the current queryable graph type. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true"]["get"].summary`)
GraphModel item is currently in Preview. "This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true"]["get"].description`) "When calling this API, callers must specify `true` as the value for the query parameter `beta` (`preview` query parameter has been replaced by `beta`. For backward compatibility, `preview` is still supported and behaves the same as `beta`)." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true"]["get"].description`)
Permissions: "The caller must have a *viewer* workspace role. The caller must have *read* permissions for the graph model." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true"]["get"].description`)
URI parameter `beta` (required, boolean): "This required parameter must be set to `true` to access this API, which is currently in beta." (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true"]["get"].parameters[2].description`)
Response 200 OK returns a `GraphType` object: "The current queryable graph type," (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true"]["get"].summary`) with `nodeTypes` and `edgeTypes` arrays. Each `NodeType` has `alias`, `labels`, `properties`, and `primaryKeyProperties`; each `EdgeType` has `alias`, `labels`, `properties`, `sourceNodeType`, and `destinationNodeType`.

### https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/get-queryable-graph-type(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta={beta}`.
429 Too Many Requests — rate limit exceeded, with `Retry-After` header.
Common error code: ItemNotFound - The requested item was not found.

## Response contract — the terminal 204

Microsoft answers `204 No Content` for a graph model whose queryable type is empty. That is a
successful empty read, not an error.

The contract therefore declares a terminal `204` no-body variant beside the `200`. The `200` JSON
variant and all eleven of its selectable paths are as captured. The `204` is a no-body success — it
is not turned into an empty object and it is not treated as an error — matching the no-content
outcomes fabric/321, fabric/328 and fabric/338 declare.

The `204` is declared for this operation only; no other beta graph operation gains a variant from
it.
