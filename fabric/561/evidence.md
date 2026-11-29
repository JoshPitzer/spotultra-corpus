---
plane: Fabric
spotultra_id: "561"
operation_id: Items_DeleteReflex
capability: reflexes/reflex/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 561 — Items_DeleteReflex

## Spec source

`tools/sources/authoring/reflexes/actions/reflex.json` — the operation located by `"x-spotultra-spotultra-id": "561"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reflexes/actions/reflex.json` (spec record)

Deletes the specified Reflex. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the reflex. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}"]["delete"].description`)
Required Delegated Scopes: Reflex.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}"]["delete"].description`)
`hardDelete` parameter description: "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}"]["delete"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/reflex/items/delete-reflex

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reflexes/{reflexId}`, with optional query parameter `hardDelete` (boolean).
200 response: request completed successfully (no body).
429 response: the service rate limit was exceeded; `Retry-After` header included.
Other error codes: `ItemNotFound` — the requested item was not found; `InsufficientWorkspaceRole` — user doesn't have sufficient workspace role; `FeatureNotAvailable` — the soft deletion feature isn't available; `UnsupportedItemType` — soft deletion not supported by the requested item type; `TenantSwitchDisabled` — soft deletion disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in an invalid state for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item is not in an Active state.
Sample requests: a plain `DELETE .../reflexes/{reflexId}` and a hard-delete variant `DELETE .../reflexes/{reflexId}?hardDelete=True`, both returning status 200.

### https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction

A reflex holds all the information necessary to connect to data, monitor for conditions, and act — this is the Fabric Activator (Data Activator) item type this operation removes from a workspace.
