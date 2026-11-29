---
plane: PowerBI
spotultra_id: "63"
operation_id: WorkspaceInfo_GetScanResult
capability: tenant-inventory-audit/scanner/scan-result
method: GET
path: /v1.0/myorg/admin/workspaces/scanResult/{scanId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 63 — WorkspaceInfo_GetScanResult

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/scanner.json` — the operation located by `"x-spotultra-spotultra-id": "63"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/scanner.json` (spec record)

Gets the scan result for the specified scan. (`paths["/v1.0/myorg/admin/workspaces/scanResult/{scanId}"]["get"].summary`)
"Only make this API call after a successful GetScanStatus API call. The scan result will remain available for 24 hours." (`paths["/v1.0/myorg/admin/workspaces/scanResult/{scanId}"]["get"].description`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal. (`paths["/v1.0/myorg/admin/workspaces/scanResult/{scanId}"]["get"].description`)
Limitations: maximum 500 requests per hour. (`paths["/v1.0/myorg/admin/workspaces/scanResult/{scanId}"]["get"].description`)
The `scanId` path parameter (a UUID) is "included in the response from the workspaces or the Admin - WorkspaceInfo PostWorkspaceInfo API call that triggered the scan." (`paths["/v1.0/myorg/admin/workspaces/scanResult/{scanId}"]["get"].parameters[0].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/workspace-info-get-scan-result

Required Scope: Tenant.Read.All or Tenant.ReadWrite.All, relevant only when authenticating via a standard delegated admin access token, and must not be present when authentication via a service principal is used.
Response: 200 OK with a `WorkspaceInfoResponse` containing `workspaces` (the workspace info associated with the scan, including fields such as `id`, `name`, `type`, `state`, `isOnDedicatedCapacity`, `capacityId`, `defaultDatasetStorageFormat`, and nested `reports`, `dashboards`, `datasets`, `dataflows`, `datamarts`), plus `datasourceInstances` and `misconfiguredDatasourceInstances`.
