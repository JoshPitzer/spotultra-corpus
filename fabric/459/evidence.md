---
plane: Fabric
spotultra_id: "459"
operation_id: Items_DeleteMirroredDatabase
capability: mirroring/mirrored-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 459 — Items_DeleteMirroredDatabase

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-database.json` — the operation located by `"x-spotultra-spotultra-id": "459"` on the Fabric plane. The `parameters` array lists the required `workspaceId` and `mirroredDatabaseId` path parameters and an optional `hardDelete` query parameter (boolean). There is no request body. The success response is `200` with no schema (no response body).

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-database.json` (spec record)

Deletes the specified mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"]["delete"].description`)
Required Delegated Scopes: MirroredDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"]["delete"].description`)
`hardDelete`: "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"]["delete"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroreddatabase/items/delete-mirrored-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}`, with an optional `hardDelete` query parameter.
Response `200 OK` — request completed successfully, no response body.
`429 Too Many Requests` returns a `Retry-After` header.
Common error codes: `ItemNotFound` — the requested item was not found; `InsufficientWorkspaceRole` — the user doesn't have sufficient workspace role; `FeatureNotAvailable` — the soft deletion feature may not be available; `UnsupportedItemType` — soft deletion may not be supported by the requested item type; `TenantSwitchDisabled` — soft deletion may be disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in an invalid state for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item is not in an Active state.
