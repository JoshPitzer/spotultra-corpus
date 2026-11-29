---
plane: Fabric
spotultra_id: "569"
operation_id: Items_DeleteReport
capability: reports/reports/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 569 — Items_DeleteReport

## Use this when

- You know exactly which report (by workspace and report ID) needs to be removed from a Fabric workspace.
- You want the report soft-deleted by default, preserving the possibility of recovery, rather than immediately and permanently destroyed.
- You explicitly need the report gone for good and irrecoverable, by setting `hardDelete` to true.
- You're cleaning up obsolete or duplicate reports from a workspace as part of routine maintenance.
- You have write permissions on the report and need to remove it as part of decommissioning a workspace's content.
