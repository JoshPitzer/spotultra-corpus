---
plane: Fabric
spotultra_id: "350"
operation_id: Items_GetItem
capability: fabric-items/item/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 350 — Items_GetItem

## Spec source

`tools/sources/authoring/fabric-items/actions/item.json` — the operation located by `"x-spotultra-spotultra-id": "350"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/item.json` (spec record)

"Returns properties of the specified item. This API is supported for a number of item types... For retrieving additional type specific properties, refer to the get API reference page of the specific item type." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["get"].description`)
"The caller must have *read* permissions for the item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["get"].description`)
Required Delegated Scopes: "Generic scope: Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["get"].description`) or "Specific scope: *itemType*.Read.All or *itemType*.ReadWrite.All (for example: Notebook.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["get"].description`).
Optional query parameter `include`: `ItemIncludeOption[]`, currently only `DefaultIdentity`, which "Includes the default identity" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["get"].parameters[2].items["x-ms-enum"].values[0].description`) in the response.
Default error codes: "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/get-item

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Response schema `Item` returns id, displayName, description, type, workspaceId, folderId, tags, defaultIdentity, sensitivityLabel.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`

## HTTP transport

Serialize the include array as a comma-separated query value. See the [operation reference](https://learn.microsoft.com/en-us/rest/api/fabric/core/items/get-item).
