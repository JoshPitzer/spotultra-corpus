---
plane: Fabric
spotultra_id: "383"
operation_id: Items_UpdateItemDefinition
capability: fabric-items/item/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 383 — Items_UpdateItemDefinition

## Spec source

`tools/sources/authoring/fabric-items/actions/item.json` — the operation located by `"x-spotultra-spotultra-id": "383"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/item.json` (spec record)

"Overrides the definition for the specified item. This API is supported for a number of item types... Updating the item's definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].description`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].description`)
"The caller must have *read and write* permissions for the item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: "Generic scope: Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].description`) or "Specific scope: *itemType*.ReadWrite.All (for example: Notebook.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].description`).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — "When the item type in the call is supported... For example, semantic models are supported." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].description`)
Optional query parameter `updateMetadata`: "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].parameters[2].description`).
Responses: `200 OK` means "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].responses["200"].description`); `202 Accepted` means "Update definition is in progress." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, `Retry-After` headers.
Default error codes: "OperationNotSupportedForItem - Operation not supported for requested item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].responses.default.description`) and "CorruptedPayload - The provided payload is corrupted." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/updateDefinition"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/update-item-definition

Request Body: `definition` (required, `ItemDefinition` — parts with `path`, `payload`, `payloadType`).

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/updateDefinition"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+options]`
