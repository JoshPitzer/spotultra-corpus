---
plane: PowerBI
spotultra_id: "63"
operation_id: WorkspaceInfo_GetScanResult
capability: tenant-inventory-audit/scanner/scan-result
method: GET
path: /v1.0/myorg/admin/workspaces/scanResult/{scanId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 63 — WorkspaceInfo_GetScanResult

## Operation

GET `/v1.0/myorg/admin/workspaces/scanResult/{scanId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation gets the scan result for a previously started scan, identified by `scanId`, as a tenant administrator. The `scanId` is the value returned when the scan was originally started. The documentation instructs that this call should only be made after a successful scan-status check has confirmed the scan finished — this operation retrieves the finished metadata, it does not start or monitor a scan itself. Once available, the scan result remains retrievable for 24 hours. Microsoft documents these fields as deprecated: `workspaces[].reports[].users` in the response (documented as empty and to be removed, though Microsoft's example for this scan returns it filled; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `workspaces[].dashboards[].users` in the response (documented as empty and to be removed, though Microsoft's example for this scan returns it filled; use power-bi/20 (`Dashboards_GetDashboardUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `workspaces[].datasets[].users` in the response (documented as empty and to be removed, though Microsoft's example for this scan returns it filled; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `workspaces[].dataflows[].users` in the response (documented as empty and to be removed, though Microsoft's example for this scan returns it filled; use power-bi/24 (`Dataflows_GetDataflowUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `datasourceInstances[].name`, `datasourceInstances[].connectionString`, `misconfiguredDatasourceInstances[].name`, `misconfiguredDatasourceInstances[].connectionString` in the response (marked deprecated and available only for DirectQuery).

## What it returns or changes

The response is a `WorkspaceInfoResponse` containing `workspaces` — the full metadata collected for each scanned workspace, including fields such as `id`, `name`, `type`, `state`, `isOnDedicatedCapacity`, `capacityId`, and `defaultDatasetStorageFormat`, along with nested `reports`, `dashboards`, `datasets`, `dataflows`, and `datamarts` for that workspace. The response also includes `datasourceInstances` and `misconfiguredDatasourceInstances`, describing the data sources associated with the scanned content. This is a read: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, under the `/admin/` path. It returns results for a scan that covered whichever workspaces were included when the scan was started, which may span the tenant; access to the results comes from tenant administrative rights, not from membership in the scanned workspaces. The user must be a Fabric administrator, or authenticate using a service principal. When authenticating via a service principal, the app must not have any admin-consent-required permissions for Power BI set on it in the Azure portal. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All, applicable only to a standard delegated admin access token and not present when authenticating via a service principal.

## Limitations

Maximum 500 requests per hour. The scan result remains available for only 24 hours after it completes. This call should only be made after a successful scan-status check confirms the scan has finished.
