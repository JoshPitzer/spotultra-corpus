---
plane: PowerBI
spotultra_id: "275"
operation_id: Reports_GetReport
capability: reports/reports/get
method: GET
path: /v1.0/myorg/reports/{reportId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 275 — Reports_GetReport

## Commonly confused with

### Fabric 570 — Items_GetReport

This sibling retrieves a single report's properties through Fabric's modern item API rather than the classic Power BI API, addressing the report by `workspaceId`/`reportId` in a Fabric workspace.

Choose Fabric 570 when: the integration is built against Fabric's item API and needs one report's properties from a Fabric workspace.
Choose this operation when: the integration is built against the classic Power BI API and needs one report's properties from the caller's My Workspace.

### PowerBI 201 — Reports_GetReportInGroup

This sibling also uses the classic Power BI API, but retrieves the report from a specific, named group supplied as `groupId`, rather than the caller's own My Workspace.

Choose PowerBI 201 when: the target report lives in a specific, named group/workspace.
Choose this operation when: the target report lives in the caller's own My Workspace.

### Fabric 567 — Items_ListReports

This sibling lists ALL reports in a Fabric workspace rather than retrieving ONE report's properties via the classic API.

Choose Fabric 567 when: the reports of a Fabric workspace need to be enumerated.
Choose this operation when: one specific report's ID in My Workspace is already known.

### Fabric 568 — Items_CreateReport

This sibling creates a new report in a Fabric workspace, and is a Fabric-only operation with no classic Power BI API counterpart.

Choose Fabric 568 when: a brand-new report needs to be created in a Fabric workspace.
Choose this operation when: an existing report's properties in My Workspace need to be read.

### Fabric 569 — Items_DeleteReport

This sibling deletes a report via Fabric's item API rather than reading a My Workspace report via the classic API.

Choose Fabric 569 when: a Fabric-workspace report needs to be removed.
Choose this operation when: a report in My Workspace needs its properties read, not removed.

### Fabric 571 — Items_UpdateReport

This sibling modifies a Fabric report's metadata rather than reading a My Workspace report via the classic API.

Choose Fabric 571 when: a Fabric report's display name or description needs updating.
Choose this operation when: a report in My Workspace only needs its current properties read.

### Fabric 572 — Items_GetReportDefinition

This sibling retrieves a Fabric report's full definition content, a Fabric-only capability with no classic Power BI API equivalent, rather than basic properties.

Choose Fabric 572 when: the actual report definition content is needed for a Fabric report.
Choose this operation when: only the basic properties of a report in My Workspace are needed.

### Fabric 573 — Items_UpdateReportDefinition

This sibling replaces a Fabric report's definition content, a Fabric-only capability, rather than reading a My Workspace report.

Choose Fabric 573 when: a Fabric report's underlying definition content needs to be replaced.
Choose this operation when: a report in My Workspace only needs its properties read.

### PowerBI 198 — Reports_GetReportsInGroup

This sibling lists ALL reports in a named group via the classic API rather than retrieving ONE report's properties from My Workspace.

Choose PowerBI 198 when: the reports in a named group need to be enumerated.
Choose this operation when: one specific report's ID in My Workspace is already known.

### PowerBI 273 — Reports_GetReports

This sibling lists ALL reports in the caller's My Workspace via the classic API rather than retrieving ONE report's properties.

Choose PowerBI 273 when: the full set of reports in My Workspace needs to be discovered.
Choose this operation when: one specific report's ID in My Workspace is already known.

### PowerBI 200 — Reports_DeleteReportInGroup

This sibling deletes a report from a named group via the classic API rather than reading a My Workspace report.

Choose PowerBI 200 when: a report in a named group needs to be removed.
Choose this operation when: a report in My Workspace needs its properties read.

### PowerBI 274 — Reports_DeleteReport

This sibling deletes a report from the caller's My Workspace via the classic API rather than reading its properties.

Choose PowerBI 274 when: a report in My Workspace needs to be removed.
Choose this operation when: that report only needs its properties read, not removed.
