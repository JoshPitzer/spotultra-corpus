---
plane: Fabric
spotultra_id: "323"
operation_id: Items_UpdateGraphModel
capability: graph/graph-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 323 — Items_UpdateGraphModel

## Spec source

`tools/sources/authoring/graph/actions/graph-model.json` — the operation located by `"x-spotultra-spotultra-id": "323"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-model.json` (spec record)

Updates the properties of the specified GraphModel. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["patch"].summary`)
GraphModel item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["patch"].description`)
Permissions: The caller must have *read and write* permissions for the GraphModel. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["patch"].description`)
Request body: `displayName` — "The GraphModel display name. The display name must follow naming rules according to item type." (`definitions["graphModel.CreateGraphModelRequest"].properties.displayName.description`); `description` — "The GraphModel description. Maximum length is 256 characters." (`definitions["graphModel.CreateGraphModelRequest"].properties.description.description`)
Common error codes: ItemNotFound - The requested item was not found; InvalidRequest - Invalid update request. (`paths["/v1/workspaces/{workspaceId}/graphModels/{graphModelId}"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/update-graph-model

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels/{graphModelId}`.
Response 200 OK returns the updated `GraphModel` object.
429 Too Many Requests — rate limit exceeded, with `Retry-After` header.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `graphModel.UpdateGraphModelRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `graphModel/swagger.json` paths["/workspaces/{workspaceId}/graphModels/{graphModelId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
