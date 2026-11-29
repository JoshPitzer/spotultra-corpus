---
plane: Fabric
spotultra_id: "474"
operation_id: Items_ListMLModels
capability: ml/ml-model/list
method: GET
path: /v1/workspaces/{workspaceId}/mlModels
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 474 — Items_ListMLModels

## Spec source

`tools/sources/authoring/ml/actions/ml-model.json` — the operation located by `"x-spotultra-spotultra-id": "474"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/ml-model.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/mlModels"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid); `recursive` (query, boolean, optional) — "Lists items in a folder and its nested folders, or just a folder only... The default value is true" (`paths["/v1/workspaces/{workspaceId}/mlModels"]["get"].parameters[1].description`); `rootFolderId` (query, uuid, optional) — "filter items based on a specific root folder. If not provided, the workspace is used as the root folder" (`paths["/v1/workspaces/{workspaceId}/mlModels"]["get"].parameters[2].description`); `continuationToken` (query, string, optional).

### https://learn.microsoft.com/en-us/rest/api/fabric/mlmodel/items/list-ml-models

Returns a list of machine learning models from the specified workspace. This API supports pagination.
Required Delegated Scopes: `Workspace.Read.All` or `Workspace.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mlModels`, with optional parameters `recursive`, `rootFolderId`, `continuationToken`.
Responses: 200 OK returns `MLModels` (a `value` array of `MLModel` objects plus `continuationToken`/`continuationUri`). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `InvalidItemType` — Invalid item type.
The sample response is a `value` array of `MLModel` objects, each with the always-present string `type` (the item type, `MLModel` for this item) plus the optional `id`, `displayName`, `description`, `workspaceId` and `sensitivityLabel`.

## Upstream change

The spec copy was brought to `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlModels"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
