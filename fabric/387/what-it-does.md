---
plane: Fabric
spotultra_id: "387"
operation_id: Items_DeleteKQLDashboard
capability: kql/kql-dashboard/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 387 — Items_DeleteKQLDashboard

## Operation

DELETE `/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}` — fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific KQL dashboard, identified by its ID, from a workspace. By default the deletion is a soft delete, if the item type supports soft deletion; the caller can instead request a permanent, unrecoverable removal by setting the `hardDelete` query parameter to true.

## What it returns or changes

The named KQL dashboard is removed from the workspace. With the default behavior (`hardDelete` false or omitted), the item is soft-deleted where the feature is supported, meaning it may be recoverable; with `hardDelete` set to true, the item is permanently deleted and cannot be recovered. A successful call returns a `200 OK` response with no body.

## Who can call it and at what scope

The effect is scoped to the single KQL dashboard identified in the request path, not tenant-wide: the caller must have *write* permissions for that specific KQL dashboard. The required delegated scopes are KQLDashboard.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header. Soft deletion may not be available or supported for all item types, tenants, or item states — see the `FeatureNotAvailable`, `UnsupportedItemType`, `TenantSwitchDisabled`, `InvalidTargetItemStateForSoftDeletion`, and `InvalidParentItemStateForSoftDeletion` error codes. Other common errors are `ItemNotFound` (the requested item was not found) and `InsufficientWorkspaceRole` (the user doesn't have sufficient workspace role). No preview or beta status is stated.
