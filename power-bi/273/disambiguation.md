---
plane: PowerBI
spotultra_id: "273"
operation_id: Reports_GetReports
capability: reports/reports/list
method: GET
path: /v1.0/myorg/reports
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 273 — Reports_GetReports

## Commonly confused with

### Fabric 567 — Items_ListReports

This sibling lists reports through Fabric's modern workspace-item API, scoped to a specific Fabric workspace identified by `workspaceId`, rather than the classic API's caller-scoped My Workspace.

Choose Fabric 567 when: the integration is built against Fabric's item API and needs the reports of a specific Fabric workspace.
Choose this operation when: the integration is built against the classic Power BI API and needs the caller's own My Workspace reports.

### PowerBI 198 — Reports_GetReportsInGroup

This sibling also uses the classic Power BI API, but lists reports from a specific, named group (workspace) supplied as `groupId`, rather than the caller's own My Workspace.

Choose PowerBI 198 when: the target is a specific named team workspace, not the caller's personal workspace.
Choose this operation when: the target is always the caller's own My Workspace, with no workspace ID supplied.

### Fabric 568 — Items_CreateReport

This sibling creates a new report in a Fabric workspace rather than listing existing reports, and is a Fabric-only operation with no classic Power BI API counterpart in this file.

Choose Fabric 568 when: a brand-new report needs to be created in a Fabric workspace.
Choose this operation when: the goal is to see the reports that already exist in My Workspace.

### Fabric 569 — Items_DeleteReport

This sibling deletes a single report in a Fabric workspace via Fabric's item API rather than listing reports via the classic API.

Choose Fabric 569 when: a specific report in a Fabric workspace needs to be removed via the Fabric item API.
Choose this operation when: the reports in the caller's My Workspace need to be enumerated, not removed.

### Fabric 570 — Items_GetReport

This sibling retrieves ONE report's properties via Fabric's item API rather than listing ALL reports via the classic API.

Choose Fabric 570 when: one specific Fabric report's properties are needed via Fabric's item API.
Choose this operation when: the full list of reports in My Workspace is needed via the classic API.

### Fabric 571 — Items_UpdateReport

This sibling modifies an existing report's display name or description in a Fabric workspace rather than listing reports.

Choose Fabric 571 when: an existing Fabric report's metadata needs to change.
Choose this operation when: the goal is only to see which reports exist in My Workspace, not to change any of them.

### Fabric 572 — Items_GetReportDefinition

This sibling retrieves the full definition payload of one specific Fabric report, a Fabric-only capability with no equivalent in the classic Power BI API used by this operation.

Choose Fabric 572 when: the actual report definition content is needed for one specific Fabric report.
Choose this operation when: only the basic listing of My Workspace reports is needed.

### Fabric 573 — Items_UpdateReportDefinition

This sibling overwrites a Fabric report's definition rather than listing reports, and has no classic Power BI API counterpart.

Choose Fabric 573 when: a Fabric report's underlying definition content needs to be replaced.
Choose this operation when: the goal is to enumerate the reports in My Workspace, not change any of their content.

### PowerBI 200 — Reports_DeleteReportInGroup

This sibling deletes a specific report from a named group via the classic API rather than listing My Workspace's reports.

Choose PowerBI 200 when: a specific report in a named group needs to be removed.
Choose this operation when: the reports in the caller's My Workspace need to be listed.

### PowerBI 201 — Reports_GetReportInGroup

This sibling retrieves ONE report's properties from a named group via the classic API rather than listing ALL reports in My Workspace.

Choose PowerBI 201 when: one specific report in a named group needs its properties retrieved.
Choose this operation when: the full set of reports in My Workspace needs to be discovered.

### PowerBI 274 — Reports_DeleteReport

This sibling deletes a specific report from the caller's My Workspace via the classic API rather than listing its reports.

Choose PowerBI 274 when: a specific report's ID in My Workspace is already known and it needs to be removed.
Choose this operation when: the set of reports in My Workspace isn't known yet and needs to be discovered.

### PowerBI 275 — Reports_GetReport

This sibling retrieves ONE report's properties from the caller's My Workspace via the classic API rather than listing ALL reports there.

Choose PowerBI 275 when: one specific report's ID in My Workspace is already known and only that report's properties are needed.
Choose this operation when: the full list of reports in My Workspace needs to be enumerated.
