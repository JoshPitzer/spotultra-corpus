---
plane: PowerBI
spotultra_id: "200"
operation_id: Reports_DeleteReportInGroup
capability: reports/reports/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 200 — Reports_DeleteReportInGroup

## Commonly confused with

### Fabric 569 — Items_DeleteReport

This sibling deletes a report through Fabric's modern item API rather than the classic Power BI API, and additionally offers a `hardDelete` parameter distinguishing soft delete (default) from permanent, unrecoverable delete — a distinction this classic-API operation does not have.

Choose Fabric 569 when: the integration is built against Fabric's item API and needs to choose between soft and hard delete of a Fabric workspace report.
Choose this operation when: the integration is built against the classic Power BI API and needs an unconditional delete from a named group.

### PowerBI 274 — Reports_DeleteReport

This sibling also uses the classic Power BI API, but deletes a report from the caller's own My Workspace rather than a named group.

Choose PowerBI 274 when: the report to delete lives in the caller's personal My Workspace.
Choose this operation when: the report to delete lives in a specific, named group/workspace.

### Fabric 567 — Items_ListReports

This sibling lists the reports in a Fabric workspace rather than deleting one.

Choose Fabric 567 when: the reports of a Fabric workspace need to be enumerated.
Choose this operation when: a specific report in a named Power BI group, already identified, needs to be removed.

### Fabric 568 — Items_CreateReport

This sibling creates a new report in a Fabric workspace, and is a Fabric-only operation with no classic Power BI API counterpart.

Choose Fabric 568 when: a new report needs to be created in a Fabric workspace.
Choose this operation when: an existing report in a named Power BI group needs to be removed.

### Fabric 570 — Items_GetReport

This sibling reads a report's properties via Fabric's item API rather than deleting it via the classic API.

Choose Fabric 570 when: a Fabric report's current properties need to be checked, without changing anything.
Choose this operation when: a report in a named Power BI group needs to be removed.

### Fabric 571 — Items_UpdateReport

This sibling modifies a Fabric report's metadata in place rather than removing a Power BI group's report.

Choose Fabric 571 when: a Fabric report's display name or description needs updating.
Choose this operation when: a report in a named Power BI group should no longer exist.

### Fabric 572 — Items_GetReportDefinition

This sibling reads a Fabric report's definition content, a Fabric-only capability with no classic Power BI API equivalent, rather than deleting a report.

Choose Fabric 572 when: a Fabric report's definition payload needs to be retrieved.
Choose this operation when: a report in a named Power BI group needs to be removed.

### Fabric 573 — Items_UpdateReportDefinition

This sibling replaces a Fabric report's definition content, a Fabric-only capability, rather than deleting a report.

Choose Fabric 573 when: a Fabric report should keep existing but with new definition content.
Choose this operation when: a report in a named Power BI group should be removed entirely.

### PowerBI 198 — Reports_GetReportsInGroup

This sibling lists the reports in a named group via the classic API rather than deleting one.

Choose PowerBI 198 when: the reports in the group need to be enumerated first.
Choose this operation when: a specific report in that group, already identified, needs to be removed.

### PowerBI 273 — Reports_GetReports

This sibling lists the reports in the caller's My Workspace via the classic API rather than deleting one from a named group.

Choose PowerBI 273 when: the reports in My Workspace need to be enumerated.
Choose this operation when: a specific report in a named group needs to be removed.

### PowerBI 201 — Reports_GetReportInGroup

This sibling reads one report's properties from a named group via the classic API rather than deleting it.

Choose PowerBI 201 when: a report's properties in the group need to be checked, not removed.
Choose this operation when: that report needs to be deleted from the group.

### PowerBI 275 — Reports_GetReport

This sibling reads one report's properties from the caller's My Workspace via the classic API rather than deleting a group's report.

Choose PowerBI 275 when: a report's properties in My Workspace need to be checked, not removed.
Choose this operation when: a report in a named group needs to be deleted.
