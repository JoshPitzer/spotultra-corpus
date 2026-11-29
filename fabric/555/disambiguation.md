---
plane: Fabric
spotultra_id: "555"
operation_id: Items_ListPaginatedReports
capability: reports/paginated-reports/list
method: GET
path: /v1/workspaces/{workspaceId}/paginatedReports
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 555 — Items_ListPaginatedReports

## Commonly confused with

### Fabric 556 — Items_UpdatePaginatedReport

This operation edits one specific paginated report's `displayName` or `description` metadata; it requires a `paginatedReportId` and read-and-write permission for that item, and it changes tenant state rather than reading it.

Choose Fabric 556 when: the caller already knows which paginated report to change and wants to update its display name or description.
Choose this operation when: the caller wants to see which paginated reports exist in a workspace, without changing anything.
