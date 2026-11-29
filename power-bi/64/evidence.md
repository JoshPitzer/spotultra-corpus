---
plane: PowerBI
spotultra_id: "64"
operation_id: WorkspaceInfo_GetScanStatus
capability: tenant-inventory-audit/scanner/scan-status
method: GET
path: /v1.0/myorg/admin/workspaces/scanStatus/{scanId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 64 — WorkspaceInfo_GetScanStatus

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/scanner.json` — the operation located by `"x-spotultra-spotultra-id": "64"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/scanner.json` (spec record)

Gets the scan status for the specified scan. (`paths["/v1.0/myorg/admin/workspaces/scanStatus/{scanId}"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal. (`paths["/v1.0/myorg/admin/workspaces/scanStatus/{scanId}"]["get"].description`)
Limitations: maximum 10,000 requests per hour. (`paths["/v1.0/myorg/admin/workspaces/scanStatus/{scanId}"]["get"].description`)
The `scanId` path parameter (a UUID) is "included in the response from the workspaces or the Admin - WorkspaceInfo PostWorkspaceInfo API call that triggered the scan." (`paths["/v1.0/myorg/admin/workspaces/scanStatus/{scanId}"]["get"].parameters[0].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/workspace-info-get-scan-status

Required Scope: Tenant.Read.All or Tenant.ReadWrite.All, relevant only when authenticating via a standard delegated admin access token, and must not be present when authentication via a service principal is used.
Response: 200 OK with a `ScanRequest` object (`id`, `createdDateTime`, `status`, and `error` if any); the sample response shows a completed scan with `status` Succeeded, whereas the PostWorkspaceInfo documentation's own sample shows `status` NotStarted immediately after a scan is created — together establishing that `status` changes over the scan's lifecycle and this operation is how that value is checked.
