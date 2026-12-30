---
plane: Fabric
spotultra_id: "510"
operation_id: Items_DeleteNotebook
capability: notebook/notebook/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 510 — Items_DeleteNotebook

## Spec source

`tools/sources/authoring/notebook/actions/notebook.json` — the operation located by `"x-spotultra-spotultra-id": "510"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/notebook/actions/notebook.json` (spec record)

Deletes the specified notebook. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the notebook. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}"]["delete"].description`)
Required Delegated Scopes: Notebook.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/notebooks/{notebookId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/notebook/items/delete-notebook

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/notebooks/{notebookId}`, with an optional query parameter `hardDelete`.
`hardDelete`: when set to `true`, the item is permanently deleted and cannot be recovered; when set to `false` or not specified, the item is soft-deleted if the item type supports it.
200 response indicates the request completed successfully, with no response body.
429 response returns a `Retry-After` header.
Common error codes: `ItemNotFound` — the requested item was not found; `InsufficientWorkspaceRole` — user doesn't have sufficient workspace role; `FeatureNotAvailable` — the soft deletion feature may not be available; `UnsupportedItemType` — the soft deletion feature may not be supported by the requested item type; `TenantSwitchDisabled` — the soft deletion feature may be disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in an invalid state for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item is not in an Active state.
Documented examples show both a plain delete request and one that sets the optional boolean query parameter `hardDelete` to true, each returning status code 200.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a notebook deleted without `hardDelete` was listed by Fabric 725 with the time its retention ends. One deleted with `hardDelete` true was not listed. Fabric 729 recovered the first with the same ID, name and content.
