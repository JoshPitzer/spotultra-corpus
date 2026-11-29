---
plane: Fabric
spotultra_id: "387"
operation_id: Items_DeleteKQLDashboard
capability: kql/kql-dashboard/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 387 — Items_DeleteKQLDashboard

## Spec source

`tools/sources/authoring/kql/actions/kql-dashboard.json` — the operation located by `"x-spotultra-spotultra-id": "387"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-dashboard.json` (spec record)

Deletes the specified KQL dashboard. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the KQL dashboard. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"]["delete"].description`)
Required Delegated Scopes: KQLDashboard.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"]["delete"].description`)
URI parameter `hardDelete` (boolean, optional): "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"]["delete"].parameters[2].description`)
Responses: `200 OK` — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"]["delete"].responses["200"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldashboard/items/delete-kql-dashboard

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}`, with optional query parameter `hardDelete`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `ItemNotFound` — the requested item was not found; `InsufficientWorkspaceRole` — user doesn't have sufficient workspace role; `FeatureNotAvailable` — this could be due to the soft deletion feature not being available; `UnsupportedItemType` — this could be due to the soft deletion feature not supported by the requested item type; `TenantSwitchDisabled` — this could be due to the soft deletion feature being disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in invalid states for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item is not in Active state.
Two examples are given: a plain delete (soft delete by default) and a hard delete that adds the optional boolean `hardDelete` query parameter set to true, both returning status code 200.
