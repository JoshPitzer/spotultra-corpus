---
plane: PowerBI
spotultra_id: "61"
operation_id: WorkspaceInfo_PostWorkspaceInfo
capability: tenant-inventory-audit/scanner/post-workspace-info
method: POST
path: /v1.0/myorg/admin/workspaces/getInfo
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 61 — WorkspaceInfo_PostWorkspaceInfo

## Operation

POST `/v1.0/myorg/admin/workspaces/getInfo` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation initiates a call to receive metadata for a requested list of workspaces, as a tenant administrator. It is a write in the sense that it starts a server-side scan job; it does not return workspace metadata itself. The request body supplies between 1 and 100 workspace IDs to scan. Several optional query parameters control how much detail the scan collects: `lineage` for upstream dataflows, tiles, and data source IDs; `datasourceDetails` for data source details; `datasetSchema` for dataset schema (tables, columns, measures); `datasetExpressions` for dataset expressions (DAX and Mashup queries); and `getArtifactUsers` for user details on items. Setting `datasetSchema` or `datasetExpressions` to true additionally requires that metadata scanning be fully enabled at the tenant level, or no data for those fields is returned.

Calling this operation only starts the asynchronous scan. The scan is followed by PowerBI 64 (`WorkspaceInfo_GetScanStatus`), with the answer's `id` as its `scanId`: `NotStarted` means it is still running; no other state before `Succeeded` is documented, so any other answer ends a wait with its resume token. Once that reports `Succeeded`, PowerBI 63 (`WorkspaceInfo_GetScanResult`) returns the scanned metadata with the same `scanId`.

## What it returns or changes

A successful call returns 202 Accepted with a `ScanRequest` object containing `id` (the scan ID), `createdDateTime`, and `status` — the sample response shows a freshly created scan with status `NotStarted`. This scan ID is what a caller uses afterward to check on and retrieve the scan's results. The call itself creates a new, running scan job on the service side for the requested workspaces; it does not modify the workspaces themselves.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, under the `/admin/` path. It can request metadata for any workspaces in the tenant identified by ID, not only workspaces the caller belongs to. The user must be a Fabric administrator, or authenticate using a service principal. When authenticating via a service principal, the app must not have any admin-consent-required permissions for Power BI set on it in the Azure portal. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All, applicable only to a standard delegated admin access token and not present when authenticating via a service principal.

## Limitations

Maximum 500 requests per hour. Maximum 16 simultaneous requests. Up to 100 workspace IDs can be scanned per call. The `datasetSchema` and `datasetExpressions` parameters only return data if metadata scanning is fully enabled for the tenant.
