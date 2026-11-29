---
plane: Fabric
spotultra_id: "280"
operation_id: Items_DeleteEventhouse
capability: eventhouse/eventhouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 280 — Items_DeleteEventhouse

## Spec source

`tools/sources/authoring/eventhouse/actions/eventhouse.json` — the operation located by `"x-spotultra-spotultra-id": "280"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventhouse/actions/eventhouse.json` (spec record)

Deletes the specified eventhouse. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the eventhouse. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}"]["delete"].description`)
Required Delegated Scopes: Eventhouse.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}"]["delete"].description`)
Common error codes: ItemNotFound - The requested item was not found; InsufficientWorkspaceRole - User doesn't have sufficient workspace role; FeatureNotAvailable - This could be due to the soft deletion feature not being available; UnsupportedItemType - This could be due to the soft deletion feature not supported by the requested item type; TenantSwitchDisabled - This could be due to the soft deletion feature being disabled by the tenant admin; InvalidTargetItemStateForSoftDeletion - The item is in invalid states for soft deletion; InvalidParentItemStateForSoftDeletion - The item's parent item is not in Active state. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventhouse/items/delete-eventhouse

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}`, with an optional `hardDelete` query parameter.
The `hardDelete` parameter: when set to `true`, the item is permanently deleted and cannot be recovered; when set to `false` or not specified, the item is soft-deleted if the item type supports it.
200 OK indicates the request completed successfully, with no response body.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.
