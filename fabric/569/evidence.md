---
plane: Fabric
spotultra_id: "569"
operation_id: Items_DeleteReport
capability: reports/reports/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 569 — Items_DeleteReport

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "569"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

Deletes the specified report. (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the report. (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}"]["delete"].description`)
URI parameters: `workspaceId` (path, required, uuid); `reportId` (path, required, uuid); `hardDelete` (query, boolean) — "Specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it." (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}"]["delete"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/report/items/delete-report

Required Delegated Scopes: `Report.ReadWrite.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reports/{reportId}`, with optional query parameter `hardDelete`.
Response: 200 OK, no body, on success. 429 Too Many Requests returns a `Retry-After` header. Other documented error codes: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable`, `UnsupportedItemType`, `TenantSwitchDisabled`, `InvalidTargetItemStateForSoftDeletion`, `InvalidParentItemStateForSoftDeletion`.
The page includes both a plain delete example and a hard-delete example that sets the optional boolean `hardDelete` query parameter on `DELETE /v1/workspaces/{workspaceId}/reports/{reportId}`.
