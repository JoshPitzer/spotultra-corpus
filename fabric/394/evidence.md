---
plane: Fabric
spotultra_id: "394"
operation_id: Items_DeleteKQLDatabase
capability: kql/kql-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 394 — Items_DeleteKQLDatabase

## Spec source

`tools/sources/authoring/kql/actions/kql-database.json` — the operation located by `"x-spotultra-spotultra-id": "394"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-database.json` (spec record)

Deletes the specified KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"]["delete"].description`)
Required Delegated Scopes: KQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/items/delete-kql-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}`, with optional query parameter `hardDelete`.
`hardDelete`: Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it.
200 OK indicates the request completed successfully, with no response body.
429 Too Many Requests returns a `Retry-After` header. Other status codes: common error codes `ItemNotFound` — the requested item was not found; `InsufficientWorkspaceRole` — user doesn't have sufficient workspace role; `FeatureNotAvailable` — soft deletion feature not available; `UnsupportedItemType` — soft deletion not supported by the requested item type; `TenantSwitchDisabled` — soft deletion disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in an invalid state for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item is not in Active state.
