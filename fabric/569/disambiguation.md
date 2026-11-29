---
plane: Fabric
spotultra_id: "569"
operation_id: Items_DeleteReport
capability: reports/reports/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 569 — Items_DeleteReport

## Commonly confused with

### PowerBI 200 — Reports_DeleteReportInGroup

This sibling deletes a report through the classic Power BI API rather than Fabric's item API, scoped to a named group, and does not support Fabric's `hardDelete`/soft-delete distinction.

Choose PowerBI 200 when: the integration is built against the classic Power BI API and needs to delete a report from a named group.
Choose this operation when: the integration is built against Fabric's item API and needs Fabric's soft-delete or hard-delete semantics.

### PowerBI 274 — Reports_DeleteReport

This sibling deletes a report through the classic Power BI API, scoped to the caller's My Workspace, rather than a Fabric workspace, and has no soft/hard delete distinction.

Choose PowerBI 274 when: a report in the caller's own My Workspace needs to be removed via the classic API.
Choose this operation when: a report in a specific Fabric workspace needs to be removed, with control over soft versus hard delete.

### Fabric 567 — Items_ListReports

This sibling lists the reports in a workspace rather than deleting one.

Choose Fabric 567 when: the set of reports in a workspace needs to be discovered before deciding what to delete.
Choose this operation when: the specific report to delete is already known by ID.

### Fabric 568 — Items_CreateReport

This sibling creates a new report, the inverse action of this delete.

Choose Fabric 568 when: a new report needs to be added to a workspace.
Choose this operation when: an existing report needs to be removed.

### Fabric 570 — Items_GetReport

This sibling reads a report's properties rather than deleting it.

Choose Fabric 570 when: a report's current properties need to be checked, without changing anything.
Choose this operation when: the report needs to be removed from the workspace.

### Fabric 571 — Items_UpdateReport

This sibling modifies a report's display name or description in place rather than permanently or soft-removing it.

Choose Fabric 571 when: the report should continue to exist but with updated metadata.
Choose this operation when: the report should no longer exist in the workspace.

### Fabric 572 — Items_GetReportDefinition

This sibling reads a report's definition content rather than deleting the report.

Choose Fabric 572 when: the report's definition payload needs to be retrieved.
Choose this operation when: the report itself needs to be removed.

### Fabric 573 — Items_UpdateReportDefinition

This sibling replaces a report's definition content rather than deleting the report entirely.

Choose Fabric 573 when: the report should keep existing but with new definition content.
Choose this operation when: the report should be removed entirely, not just have its content replaced.

### PowerBI 198 — Reports_GetReportsInGroup

This sibling lists the reports in a named group via the classic API rather than deleting one.

Choose PowerBI 198 when: the reports in a named group need to be enumerated first.
Choose this operation when: a specific Fabric-workspace report, already identified, needs to be removed.

### PowerBI 273 — Reports_GetReports

This sibling lists the reports in the caller's My Workspace via the classic API rather than deleting one.

Choose PowerBI 273 when: the reports in My Workspace need to be enumerated first.
Choose this operation when: a specific Fabric-workspace report, already identified, needs to be removed.

### PowerBI 201 — Reports_GetReportInGroup

This sibling reads one report's properties from a named group via the classic API rather than deleting it.

Choose PowerBI 201 when: a report's properties in a named group need to be checked, not removed.
Choose this operation when: a Fabric-workspace report needs to be deleted.

### PowerBI 275 — Reports_GetReport

This sibling reads one report's properties from the caller's My Workspace via the classic API rather than deleting it.

Choose PowerBI 275 when: a report's properties in My Workspace need to be checked, not removed.
Choose this operation when: a Fabric-workspace report needs to be deleted.
