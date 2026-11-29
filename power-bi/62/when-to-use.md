---
plane: PowerBI
spotultra_id: "62"
operation_id: WorkspaceInfo_GetModifiedWorkspaces
capability: tenant-inventory-audit/scanner/modified-workspaces
method: GET
path: /v1.0/myorg/admin/workspaces/modified
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 62 — WorkspaceInfo_GetModifiedWorkspaces

## Use this when

- As a tenant administrator, you need the full list of workspace IDs across the organization, with no other metadata, as a lightweight starting point for further processing.
- You want to detect which workspaces have changed since your last check, by supplying a `modifiedSince` date-time between 30 minutes and 30 days ago.
- You are assembling the input list of workspace IDs to feed into a separate metadata scan and only need IDs at this stage, not full workspace details.
- You want to exclude personal ("My workspace") workspaces or inactive workspaces from the ID list you retrieve.
- You need a fast, synchronous way to enumerate tenant workspace IDs without waiting on any asynchronous job.
