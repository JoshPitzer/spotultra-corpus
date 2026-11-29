---
plane: PowerBI
spotultra_id: "61"
operation_id: WorkspaceInfo_PostWorkspaceInfo
capability: tenant-inventory-audit/scanner/post-workspace-info
method: POST
path: /v1.0/myorg/admin/workspaces/getInfo
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 61 — WorkspaceInfo_PostWorkspaceInfo

## Commonly confused with

### PowerBI 62 — WorkspaceInfo_GetModifiedWorkspaces

This operation returns a simple list of workspace IDs in the organization, optionally filtered to those modified since a given time, as a synchronous read with no scan job involved, rather than starting an asynchronous metadata scan.

Choose PowerBI 62 when: the need is only a set of workspace IDs — for example to find which workspaces changed recently — and no deep metadata (schema, lineage, expressions) is needed.
Choose this operation when: deep metadata for a specific set of workspaces is needed, which requires starting a scan job first.

### PowerBI 63 — WorkspaceInfo_GetScanResult

This operation retrieves the completed results of a scan job already started, rather than starting a new one.

Choose PowerBI 63 when: a scan job has already been started (via this operation) and its status is known to be finished, and the results are needed.
Choose this operation when: no scan job for the target workspaces exists yet and one needs to be started.

### PowerBI 64 — WorkspaceInfo_GetScanStatus

This operation checks whether a scan job already started has finished, rather than starting a new one.

Choose PowerBI 64 when: a scan job is already running (started by this operation) and its completion status needs to be checked before fetching results.
Choose this operation when: no scan job exists yet for the workspaces of interest and one needs to be created.
