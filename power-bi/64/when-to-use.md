---
plane: PowerBI
spotultra_id: "64"
operation_id: WorkspaceInfo_GetScanStatus
capability: tenant-inventory-audit/scanner/scan-status
method: GET
path: /v1.0/myorg/admin/workspaces/scanStatus/{scanId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 64 — WorkspaceInfo_GetScanStatus

## Use this when

- As a tenant administrator, you started a metadata scan earlier and need to check whether it has finished before requesting its results.
- You are polling a running scan job periodically to know when it moves from not-started to succeeded.
- You need to detect whether a scan failed, by checking for an error on the scan status, before deciding whether to retry it.
- You want a lightweight status check that avoids the cost of pulling the full scan result while the scan may still be in progress.
- You are orchestrating a multi-step scan workflow and need the scan's completion signal to trigger the next step, such as retrieving its results.
