---
plane: Fabric
spotultra_id: "273"
operation_id: Items_DeleteEventSchemaSet
capability: event-schema-sets/event-schema-set/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 273 — Items_DeleteEventSchemaSet

## Spec source

`tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` — the operation located by `"x-spotultra-spotultra-id": "273"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/event-schema-sets/actions/event-schema-set.json` (spec record)

Deletes the specified EventSchemaSet. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["delete"].summary`)
Note: EventSchemaSets item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["delete"].description`)
Permissions: the caller must have contributor or higher workspace role. The caller must have write permissions for the workspace. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["delete"].description`)
`hardDelete`: when set to true, the item is permanently deleted and cannot be recovered; when set to false or not specified, the item is soft-deleted if the item type supports it. (`paths["/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"]["delete"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventschemaset/items/delete-event-schema-set

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}`, with optional query parameter `hardDelete`.
200 response indicates the request completed successfully, with no response body.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common errors: `ItemNotFound` — the requested item was not found; `InsufficientWorkspaceRole` — the user doesn't have sufficient workspace role; `FeatureNotAvailable` — the soft deletion feature isn't available; `UnsupportedItemType` — the soft deletion feature isn't supported by the requested item type; `TenantSwitchDisabled` — the soft deletion feature is disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in an invalid state for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item is not in Active state.
