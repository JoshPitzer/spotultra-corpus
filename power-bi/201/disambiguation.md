---
plane: PowerBI
spotultra_id: "201"
operation_id: Reports_GetReportInGroup
capability: reports/reports/get
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 201 — Reports_GetReportInGroup

## Commonly confused with

### Fabric 570 — Items_GetReport

This sibling retrieves a single report's properties through Fabric's modern item API rather than the classic Power BI API, addressing the report by `workspaceId`/`reportId` rather than `groupId`/`reportId`.

Choose Fabric 570 when: the integration is built against Fabric's item API and needs one report's properties from a Fabric workspace.
Choose this operation when: the integration is built against the classic Power BI API and needs one report's properties from a named group.

### PowerBI 275 — Reports_GetReport

This sibling also uses the classic Power BI API, but retrieves the report from the caller's own My Workspace rather than a named group.

Choose PowerBI 275 when: the target report lives in the caller's personal My Workspace.
Choose this operation when: the target report lives in a specific, named group identified by `groupId`.

### Fabric 567 — Items_ListReports

This sibling lists ALL reports in a Fabric workspace rather than retrieving ONE report's properties via the classic API.

Choose Fabric 567 when: the reports of a Fabric workspace need to be enumerated.
Choose this operation when: one specific report's ID in a named group is already known.

### Fabric 568 — Items_CreateReport

This sibling creates a new report in a Fabric workspace, and is a Fabric-only operation with no classic Power BI API counterpart.

Choose Fabric 568 when: a brand-new report needs to be created in a Fabric workspace.
Choose this operation when: an existing report's properties in a named group need to be read.

### Fabric 569 — Items_DeleteReport

This sibling deletes a report via Fabric's item API rather than reading a group's report via the classic API.

Choose Fabric 569 when: a Fabric-workspace report needs to be removed.
Choose this operation when: a report in a named Power BI group needs its properties read, not removed.

### Fabric 571 — Items_UpdateReport

This sibling modifies a Fabric report's metadata rather than reading a group's report via the classic API.

Choose Fabric 571 when: a Fabric report's display name or description needs updating.
Choose this operation when: a report in a named Power BI group only needs its current properties read.

### Fabric 572 — Items_GetReportDefinition

This sibling retrieves a Fabric report's full definition content, a Fabric-only capability with no classic Power BI API equivalent, rather than basic properties.

Choose Fabric 572 when: the actual report definition content is needed for a Fabric report.
Choose this operation when: only the basic properties of a report in a named Power BI group are needed.

### Fabric 573 — Items_UpdateReportDefinition

This sibling replaces a Fabric report's definition content, a Fabric-only capability, rather than reading a group's report.

Choose Fabric 573 when: a Fabric report's underlying definition content needs to be replaced.
Choose this operation when: a report in a named Power BI group only needs its properties read.

### PowerBI 198 — Reports_GetReportsInGroup

This sibling lists ALL reports in the same named group via the classic API rather than retrieving ONE report's properties.

Choose PowerBI 198 when: the full set of reports in the group needs to be discovered.
Choose this operation when: one specific report's ID in that group is already known.

### PowerBI 273 — Reports_GetReports

This sibling lists ALL reports in the caller's My Workspace via the classic API rather than retrieving ONE report's properties from a named group.

Choose PowerBI 273 when: the reports in My Workspace need to be enumerated.
Choose this operation when: one specific report's ID in a named group is already known.

### PowerBI 200 — Reports_DeleteReportInGroup

This sibling deletes a report from a named group via the classic API rather than reading its properties.

Choose PowerBI 200 when: a report in a named group needs to be removed.
Choose this operation when: a report in a named group needs its properties read, not removed.

### PowerBI 274 — Reports_DeleteReport

This sibling deletes a report from the caller's My Workspace via the classic API rather than reading a group's report.

Choose PowerBI 274 when: a report in My Workspace needs to be removed.
Choose this operation when: a report in a named group needs its properties read.
