---
plane: Fabric
spotultra_id: "343"
operation_id: Items_ListItems
capability: fabric-items/item/list
method: GET
path: /v1/workspaces/{workspaceId}/items
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 343 — Items_ListItems

## Spec source

`tools/sources/authoring/fabric-items/actions/item.json` — the operation located by `"x-spotultra-spotultra-id": "343"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/item.json` (spec record)

"Returns a list of items from the specified workspace. This API supports pagination." (`paths["/v1/workspaces/{workspaceId}/items"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/items"]["get"].description`)
"The caller must have a *viewer* workspace role." (`paths["/v1/workspaces/{workspaceId}/items"]["get"].description`)
Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items"]["get"].description`)
URI parameters documented: `type` (item's type), `recursive` (lists items in a folder and its nested folders, or just the folder; default true), `rootFolderId` (filter items to a specific root folder; workspace used if not provided), `continuationToken` (page token), `include` (comma-separated `ItemIncludeOption`, currently only `DefaultIdentity`, which "includes the default identity" (`paths["/v1/workspaces/{workspaceId}/items"]["get"].parameters[5].items["x-ms-enum"].values[0].description`)).
429 response: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/items"]["get"].responses["429"].description`)
Default error codes: "InvalidItemType - Invalid item type." (`paths["/v1/workspaces/{workspaceId}/items"]["get"].responses.default.description`) and "FolderNotFound - Could not find the requested folder." (`paths["/v1/workspaces/{workspaceId}/items"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/list-items

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Response schema `Items` returns a `value` array of `Item` objects (id, displayName, description, type, workspaceId, folderId, tags, defaultIdentity, sensitivityLabel) plus `continuationToken`/`continuationUri` for paging.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`

## HTTP transport

Serialize the include array as a comma-separated query value. See the [operation reference](https://learn.microsoft.com/en-us/rest/api/fabric/core/items/list-items).
