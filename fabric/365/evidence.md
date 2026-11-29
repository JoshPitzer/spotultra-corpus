---
plane: Fabric
spotultra_id: "365"
operation_id: Items_GetItemDefinition
capability: fabric-items/item/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 365 — Items_GetItemDefinition

## Spec source

`tools/sources/authoring/fabric-items/actions/item.json` — the operation located by `"x-spotultra-spotultra-id": "365"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/item.json` (spec record)

"Returns the specified item definition. This API is supported for a number of item types... When you get an item's definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition"]["post"].description`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition"]["post"].description`)
"The caller must have *read and write* permissions for the item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition"]["post"].description`)
Required Delegated Scopes: "Generic scope: Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition"]["post"].description`) or "Specific scope: *itemType*.ReadWrite.All (for example: Notebook.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition"]["post"].description`).
Limitations: "This API is blocked for an item with a protected sensitivity label, unless the caller has the usage rights to delete the sensitivity label." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition"]["post"].description`)
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — "When the item type in the call is supported... For example, semantic models are supported." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition"]["post"].description`)
Optional query parameter `format`: "The format of the item definition." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition"]["post"].parameters[2].description`)
Responses: `200 OK` returns `ItemDefinitionResponse` (a `definition` object with `parts`, each part having `path`, `payload`, `payloadType`); `202 Accepted` means "Retrieving the definition is in progress" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition"]["post"].responses["202"].description`) with `Location`, `x-ms-operation-id`, `Retry-After` headers.
Default error codes: "OperationNotSupportedForItem - Operation not supported for requested item." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/getDefinition"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/get-item-definition

Linked for reference. No text from this page is reproduced here.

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
