---
plane: Fabric
spotultra_id: "351"
operation_id: Items_UpdateItem
capability: fabric-items/item/update
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 351 — Items_UpdateItem

## Spec source

`tools/sources/authoring/fabric-items/actions/item.json` — the operation located by `"x-spotultra-spotultra-id": "351"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/item.json` (spec record)

"Updates the properties of the specified item. This API is supported for a number of item types, find the supported item types and information about their definition structure in Item management overview." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["patch"].summary`, `paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["patch"].description`)
"The caller must have *read and write* permissions for the item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["patch"].description`)
Required Delegated Scopes: "Generic scope: Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["patch"].description`) or "Specific scope: *itemType*.ReadWrite.All (for example: Notebook.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["patch"].description`).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — "When the item type in the call is supported... For example, semantic models are supported." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["patch"].description`)
Request Body: `displayName` (string, "must follow naming rules according to item type" (`definitions["platform.CreateItemRequest"].properties.displayName.description`)) and `description` (string, "Maximum length is 256 characters" (`definitions["platform.CreateItemRequest"].properties.description.description`)).
Default error codes: "ItemNotFound - The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["patch"].responses.default.description`) and "InvalidRequest - Invalid update request." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/update-item

Sample response shows the updated `Item` reflecting the new `displayName` and `description`.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `platform.UpdateItemRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
