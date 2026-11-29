---
plane: PowerBI
spotultra_id: "64"
operation_id: WorkspaceInfo_GetScanStatus
capability: tenant-inventory-audit/scanner/scan-status
method: GET
path: /v1.0/myorg/admin/workspaces/scanStatus/{scanId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 64 — WorkspaceInfo_GetScanStatus

## Operation

GET `/v1.0/myorg/admin/workspaces/scanStatus/{scanId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation gets the scan status for a previously started scan, identified by `scanId`, as a tenant administrator. The `scanId` is the value returned when the scan was originally started. This operation checks progress only; it does not start a scan and does not return the scanned metadata itself. Documented sample values show the status moving from `NotStarted` right after the scan is created to `Succeeded` once it completes, which is what a caller polls for before requesting the scan's results.

## What it returns or changes

The response is a `ScanRequest` object with `id` (the scan ID), `createdDateTime`, `status` (the scan's current state), and `error` if the scan encountered one. This is a read: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, under the `/admin/` path. It reports on the status of a scan that may cover workspaces across the tenant; access to this status comes from tenant administrative rights, not from membership in the scanned workspaces. The user must be a Fabric administrator, or authenticate using a service principal. When authenticating via a service principal, the app must not have any admin-consent-required permissions for Power BI set on it in the Azure portal. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All, applicable only to a standard delegated admin access token and not present when authenticating via a service principal.

## Limitations

Maximum 10,000 requests per hour.
