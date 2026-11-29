---
plane: Fabric
spotultra_id: "322"
operation_id: Items_GetGraphModel
capability: graph/graph-model/get
method: GET
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 322 — Items_GetGraphModel

## Spec source

`tools/sources/authoring/graph/actions/graph-model.json` — the operation located by `"x-spotultra-spotultra-id": "322"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-model.json` (spec record)

Returns properties of the specified GraphModel. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["get"].summary`)
GraphModel item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["get"].description`)
Permissions: The caller must have *read* permissions for the GraphModel. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/get-graph-model

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels/{graphModelId}`.
Response 200 OK returns a `GraphModel` object with `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`.
429 Too Many Requests — rate limit exceeded, with `Retry-After` header.
Common error code: ItemNotFound - The requested item was not found.

## Upstream change

The spec copy was brought to `graphModel/swagger.json` paths["/workspaces/{workspaceId}/graphModels/{graphModelId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
