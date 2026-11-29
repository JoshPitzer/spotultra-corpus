---
plane: Fabric
spotultra_id: "320"
operation_id: Items_CreateGraphModel
capability: graph/graph-model/create
method: POST
path: /v1/workspaces/{workspaceId}/graphModels
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 320 — Items_CreateGraphModel

## Spec source

`tools/sources/authoring/graph/actions/graph-model.json` — the operation located by `"x-spotultra-spotultra-id": "320"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/graph/actions/graph-model.json` (spec record)

Creates a GraphModel in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/graphModels"]["post"].summary`)
GraphModel item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/graphModels"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/graphModels"]["post"].description`)
"To create GraphModel with a public definition, refer to [GraphModel] article." (`paths["/v1/workspaces/{workspaceId}/graphModels"]["post"].description`)
Permissions: The caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/graphModels"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/graphModels"]["post"].description`)
Limitations: "To create a GraphModel the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/graphModels"]["post"].description`)
Request body: `displayName` (required) — "The GraphModel display name. The display name must follow naming rules according to item type." (`definitions["graphModel.CreateGraphModelRequest"].properties.displayName.description`); `description` — "The GraphModel description. Maximum length is 256 characters." (`definitions["graphModel.CreateGraphModelRequest"].properties.description.description`); `folderId` — "The folder ID. If not specified or null, the GraphModel is created with the workspace as its folder." (`definitions["graphModel.CreateGraphModelRequest"].properties.folderId.description`); `definition` — the GraphModel public definition; `sensitivityLabelSettings` — the sensitivity label settings for the GraphModel.
Responses: 201 Created returns the created GraphModel object. 202 Accepted — "Request accepted, GraphModel provisioning in progress," (`paths["/v1/workspaces/{workspaceId}/graphModels"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
Common error codes: InvalidItemType - Item type is invalid; ItemDisplayNameAlreadyInUse - Item display name is already used; CorruptedPayload - The provided payload is corrupted; WorkspaceItemsLimitExceeded - Workspace item limit exceeded. (`paths["/v1/workspaces/{workspaceId}/graphModels"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/graphmodel/items/create-graph-model

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/graphModels`.
429 Too Many Requests — rate limit exceeded, with `Retry-After` header.

## Upstream change

The spec copy was brought to `graphModel/swagger.json` paths["/workspaces/{workspaceId}/graphModels"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
