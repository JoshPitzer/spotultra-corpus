---
plane: PowerBI
spotultra_id: "63"
operation_id: WorkspaceInfo_GetScanResult
capability: tenant-inventory-audit/scanner/scan-result
method: GET
path: /v1.0/myorg/admin/workspaces/scanResult/{scanId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 63 — WorkspaceInfo_GetScanResult

## Use this when

- As a tenant administrator, you have confirmed a previously started metadata scan has finished and now need to retrieve its collected workspace metadata.
- You need the full scanned detail for a batch of workspaces — reports, dashboards, datasets, dataflows, datamarts, and their associated data sources — from a scan you started earlier.
- You are populating a data catalog or lineage map from an already-completed scan and need the workspace, dataset, and data source records it produced.
- You need to review which data source instances a scan found to be misconfigured, as part of a governance check.
- You are retrieving results promptly, within 24 hours of the scan finishing, before the result set expires.
