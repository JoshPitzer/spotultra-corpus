---
plane: PowerBI
spotultra_id: "62"
operation_id: WorkspaceInfo_GetModifiedWorkspaces
capability: tenant-inventory-audit/scanner/modified-workspaces
method: GET
path: /v1.0/myorg/admin/workspaces/modified
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 62 — WorkspaceInfo_GetModifiedWorkspaces

## Commonly confused with

### PowerBI 61 — WorkspaceInfo_PostWorkspaceInfo

This operation starts an asynchronous metadata scan job for a list of workspace ids, rather than simply returning the list of workspace ids itself.

Choose PowerBI 61 when: deep workspace metadata (schema, lineage, expressions, data source details) is needed for a set of workspaces, which requires starting a scan job.
Choose this operation when: only the workspace IDs themselves are needed — optionally just those changed since a given time — with no scan job and no deeper metadata.

### PowerBI 63 — WorkspaceInfo_GetScanResult

This operation retrieves the completed results of an already-started scan job, not a plain list of workspace ids.

Choose PowerBI 63 when: a scan job has already been started and its full metadata results are needed.
Choose this operation when: the goal is simply to enumerate or detect changes to workspace IDs, with no scan job involved.

### PowerBI 64 — WorkspaceInfo_GetScanStatus

This operation checks the status of an already-started scan job, not a plain list of workspace ids.

Choose PowerBI 64 when: a scan job is already running and its completion status needs to be checked.
Choose this operation when: the goal is simply to enumerate or detect changes to workspace IDs, with no scan job involved.

### PowerBI 132 — Groups_GetGroups

This is a caller-scoped list of the workspaces the calling identity personally has access to, returned with workspace properties, rather than an org-wide administrative scan of workspace IDs.

Choose PowerBI 132 when: the need is the workspaces a specific user or service principal profile can access, with no administrator role required.
Choose this operation when: the need is an org-wide administrative view of workspace IDs across the entire tenant, including workspaces the caller does not personally belong to, optionally filtered to those recently modified.

### Fabric 106 — Workspaces_ListWorkspaces

This is the same kind of caller-scoped list as PowerBI 132, but issued on the Fabric plane (`api.fabric.microsoft.com`) rather than the Power BI plane, and it is not an org-wide administrative scan.

Choose Fabric 106 when: the integration is built against the Fabric REST API surface and needs the workspaces the calling principal itself can access.
Choose this operation when: the need is an org-wide administrative view of workspace IDs across the entire tenant, on the Power BI admin surface, not limited to what the caller can personally access.
