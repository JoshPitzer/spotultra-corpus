---
plane: Fabric
spotultra_id: "570"
operation_id: Items_GetReport
capability: reports/reports/get
method: GET
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 570 — Items_GetReport

## Commonly confused with

### PowerBI 201 — Reports_GetReportInGroup

This sibling retrieves the same kind of basic report properties through the classic Power BI API rather than Fabric's item API, scoped to a named group supplied as `groupId`.

Choose PowerBI 201 when: the integration is built against the classic Power BI API and needs one report's properties from a specific named group.
Choose this operation when: the integration is built against Fabric's item API and needs one report's properties from a Fabric workspace.

### PowerBI 275 — Reports_GetReport

This sibling also uses the classic Power BI API, but retrieves the report from the caller's own My Workspace rather than a named group or a Fabric workspace.

Choose PowerBI 275 when: the target report lives in the caller's personal My Workspace, accessed via the classic API.
Choose this operation when: the target report lives in a specific, named Fabric workspace, accessed via Fabric's item API.

### Fabric 567 — Items_ListReports

This sibling lists ALL reports in a workspace rather than retrieving the properties of ONE report.

Choose Fabric 567 when: the report's ID isn't known yet and the full set of reports in the workspace needs discovering.
Choose this operation when: the specific report's ID is already known and only its properties are needed.

### Fabric 568 — Items_CreateReport

This sibling creates a new report rather than retrieving an existing one.

Choose Fabric 568 when: a brand-new report needs to be added to the workspace.
Choose this operation when: an existing report's current properties need to be read.

### Fabric 569 — Items_DeleteReport

This sibling deletes a report rather than reading its properties.

Choose Fabric 569 when: the report needs to be removed from the workspace.
Choose this operation when: the report's properties need to be checked without changing anything.

### Fabric 571 — Items_UpdateReport

This sibling modifies a report's display name or description rather than only reading them.

Choose Fabric 571 when: the report's metadata needs to be changed.
Choose this operation when: the report's current metadata only needs to be viewed, not changed.

### Fabric 572 — Items_GetReportDefinition

This sibling retrieves the DEFINITION payload (the report's underlying parts, such as report.json and definition.pbir) — a different, more detailed resource than this operation's basic item properties.

Choose Fabric 572 when: the actual report content/definition is needed, not just its metadata.
Choose this operation when: only the report's basic properties (name, ID, description, sensitivity label) are needed.

### Fabric 573 — Items_UpdateReportDefinition

This sibling replaces a report's definition content rather than reading its basic properties.

Choose Fabric 573 when: the report's underlying definition content needs to be replaced.
Choose this operation when: the report's basic properties only need to be viewed, not its definition changed.

### PowerBI 198 — Reports_GetReportsInGroup

This sibling lists ALL reports in a named group via the classic API rather than retrieving ONE report's properties.

Choose PowerBI 198 when: the reports in a named group need to be enumerated.
Choose this operation when: one specific Fabric-workspace report's properties are already targeted by ID.

### PowerBI 273 — Reports_GetReports

This sibling lists ALL reports in the caller's My Workspace via the classic API rather than retrieving ONE report's properties.

Choose PowerBI 273 when: the reports in My Workspace need to be enumerated.
Choose this operation when: one specific Fabric-workspace report's properties are already targeted by ID.

### PowerBI 200 — Reports_DeleteReportInGroup

This sibling deletes a report from a named group via the classic API rather than reading its properties.

Choose PowerBI 200 when: a report in a named group needs to be removed.
Choose this operation when: a Fabric-workspace report's properties need to be read, not removed.

### PowerBI 274 — Reports_DeleteReport

This sibling deletes a report from the caller's My Workspace via the classic API rather than reading its properties.

Choose PowerBI 274 when: a report in My Workspace needs to be removed.
Choose this operation when: a Fabric-workspace report's properties need to be read, not removed.
