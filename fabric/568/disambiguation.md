---
plane: Fabric
spotultra_id: "568"
operation_id: Items_CreateReport
capability: reports/reports/create
method: POST
path: /v1/workspaces/{workspaceId}/reports
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 568 — Items_CreateReport

## Commonly confused with

### Fabric 567 — Items_ListReports

This sibling lists existing reports in a workspace rather than creating a new one.

Choose Fabric 567 when: the reports that already exist in a workspace need to be enumerated.
Choose this operation when: a brand-new report needs to be added to the workspace.

### Fabric 569 — Items_DeleteReport

This sibling deletes an existing report, the inverse action of this create.

Choose Fabric 569 when: an existing report needs to be permanently or soft-removed.
Choose this operation when: a new report needs to be added.

### Fabric 570 — Items_GetReport

This sibling reads an existing report's properties rather than creating a new one.

Choose Fabric 570 when: an already-existing report's current properties need to be checked.
Choose this operation when: a report doesn't exist yet and needs to be created.

### Fabric 571 — Items_UpdateReport

This sibling updates an EXISTING report's display name or description rather than creating a NEW report.

Choose Fabric 571 when: a report that already exists needs its metadata changed.
Choose this operation when: the report doesn't exist yet at all.

### Fabric 572 — Items_GetReportDefinition

This sibling reads an existing report's definition content rather than creating a new report with a definition.

Choose Fabric 572 when: the definition of a report that already exists needs to be retrieved.
Choose this operation when: a new report needs to be created by supplying a definition for the first time.

### Fabric 573 — Items_UpdateReportDefinition

This sibling replaces the definition of an EXISTING report rather than creating a NEW report item.

Choose Fabric 573 when: an already-existing report's definition content needs to be overwritten.
Choose this operation when: the report doesn't exist yet and needs to be created with an initial definition.

### PowerBI 198 — Reports_GetReportsInGroup

This sibling lists reports in a named group via the classic Power BI API; this Fabric create operation has NO classic Power BI API equivalent in this file.

Choose PowerBI 198 when: the reports in a named Power BI group need to be enumerated via the classic API.
Choose this operation when: a new report needs to be created — this capability exists only on the Fabric plane.

### PowerBI 273 — Reports_GetReports

This sibling lists reports in the caller's My Workspace via the classic Power BI API; this Fabric create operation has NO classic Power BI API equivalent in this file.

Choose PowerBI 273 when: the reports in My Workspace need to be enumerated via the classic API.
Choose this operation when: a new report needs to be created — this capability exists only on the Fabric plane.

### PowerBI 200 — Reports_DeleteReportInGroup

This sibling deletes a report from a named group via the classic Power BI API rather than creating one.

Choose PowerBI 200 when: an existing report in a named group needs to be removed via the classic API.
Choose this operation when: a new report needs to be created in a Fabric workspace.

### PowerBI 274 — Reports_DeleteReport

This sibling deletes a report from the caller's My Workspace via the classic Power BI API rather than creating one.

Choose PowerBI 274 when: an existing report in My Workspace needs to be removed via the classic API.
Choose this operation when: a new report needs to be created in a Fabric workspace.

### PowerBI 201 — Reports_GetReportInGroup

This sibling reads one existing report's properties from a named group via the classic Power BI API rather than creating a new report.

Choose PowerBI 201 when: an existing report's properties in a named group need to be read via the classic API.
Choose this operation when: a new report needs to be created in a Fabric workspace.

### PowerBI 275 — Reports_GetReport

This sibling reads one existing report's properties from the caller's My Workspace via the classic Power BI API rather than creating a new report.

Choose PowerBI 275 when: an existing report's properties in My Workspace need to be read via the classic API.
Choose this operation when: a new report needs to be created in a Fabric workspace.
