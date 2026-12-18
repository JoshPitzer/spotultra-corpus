---
plane: Fabric
spotultra_id: "344"
operation_id: Items_CreateItem
capability: fabric-items/item/create
method: POST
path: /v1/workspaces/{workspaceId}/items
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 344 — Items_CreateItem

## Spec source

`tools/sources/authoring/fabric-items/actions/item.json` — the operation located by `"x-spotultra-spotultra-id": "344"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/item.json` (spec record)

"Creates an item in the specified workspace. This API is supported for a number of item types, find the supported item types in Item management overview. You can use Get item definition API to get an item definition." (`paths["/v1/workspaces/{workspaceId}/items"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/items"]["post"].description`)
"This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/items"]["post"].description`)
"The caller must have a *contributor* workspace role." (`paths["/v1/workspaces/{workspaceId}/items"]["post"].description`)
Required Delegated Scopes: "Generic scope: Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/items"]["post"].description`) or "Specific scope: *itemType*.ReadWrite.All (for example: Notebook.ReadWrite.All)" (`paths["/v1/workspaces/{workspaceId}/items"]["post"].description`).
Limitations: "To create a non-PowerBI Fabric item the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/items"]["post"].description`); "To create a PowerBI item, the user must have the appropriate license." (`paths["/v1/workspaces/{workspaceId}/items"]["post"].description`); "When creating an item, use either `creationPayload` or `definition`, but do not use both at the same time." (`paths["/v1/workspaces/{workspaceId}/items"]["post"].description`)
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — "When the item type in the call is supported... For example, semantic models are supported." (`paths["/v1/workspaces/{workspaceId}/items"]["post"].description`)
Responses: `201 Created` returns the created `Item`; `202 Accepted` means "item provisioning in progress" (`paths["/v1/workspaces/{workspaceId}/items"]["post"].responses["202"].description`) and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/items/create-item

Request body: `displayName` (required), `type` (required), `description`, `folderId`, `definition`, `creationPayload`, `sensitivityLabelSettings`.
Default error codes include: "InvalidItemType", "ItemDisplayNameAlreadyInUse", "CorruptedPayload", "FolderNotFound", "WorkspaceItemsLimitExceeded".

## Service behaviour

The pinned spec copy and the contract give `type` the item types of enum 238, which include
`AnomalyDetector`. On 2026-12-17 (UTC), in a development tenant, this operation was sent with
`type` `AnomalyDetector` and a generated display name. It answered 400 with `errorCode`
`ADPublicApiOperationDisabled` and the message `AD_ART-0007: This Anomaly Detection public API
operation is no longer available.` The Anomaly Detector spec copy
(`tools/sources/authoring/anomaly-detectors/actions/anomaly-detector.json`) lists the same error
code for its own create, and Fabric 116 records the item type as deprecated with no replacement.
Enum 238 keeps the value, because other operations that use it describe items that already exist.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+options]`
- `response.variants[201].members[+logicalId]`
