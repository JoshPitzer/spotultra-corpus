---
plane: PowerBI
spotultra_id: "64"
operation_id: WorkspaceInfo_GetScanStatus
capability: tenant-inventory-audit/scanner/scan-status
method: GET
path: /v1.0/myorg/admin/workspaces/scanStatus/{scanId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 64 — WorkspaceInfo_GetScanStatus

## Commonly confused with

### PowerBI 61 — WorkspaceInfo_PostWorkspaceInfo

This operation starts a new scan job rather than checking the status of one already started.

Choose PowerBI 61 when: no scan exists yet for the workspaces of interest, and one needs to be created.
Choose this operation when: a scan job already exists and its progress needs to be checked.

### PowerBI 62 — WorkspaceInfo_GetModifiedWorkspaces

This operation returns a simple list of workspace ids with no scan job involved, not a scan job's status.

Choose PowerBI 62 when: only workspace IDs are needed, with no scan job to track.
Choose this operation when: a scan job is already running and its completion state needs to be checked.

### PowerBI 63 — WorkspaceInfo_GetScanResult

This operation retrieves the scan's completed metadata results, rather than just its in-progress/completed status.

Choose PowerBI 63 when: the scan is already known to have finished and its full metadata output is needed.
Choose this operation when: it isn't yet known whether the scan has finished, and that needs to be confirmed first.
