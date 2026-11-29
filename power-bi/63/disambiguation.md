---
plane: PowerBI
spotultra_id: "63"
operation_id: WorkspaceInfo_GetScanResult
capability: tenant-inventory-audit/scanner/scan-result
method: GET
path: /v1.0/myorg/admin/workspaces/scanResult/{scanId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 63 — WorkspaceInfo_GetScanResult

## Commonly confused with

### PowerBI 61 — WorkspaceInfo_PostWorkspaceInfo

This operation starts a new scan job rather than retrieving the results of one already started.

Choose PowerBI 61 when: no scan exists yet for the workspaces of interest, and one needs to be created.
Choose this operation when: a scan job has already run to completion and its metadata results need to be retrieved by scan ID.

### PowerBI 62 — WorkspaceInfo_GetModifiedWorkspaces

This operation returns a simple list of workspace ids with no scan job involved, not scan results.

Choose PowerBI 62 when: only workspace IDs are needed, with no deep metadata and no scan job to track.
Choose this operation when: a scan job has already completed and its full metadata output is needed.

### PowerBI 64 — WorkspaceInfo_GetScanStatus

This operation checks whether the scan has finished, rather than returning its completed metadata results.

Choose PowerBI 64 when: it is not yet known whether the scan has finished, and that needs to be confirmed before fetching results.
Choose this operation when: the scan's completion has already been confirmed and its results are now needed.
