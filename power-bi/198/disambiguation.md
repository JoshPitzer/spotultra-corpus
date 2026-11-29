---
plane: PowerBI
spotultra_id: "198"
operation_id: Reports_GetReportsInGroup
capability: reports/reports/list
method: GET
path: /v1.0/myorg/groups/{groupId}/reports
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 198 — Reports_GetReportsInGroup

## Commonly confused with

### Fabric 567 — Items_ListReports

This sibling lists reports through Fabric's modern workspace-item API instead of the classic Power BI API, addressing the workspace as `workspaceId` and supporting recursive folder listing and continuation-token pagination that this classic API does not offer.

Choose Fabric 567 when: the integration is built against Fabric's item API and needs folder-aware or paginated report listing for a workspace.
Choose this operation when: the integration is built against the classic Power BI REST API and needs the reports of a named group.

### PowerBI 273 — Reports_GetReports

This sibling also uses the classic Power BI API, but lists reports from the caller's own My Workspace rather than a named group, and also returns shared reports and reports from shared apps.

Choose PowerBI 273 when: the target is the caller's personal My Workspace, not a named team workspace.
Choose this operation when: the target is a specific, named workspace identified by its group ID.

### Fabric 568 — Items_CreateReport

This sibling creates a new report in a Fabric workspace rather than listing existing reports, and is a Fabric-only operation with no classic Power BI API counterpart in this file.

Choose Fabric 568 when: a brand-new report needs to be created in a Fabric workspace.
Choose this operation when: the goal is to see the reports that already exist in a named group.

### Fabric 569 — Items_DeleteReport

This sibling deletes a single report in a Fabric workspace via Fabric's item API rather than listing reports via the classic API.

Choose Fabric 569 when: a specific report in a Fabric workspace needs to be removed via the Fabric item API.
Choose this operation when: the reports of a named Power BI group need to be enumerated, not removed.

### Fabric 570 — Items_GetReport

This sibling retrieves ONE report's properties via Fabric's item API rather than listing ALL reports via the classic API.

Choose Fabric 570 when: one specific report's properties are needed via Fabric's item API.
Choose this operation when: the full list of reports in a named group is needed via the classic API.

### Fabric 571 — Items_UpdateReport

This sibling modifies an existing report's display name or description in a Fabric workspace rather than listing reports.

Choose Fabric 571 when: an existing Fabric report's metadata needs to change.
Choose this operation when: the goal is only to see which reports exist in a group, not to change any of them.

### Fabric 572 — Items_GetReportDefinition

This sibling retrieves the full definition payload of one specific Fabric report, a Fabric-only capability with no equivalent in the classic Power BI API used by this operation.

Choose Fabric 572 when: the actual report definition content is needed for one specific Fabric report.
Choose this operation when: only the basic listing of reports in a group is needed.

### Fabric 573 — Items_UpdateReportDefinition

This sibling overwrites a Fabric report's definition rather than listing reports, and has no classic Power BI API counterpart.

Choose Fabric 573 when: a Fabric report's underlying definition content needs to be replaced.
Choose this operation when: the goal is to enumerate the reports in a group, not change any of their content.

### PowerBI 200 — Reports_DeleteReportInGroup

This sibling deletes a specific report from a named group via the classic API rather than listing the group's reports.

Choose PowerBI 200 when: a specific report in a named group needs to be removed.
Choose this operation when: the reports of the group need to be enumerated, not removed.

### PowerBI 201 — Reports_GetReportInGroup

This sibling retrieves ONE report's properties from a named group via the classic API rather than listing ALL reports in that group.

Choose PowerBI 201 when: one specific report's ID is already known and only its properties are needed.
Choose this operation when: the full set of reports in the group isn't known yet and needs to be discovered.

### PowerBI 274 — Reports_DeleteReport

This sibling deletes a report from the caller's My Workspace via the classic API rather than listing a named group's reports.

Choose PowerBI 274 when: a specific report in the caller's My Workspace needs to be removed.
Choose this operation when: the reports of a named group need to be listed.

### PowerBI 275 — Reports_GetReport

This sibling retrieves ONE report's properties from the caller's My Workspace via the classic API rather than listing ALL reports in a named group.

Choose PowerBI 275 when: one specific report in the caller's My Workspace needs its properties retrieved.
Choose this operation when: the full list of reports in a named group is needed.
