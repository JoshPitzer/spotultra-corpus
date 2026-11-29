---
plane: Fabric
spotultra_id: "245"
operation_id: Items_DeleteEnvironment
capability: spark/environment/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 245 — Items_DeleteEnvironment

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "245"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/environment.json` (spec record)

Deletes the specified environment. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the environment. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}"]["delete"].description`)
Required Delegated Scopes: Environment.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/delete-environment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}`, with an optional `hardDelete` query parameter.
`hardDelete`: Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it.
Response `200 OK`: Request completed successfully (no response body).
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `ItemNotFound` — The requested item was not found; `InsufficientWorkspaceRole` — User doesn't have sufficient workspace role; `FeatureNotAvailable` — This could be due to the soft deletion feature not being available; `UnsupportedItemType` — This could be due to the soft deletion feature not supported by the requested item type; `TenantSwitchDisabled` — This could be due to the soft deletion feature being disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — The item is in invalid states for soft deletion; `InvalidParentItemStateForSoftDeletion` — The item's parent item is not in Active state.
