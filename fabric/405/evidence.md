---
plane: Fabric
spotultra_id: "405"
operation_id: Items_DeleteKQLQueryset
capability: kql/kql-queryset/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 405 — Items_DeleteKQLQueryset

## Spec source

`tools/sources/authoring/kql/actions/kql-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "405"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-queryset.json` (spec record)

Deletes the specified KQL queryset. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"]["delete"].summary`)
Permissions: the caller must have write permissions for the KQL queryset. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"]["delete"].description`)
Required Delegated Scopes: KQLQueryset.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"]["delete"].description`)
`hardDelete` — specifies whether to perform a hard delete; when set to true, the item is permanently deleted and cannot be recovered; when set to false or not specified, the item is soft-deleted if the item type supports it. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"]["delete"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqlqueryset/items/delete-kql-queryset

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}`, with optional parameter `hardDelete`.
Response: 200 OK indicates the request completed successfully, with no response body.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header indicating how long to wait before retrying.
Other status codes: common error codes `ItemNotFound` (the requested item was not found), `InsufficientWorkspaceRole` (user doesn't have sufficient workspace role), `FeatureNotAvailable` (the soft deletion feature is not available), `UnsupportedItemType` (soft deletion is not supported by the requested item type), `TenantSwitchDisabled` (soft deletion is disabled by the tenant admin), `InvalidTargetItemStateForSoftDeletion` (the item is in an invalid state for soft deletion), `InvalidParentItemStateForSoftDeletion` (the item's parent item is not in Active state).
