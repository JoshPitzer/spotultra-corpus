---
plane: Fabric
spotultra_id: "567"
operation_id: Items_ListReports
capability: reports/reports/list
method: GET
path: /v1/workspaces/{workspaceId}/reports
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 567 — Items_ListReports

## Commonly confused with

### PowerBI 198 — Reports_GetReportsInGroup

This sibling lists reports through the classic Power BI API rather than Fabric's modern workspace-item API, and scopes its listing to a named Power BI group (workspace) supplied as `groupId`.

Choose PowerBI 198 when: the integration is built against the classic Power BI REST API and needs the reports of a specific named group/workspace.
Choose this operation when: the integration is built against Fabric's modern item API and needs the reports of a Fabric workspace.

### PowerBI 273 — Reports_GetReports

This sibling also uses the classic Power BI API, but lists reports from the caller's own My Workspace rather than any named workspace or group, and also returns shared reports and reports from shared apps.

Choose PowerBI 273 when: the goal is to list reports in the caller's personal My Workspace via the classic Power BI API.
Choose this operation when: the goal is to list reports in a specific, named Fabric workspace via Fabric's item API.

### Fabric 568 — Items_CreateReport

This sibling creates a new report in the workspace rather than listing the reports that already exist there.

Choose Fabric 568 when: the goal is to add a brand-new report to the workspace.
Choose this operation when: the goal is to see the reports that already exist in the workspace.

### Fabric 569 — Items_DeleteReport

This sibling permanently or soft-deletes a single, already-identified report rather than listing reports.

Choose Fabric 569 when: a specific report's ID is already known and it needs to be removed.
Choose this operation when: the set of reports in the workspace isn't known yet and needs to be discovered.

### Fabric 570 — Items_GetReport

This sibling retrieves the properties of exactly ONE report identified by its ID, rather than listing ALL reports in the workspace.

Choose Fabric 570 when: the report's ID is already known and only that one report's properties are needed.
Choose this operation when: the full set of reports in the workspace needs to be enumerated.

### Fabric 571 — Items_UpdateReport

This sibling changes a report's display name or description rather than reading the list of reports.

Choose Fabric 571 when: an existing report's metadata needs to be modified.
Choose this operation when: the goal is only to see which reports exist, not to change any of them.

### Fabric 572 — Items_GetReportDefinition

This sibling retrieves the full definition payload (the report's underlying parts, such as report.json and definition.pbir) of one specific report, a materially different and larger resource than this operation's basic per-report properties.

Choose Fabric 572 when: the actual report definition content is needed for one specific report.
Choose this operation when: only the basic properties of the workspace's reports (name, ID, description, type) are needed, not their definition content.

### Fabric 573 — Items_UpdateReportDefinition

This sibling overwrites the definition of one specific report rather than listing the workspace's reports.

Choose Fabric 573 when: a report's underlying definition content needs to be replaced.
Choose this operation when: the goal is to see which reports exist in the workspace, not to change any of their content.

### PowerBI 200 — Reports_DeleteReportInGroup

This sibling deletes a report through the classic Power BI API, scoped to a named group, rather than listing reports.

Choose PowerBI 200 when: a specific report in a named Power BI group needs to be removed via the classic API.
Choose this operation when: the reports of a Fabric workspace need to be enumerated, not removed.

### PowerBI 201 — Reports_GetReportInGroup

This sibling retrieves ONE report's properties through the classic Power BI API, scoped to a named group, rather than listing ALL reports.

Choose PowerBI 201 when: one specific report's properties are needed via the classic API, scoped to a named group.
Choose this operation when: the full list of reports in a Fabric workspace is needed.

### PowerBI 274 — Reports_DeleteReport

This sibling deletes a report through the classic Power BI API, scoped to the caller's My Workspace, rather than listing reports.

Choose PowerBI 274 when: a specific report in the caller's My Workspace needs to be removed via the classic API.
Choose this operation when: the reports of a Fabric workspace need to be enumerated, not removed.

### PowerBI 275 — Reports_GetReport

This sibling retrieves ONE report's properties through the classic Power BI API, scoped to the caller's My Workspace, rather than listing ALL reports.

Choose PowerBI 275 when: one specific report's properties in the caller's My Workspace are needed via the classic API.
Choose this operation when: the full list of reports in a Fabric workspace is needed.
