---
plane: Fabric
spotultra_id: "569"
operation_id: Items_DeleteReport
capability: reports/reports/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 569 — Items_DeleteReport

## 1. Removing an obsolete report

A workspace owner has identified a report that's no longer used and wants it removed from the workspace, while allowing it to be recovered if that turns out to be a mistake. Calling this operation without `hardDelete` soft-deletes the report.

## 2. Permanently purging a report with sensitive content

A report contained data that must not be recoverable under any circumstance, such as content created by mistake with sensitive information. Calling this operation with `hardDelete` set to true permanently deletes it.

## 3. Cleaning up after a report migration

After migrating a report's content to a new item, a workspace administrator needs to delete the old report to avoid duplicate or stale artifacts remaining in the workspace. This operation removes the specific report by its ID.
